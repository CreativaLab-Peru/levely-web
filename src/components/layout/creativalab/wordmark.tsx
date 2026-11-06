import { cn } from "@/lib/utils"

/** El logotipo es tipográfico: "Creativa" en sans + "Lab" en serif, con el
 *  punto azul. No hay archivo de imagen que mantener. */
export function Wordmark({ grande = false }: { grande?: boolean }) {
  return (
    <span
      className={cn("wordmark", grande && "wordmark--lg")}
      aria-label="CreativaLab"
    >
      <span aria-hidden="true">Creativa</span>
      <span className="wordmark__lab" aria-hidden="true">
        Lab
      </span>
    </span>
  )
}
