import { Outlet } from "react-router-dom"
import { LogoLevely } from "./logo-levely"

/**
 * Chrome reducido para las vistas de un solo paso.
 *
 * /confirmacion llega desde el correo de confirmación de Kit y tiene una
 * sola tarea: que el recién suscrito haga los tres pasos. La cabecera
 * completa (menú + "Suscríbete gratis") compite con eso y además ofrece
 * suscribirse a quien acaba de suscribirse, así que aquí queda solo el
 * wordmark, que sigue llevando a la home.
 */
export default function LayoutMinimo() {
  return (
    <div className="levely-v2 antialiased">
      <header className="bg-offwhite">
        <div className="contenedor flex h-20 items-center">
          <LogoLevely className="h-7 sm:h-8" />
        </div>
      </header>

      <main id="contenido" className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-oscuro py-14 text-offwhite lg:py-16">
        <div className="contenedor text-center">
          <p className="antetitulo text-offwhite/70">Levely®</p>
          <p className="mx-auto mt-4 max-w-4xl font-display text-[1.75rem] leading-tight italic sm:text-[2.1rem]">
            Las oportunidades existen.{" "}
            <span className="text-optimiza">Ahora puedes encontrarlas.</span>
          </p>
        </div>
      </footer>
    </div>
  )
}
