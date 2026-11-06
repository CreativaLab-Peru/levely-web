import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { WHATSAPP } from "@/pages/creativalab/config"
import { proyectos } from "@/pages/creativalab/data/portafolio"
import { IconoWhatsApp } from "@/pages/creativalab/componentes/iconos"
import { Wordmark } from "./wordmark"
import { ESTUDIO, navegacion } from "./enlaces"
import { cn } from "@/lib/utils"

const WHATSAPP_URL = `https://wa.me/${WHATSAPP}`

export function Cabecera() {
  const [abierto, setAbierto] = useState(false)
  const [conSombra, setConSombra] = useState(false)
  const boton = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const cerrar = () => setAbierto(false)

  // El borde inferior aparece recién cuando la página se movió.
  useEffect(() => {
    const alScroll = () => setConSombra(window.scrollY > 8)
    alScroll()
    window.addEventListener("scroll", alScroll, { passive: true })
    return () => window.removeEventListener("scroll", alScroll)
  }, [])

  // El menú móvil cubre la pantalla: mientras está abierto, el fondo no scrollea.
  useEffect(() => {
    if (!abierto) return
    const previo = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = previo
    }
  }, [abierto])

  // El panel tapa la pantalla: al abrirlo el foco entra, y Escape lo cierra
  // devolviendo el foco al botón.
  useEffect(() => {
    if (!abierto) return

    panel.current?.querySelector<HTMLElement>("a")?.focus()

    const alTeclear = (evento: KeyboardEvent) => {
      if (evento.key !== "Escape") return
      setAbierto(false)
      boton.current?.focus()
    }
    window.addEventListener("keydown", alTeclear)
    return () => window.removeEventListener("keydown", alTeclear)
  }, [abierto])

  // Al pasar a escritorio desaparece el botón del menú: si quedaba abierto, el
  // panel se quedaría sin forma de cerrarse y el scroll bloqueado.
  useEffect(() => {
    const escritorio = window.matchMedia("(min-width: 1021px)")
    const alCambiar = (evento: MediaQueryListEvent) => {
      if (evento.matches) setAbierto(false)
    }
    escritorio.addEventListener("change", alCambiar)
    return () => escritorio.removeEventListener("change", alCambiar)
  }, [])

  const enlaces = navegacion.filter(
    (enlace) => enlace.soloConContenido !== "portafolio" || proyectos.length > 0
  )

  return (
    <header className={cn("cl-cabecera", conSombra && "is-scrolled")}>
      <div className="wrap cl-cabecera__in">
        <Link className="brand" to={ESTUDIO} onClick={cerrar}>
          <Wordmark />
        </Link>

        <nav className="nav" aria-label="Principal">
          <ul className="nav__list">
            {enlaces.map((enlace) => (
              <li key={enlace.etiqueta}>
                <Link to={enlace.href}>{enlace.etiqueta}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <a
          className="btn btn--primary btn--sm nav__cta"
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          <IconoWhatsApp size={16} />
          WhatsApp
        </a>

        <button
          className="menu-btn"
          ref={boton}
          type="button"
          aria-expanded={abierto}
          aria-controls="menu-movil"
          onClick={() => setAbierto((previo) => !previo)}
        >
          <span className="menu-btn__label">{abierto ? "Cerrar" : "Menú"}</span>
          <span className="menu-btn__bars" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </div>

      <div
        className="mobile-menu"
        id="menu-movil"
        ref={panel}
        hidden={!abierto}
      >
        <nav className="wrap" aria-label="Menú móvil">
          <ul className="mobile-menu__list">
            {enlaces.map((enlace) => (
              <li key={enlace.etiqueta}>
                <Link to={enlace.href} onClick={cerrar}>
                  <span className="mobile-menu__n">{enlace.num}</span>
                  {enlace.etiqueta}
                </Link>
              </li>
            ))}
          </ul>
          <a
            className="btn btn--primary"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={cerrar}
          >
            <IconoWhatsApp />
            Escríbenos por WhatsApp
          </a>
        </nav>
      </div>
    </header>
  )
}
