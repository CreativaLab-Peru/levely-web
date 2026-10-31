import { useState } from "react"
import { Link } from "react-router-dom"
import { LogoLevely } from "./logo-levely"
import { navegacion } from "./enlaces"

export function SiteHeader() {
  const [abierto, setAbierto] = useState(false)
  const cerrar = () => setAbierto(false)

  return (
    <header className="sticky top-0 z-50 bg-offwhite transition-[background-color,box-shadow] duration-300">
      <div className="contenedor flex h-16 items-center justify-between gap-4">
        <LogoLevely className="h-7 sm:h-8" />

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navegacion.map((enlace) => (
              <li key={enlace.etiqueta}>
                <Link
                  to={enlace.href}
                  className="inline-flex min-h-11 items-center rounded-lg px-3 text-[0.95rem] font-medium transition-colors hover:bg-oscuro/5"
                >
                  {enlace.etiqueta}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/#suscribete"
            className="hidden min-h-11 items-center rounded-xl bg-oscuro px-4 text-[0.95rem] font-bold text-offwhite transition-colors hover:bg-oscuro-2 sm:inline-flex"
          >
            Suscríbete gratis
          </Link>
          <button
            type="button"
            onClick={() => setAbierto((previo) => !previo)}
            aria-expanded={abierto}
            aria-controls="menu-movil"
            className="inline-grid size-11 place-items-center rounded-xl border-[1.5px] border-oscuro md:hidden"
          >
            <span className="sr-only">
              {abierto ? "Cerrar menú" : "Abrir menú"}
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {abierto ? (
                <path d="M6 6l12 12M18 6 6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h10" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <nav
        id="menu-movil"
        aria-label="Menú móvil"
        hidden={!abierto}
        className="border-t border-linea bg-offwhite md:hidden"
      >
        <ul className="contenedor flex flex-col py-3">
          {navegacion.map((enlace) => (
            <li key={enlace.etiqueta}>
              <Link
                to={enlace.href}
                onClick={cerrar}
                className="flex min-h-12 items-center border-b border-linea font-display text-2xl"
              >
                {enlace.etiqueta}
              </Link>
            </li>
          ))}
          <li className="pt-4">
            <Link
              to="/#suscribete"
              onClick={cerrar}
              className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-oscuro px-4 font-bold text-offwhite"
            >
              Suscríbete gratis
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}
