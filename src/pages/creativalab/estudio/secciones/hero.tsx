import { WHATSAPP, UBICACION } from "@/pages/creativalab/config"
import { senales } from "@/pages/creativalab/data/senales"
import { IconoWhatsApp } from "@/pages/creativalab/componentes/iconos"
import { Medio } from "@/pages/creativalab/componentes/medio"
import { cn } from "@/lib/utils"

/** TODO: foto del equipo en el estudio, B/N, 2400×1500. Mientras no exista,
 *  el hero se arma a una columna: se ve mejor que un recuadro vacío. */
const FOTO: string | undefined = undefined

export function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="cl-hero-titulo">
      <div className="hero__glow" aria-hidden="true" />
      <div className="wrap">
        <div className="hero__top">
          <p className="hero__eyebrow">
            <span className="dot" aria-hidden="true" />
            Estudio de diseño y tecnología
          </p>
          <p className="hero__place">
            {UBICACION.ciudad}
            <span className="hero__coords">{UBICACION.coordenadas}</span>
          </p>
        </div>

        <h1 className="hero__title" id="cl-hero-titulo">
          Tu próxima etapa empieza con una buena idea.
          <br />
          La construimos <span className="sf">contigo.</span>
        </h1>

        <div className={cn("hero__grid", FOTO && "hero__grid--con-foto")}>
          <div className="hero__copy">
            <p className="lead">
              Estrategia, diseño y tecnología para convertir los desafíos de tu
              empresa en soluciones que puedas usar.
            </p>
            <div className="actions" id="cl-hero-cta">
              <a
                className="btn btn--primary btn--lg"
                href={`https://wa.me/${WHATSAPP}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconoWhatsApp />
                Escríbenos por WhatsApp
              </a>
              <a className="btn btn--secondary btn--lg" href="#servicios">
                Ver servicios
              </a>
            </div>
          </div>

          {FOTO && (
            <figure className="hero__figure">
              <Medio
                src={FOTO}
                alt="El equipo de CreativaLab trabajando en el estudio, en Cusco"
                ratio="16/10"
                className="hero__media"
                prioridad
              />
            </figure>
          )}
        </div>

        {senales.length > 0 && (
          <ul className="senales">
            {senales.map((senal) => (
              <li key={senal.texto}>
                <span className="senales__v">{senal.valor}</span>
                <span className="senales__t">{senal.texto}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
