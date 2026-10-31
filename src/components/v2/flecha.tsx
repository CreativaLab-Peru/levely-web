import { cn } from "@/lib/utils"

/** Flecha dentro de un cuadrito de color, el remate de casi todos los CTA. */
export function Flecha({
  className,
  diagonal = false,
}: {
  className?: string
  /** En las tarjetas la flecha va inclinada. */
  diagonal?: boolean
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-grid size-6 shrink-0 place-items-center rounded-md transition-transform duration-300 ease-(--ease-suave)",
        className
      )}
    >
      <svg
        viewBox="0 0 16 16"
        className={cn("size-3.5", diagonal && "-rotate-45")}
        fill="none"
      >
        <path
          d="M3 8h9.5M8.5 4l4 4-4 4"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  )
}
