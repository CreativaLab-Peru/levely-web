import { Link } from "react-router-dom"
import { cn } from "@/lib/utils"

/** El wordmark existe en dos tintas y no son intercambiables: la oscura es la
 *  de la cabecera (fondo offwhite) y la clara la del pie (fondo oscuro).
 *  Ambas salen del prototipo; las extrae scripts/extraer-assets-prototipo.mjs. */
const ARCHIVOS = {
  oscuro: "/v2/logo-levely.png",
  claro: "/v2/logo-levely-claro.png",
} as const

export function LogoLevely({
  className,
  tono = "oscuro",
  lazy = false,
}: {
  className?: string
  /** Tinta del wordmark, no del fondo: "claro" para secciones oscuras. */
  tono?: keyof typeof ARCHIVOS
  lazy?: boolean
}) {
  return (
    <Link
      to="/"
      aria-label="Levely, ir al inicio"
      className="inline-flex min-h-11 items-center"
    >
      <img
        src={ARCHIVOS[tono]}
        alt="Levely"
        width={749}
        height={216}
        loading={lazy ? "lazy" : "eager"}
        decoding="async"
        className={cn("w-auto", className)}
      />
    </Link>
  )
}
