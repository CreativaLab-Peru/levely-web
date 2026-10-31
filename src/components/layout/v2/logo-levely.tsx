import { Link } from "react-router-dom"
import { cn } from "@/lib/utils"

export function LogoLevely({
  className,
  lazy = false,
}: {
  className?: string
  lazy?: boolean
}) {
  return (
    <Link
      to="/"
      aria-label="Levely, ir al inicio"
      className="inline-flex min-h-11 items-center"
    >
      <img
        src="/v2/logo-levely.png"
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
