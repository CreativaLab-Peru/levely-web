import { cn } from "@/lib/utils"

/** Imagen del sitio.
 *
 * Toda la fotografía va en blanco y negro; el color queda para las portadas
 * del portafolio (`color`). Si no hay `src` no renderiza nada: preferimos que
 * el bloque desaparezca antes que mostrar un recuadro de relleno.
 */
export function Medio({
  src,
  alt,
  ratio,
  color = false,
  className = "",
  ancho,
  alto,
  prioridad = false,
}: {
  src?: string
  alt: string
  /** Proporción CSS, ej. "4/5" o "4/3". */
  ratio?: string
  color?: boolean
  className?: string
  ancho?: number
  alto?: number
  /** El hero no se carga en diferido. */
  prioridad?: boolean
}) {
  if (!src) return null

  return (
    <div
      className={cn("media", className)}
      style={ratio ? ({ "--r": ratio } as React.CSSProperties) : undefined}
    >
      <img
        src={src}
        alt={alt}
        width={ancho}
        height={alto}
        className={color ? undefined : "bw"}
        loading={prioridad ? "eager" : "lazy"}
        decoding="async"
      />
    </div>
  )
}
