import { Link } from "react-router-dom"
import { cn } from "@/lib/utils"
import { Flecha } from "@/components/v2/flecha"
import { REDES } from "@/pages/v2/config"
import { LogoLevely } from "./logo-levely"
import { legales, navegacionPie } from "./enlaces"

const redes = [
  { etiqueta: "Instagram", href: REDES.instagram, color: "bg-conecta" },
  { etiqueta: "LinkedIn", href: REDES.linkedin, color: "bg-azul" },
]

export function SiteFooter() {
  return (
    <footer className="bg-oscuro text-offwhite">
      <div className="contenedor grid grid-cols-1 gap-10 py-14 md:grid-cols-[1.3fr_1fr_1fr]">
        <div className="max-w-sm">
          <LogoLevely className="h-7 sm:h-8" tono="claro" lazy />
          <p className="mt-4 text-offwhite/80">
            Becas full funded, fellowships, voluntariados y concursos
            internacionales. Cada domingo en tu correo.
          </p>
        </div>

        <nav aria-label="Pie de página">
          <h2 className="antetitulo text-optimiza">Levely</h2>
          <ul className="mt-3 grid gap-1">
            {navegacionPie.map((enlace) => (
              <li key={enlace.etiqueta}>
                <Link
                  to={enlace.href}
                  className="inline-flex min-h-11 items-center hover:underline hover:underline-offset-4"
                >
                  {enlace.etiqueta}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="antetitulo text-optimiza">Síguenos</h2>
          <ul className="mt-3 grid gap-1">
            {redes.map((red) => (
              <li key={red.etiqueta}>
                <a
                  href={red.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-11 items-center gap-2 hover:underline hover:underline-offset-4"
                >
                  {red.etiqueta}{" "}
                  <Flecha diagonal className={cn(red.color, "text-oscuro")} />
                  <span className="sr-only">(se abre en otra pestaña)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-linea-clara">
        <div className="contenedor flex flex-col gap-2 py-6 text-sm text-offwhite/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Levely. Hecho en Perú para
            Latinoamérica.
          </p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-1">
            {legales.map((enlace) => (
              <li key={enlace.etiqueta}>
                <Link
                  to={enlace.href}
                  className="underline underline-offset-4 hover:text-offwhite"
                >
                  {enlace.etiqueta}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
