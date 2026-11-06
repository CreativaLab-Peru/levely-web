import { CORREO, UBICACION, WHATSAPP } from "@/pages/creativalab/config"
import { garantias } from "@/pages/creativalab/data/garantias"
import { Antetitulo } from "@/pages/creativalab/componentes/antetitulo"
import { Formulario } from "@/pages/creativalab/componentes/formulario"
import { IconoWhatsApp } from "@/pages/creativalab/componentes/iconos"
import { numero } from "../numeracion"

/** El cierre: WhatsApp arriba y el formulario — que también termina en
 *  WhatsApp — al lado. Las tres señales de confianza van acá en vez de ocupar
 *  una sección propia. */
export function Contacto() {
  return (
    <section
      className="section contact"
      id="contacto"
      aria-labelledby="cl-contacto"
    >
      <div className="contact__horizon" aria-hidden="true" />
      <div className="wrap contact__grid">
        <div className="contact__intro">
          <div>
            <Antetitulo num={numero("contacto")}>Empecemos</Antetitulo>
            <h2 className="h2" id="cl-contacto">
              Cuéntanos tu proyecto por WhatsApp.
            </h2>
          </div>
          <p className="lead">
            Es nuestro canal de siempre: escribes, te respondemos en 24 horas
            hábiles y agendamos una llamada de 45 minutos, sin costo.
          </p>

          {WHATSAPP && (
            <a
              className="btn btn--primary btn--lg"
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconoWhatsApp />
              Abrir WhatsApp
            </a>
          )}

          <ul className="confianza">
            {garantias.map((garantia) => (
              <li key={garantia.titulo}>
                <strong>{garantia.titulo}.</strong> {garantia.detalle}
              </li>
            ))}
          </ul>

          <ul className="contact__direct">
            {CORREO && (
              <li>
                <span className="kicker">Correo</span>
                <a className="selectable" href={`mailto:${CORREO}`}>
                  {CORREO}
                </a>
              </li>
            )}
            <li>
              <span className="kicker">Dónde estamos</span>
              {UBICACION.ciudad}
            </li>
          </ul>
        </div>

        <Formulario />
      </div>
    </section>
  )
}
