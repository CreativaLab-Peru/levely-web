import type { ComponentProps } from "react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// Clases completas y literales: Tailwind no detecta nombres armados con interpolación.
const TONES = {
  solid:
    "bg-primary hover:-translate-y-0.5 hover:bg-primary hover:shadow-[0_10px_30px_rgba(210,255,125,0.25)]",
  ghost:
    "border border-primary/15 bg-transparent hover:border-white/35 hover:bg-transparent ",
  outline:
    "border bg-primary/20 bg-transparent hover:bg-primary/40 hover:bg-primary/5",
} as const

type RadarButtonProps = ComponentProps<typeof Button> & {
  tone?: keyof typeof TONES
}

/**
 * Botón "pill" de la landing del Radar. Envuelve el Button de shadcn, así que
 * acepta `asChild` (para renderizar un <a> sin anidar <button> dentro de <a>) y `size`.
 */
export function RadarButton({
  tone = "solid",
  className,
  ...props
}: RadarButtonProps) {
  return (
    <Button
      className={cn(
        "group cursor-pointer gap-2 rounded-full font-bold transition-all duration-200",
        TONES[tone],
        className
      )}
      {...props}
    />
  )
}

/** Flecha que se desplaza al hacer hover en el RadarButton padre (usa `group`). */
export function RadarArrow() {
  return (
    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
  )
}
