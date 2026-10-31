import { useId, useState } from "react"
import { useNavigate } from "react-router-dom"
import { cn } from "@/lib/utils"
import { KIT_FORM_ID } from "@/pages/v2/config"

type Estado = "libre" | "enviando" | "error"

/** Suscripción al boletín. Vive en el hero y en el cierre de la home. */
export function FormCorreo({
  id,
  tono = "claro",
  etiquetaBoton = "Suscríbete gratis",
}: {
  id: string
  /** "oscuro" para las secciones con fondo oscuro. */
  tono?: "claro" | "oscuro"
  etiquetaBoton?: string
}) {
  const navegar = useNavigate()
  const base = useId()
  const [estado, setEstado] = useState<Estado>("libre")
  const [mensaje, setMensaje] = useState("")
  const oscuro = tono === "oscuro"

  async function enviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    const datos = new FormData(evento.currentTarget)
    const correo = String(datos.get("email_address") ?? "").trim()

    // Trampa para bots: si viene con contenido, no hacemos nada.
    if (datos.get("empresa")) return

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo)) {
      setEstado("error")
      setMensaje("Revisa tu correo, parece incompleto.")
      return
    }

    setEstado("enviando")
    setMensaje("")

    if (!KIT_FORM_ID) {
      // Sin formulario configurado no enviamos nada, solo seguimos el flujo.
      navegar("/gracias")
      return
    }

    try {
      const respuesta = await fetch(
        `https://app.kit.com/forms/${KIT_FORM_ID}/subscriptions`,
        {
          method: "POST",
          headers: { Accept: "application/json" },
          body: datos,
        }
      )
      if (!respuesta.ok) throw new Error(String(respuesta.status))
      navegar("/gracias")
    } catch {
      setEstado("error")
      setMensaje("No pudimos suscribirte. Inténtalo de nuevo en un momento.")
    }
  }

  return (
    <form id={id} noValidate onSubmit={enviar} className="w-full">
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <label htmlFor={`${base}-email`} className="sr-only">
          Correo electrónico
        </label>
        <input
          id={`${base}-email`}
          name="email_address"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          placeholder="Escribe tu correo electrónico"
          aria-describedby={`${base}-msg`}
          aria-invalid={estado === "error"}
          className={cn(
            "min-h-14 w-full flex-1 rounded-xl border-[1.5px] px-4 text-base transition-colors outline-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-azul aria-[invalid=true]:border-[#b3261e]",
            oscuro
              ? "border-offwhite/40 bg-oscuro-2 text-offwhite placeholder:text-offwhite/60 focus:border-offwhite"
              : "border-oscuro/55 bg-white text-oscuro placeholder:text-oscuro/70 focus:border-oscuro"
          )}
        />
        <div
          aria-hidden="true"
          className="absolute -left-[9999px] h-px w-px overflow-hidden"
        >
          <label>
            Empresa
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              name="empresa"
            />
          </label>
        </div>
        <button
          type="submit"
          disabled={estado === "enviando"}
          className={cn(
            "group/btn inline-flex min-h-14 shrink-0 items-center justify-center gap-2 rounded-xl bg-azul px-6 font-bold text-oscuro transition-[transform,box-shadow,background-color] duration-300 ease-(--ease-suave) hover:-translate-y-0.5 active:scale-[0.98] disabled:cursor-wait",
            oscuro
              ? "shadow-[0_2px_0_0_var(--color-offwhite)] hover:shadow-[0_4px_0_0_var(--color-offwhite)]"
              : "shadow-[0_2px_0_0_var(--color-oscuro)] hover:shadow-[0_4px_0_0_var(--color-oscuro)]"
          )}
        >
          <span>{estado === "enviando" ? "Enviando…" : etiquetaBoton}</span>
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover/btn:translate-x-0.5"
          >
            →
          </span>
        </button>
      </div>
      <p
        id={`${base}-msg`}
        aria-live="polite"
        role="status"
        className={cn(
          "mt-2 min-h-5 text-sm font-medium",
          estado === "error"
            ? oscuro
              ? "text-crece"
              : "text-[#b3261e]"
            : oscuro
              ? "text-optimiza"
              : "text-oscuro"
        )}
      >
        {mensaje}
      </p>
    </form>
  )
}
