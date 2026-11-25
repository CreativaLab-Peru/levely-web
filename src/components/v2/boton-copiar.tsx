import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

type Estado = "libre" | "copiado" | "error"

/** Copia al portapapeles sin depender de él: si la API falla (contexto no
 *  seguro, permisos, navegador viejo) avisamos en vez de fingir que copió.
 *  El texto siempre está visible en la página, así que se puede copiar a mano. */
async function copiar(texto: string) {
  try {
    await navigator.clipboard.writeText(texto)
    return true
  } catch {
    // Camino viejo: un textarea fuera de pantalla y execCommand.
    try {
      const campo = document.createElement("textarea")
      campo.value = texto
      campo.setAttribute("readonly", "")
      campo.style.cssText = "position:fixed;top:0;left:-9999px"
      document.body.append(campo)
      campo.select()
      const listo = document.execCommand("copy")
      campo.remove()
      return listo
    } catch {
      return false
    }
  }
}

export function BotonCopiar({
  texto,
  etiqueta,
  className,
}: {
  /** Lo que se copia. */
  texto: string
  /** Lo que se lee en el botón en reposo. */
  etiqueta: string
  className?: string
}) {
  const [estado, setEstado] = useState<Estado>("libre")
  const reloj = useRef<number | undefined>(undefined)

  // El botón vuelve a su estado normal solo; si la vista se desmonta antes,
  // el timeout no debe intentar actualizar nada.
  useEffect(() => () => window.clearTimeout(reloj.current), [])

  async function alHacerClic() {
    const listo = await copiar(texto)
    setEstado(listo ? "copiado" : "error")
    window.clearTimeout(reloj.current)
    reloj.current = window.setTimeout(() => setEstado("libre"), 2500)
  }

  return (
    <button
      type="button"
      onClick={alHacerClic}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-xl border-[1.5px] border-oscuro/55 bg-white px-4 text-[0.95rem] font-bold text-oscuro transition-[background-color,border-color] hover:border-oscuro hover:bg-optimiza",
        className
      )}
    >
      <span>
        {estado === "copiado"
          ? "¡Copiado!"
          : estado === "error"
            ? "No se pudo copiar"
            : etiqueta}
      </span>
      {estado === "copiado" ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m5 12.5 4.5 4.5L19 7" />
        </svg>
      ) : (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        >
          <rect x="9" y="9" width="11" height="11" rx="2.5" />
          <path d="M5.5 15H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v.5" />
        </svg>
      )}
      <span aria-live="polite" className="sr-only">
        {estado === "copiado"
          ? `${texto} copiado al portapapeles`
          : estado === "error"
            ? "No pudimos copiarlo, selecciónalo del texto de arriba"
            : ""}
      </span>
    </button>
  )
}
