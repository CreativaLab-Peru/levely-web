import { Link } from "react-router-dom"
import {
  CORREO,
  LEVELY_URL,
  REDES,
  UBICACION,
  WHATSAPP,
} from "@/pages/creativalab/config"
import { proyectos } from "@/pages/creativalab/data/portafolio"
import { Wordmark } from "./wordmark"
import { ESTUDIO, navegacion } from "./enlaces"

/** +51 914 773 770 se lee mejor que 51914773770. Si el número no tiene el
 *  formato peruano de 9 dígitos, se muestra tal cual. */
function telefonoLegible(numero: string) {
  const peruano = /^51(\d{3})(\d{3})(\d{3})$/.exec(numero)
  return peruano
    ? `+51 ${peruano[1]} ${peruano[2]} ${peruano[3]}`
    : `+${numero}`
}

export function Pie() {
  const enlaces = navegacion.filter(
    (enlace) => enlace.soloConContenido !== "portafolio" || proyectos.length > 0
  )

  return (
    <footer className="cl-pie">
      <div className="wrap">
        <div className="cl-pie__top">
          <div className="cl-pie__brand">
            <Wordmark />
            <p>
              Estudio de diseño y tecnología. Desde Cusco, construimos contigo.
            </p>
          </div>

          <div className="cl-pie__col">
            <p className="kicker">Navegación</p>
            <ul>
              {enlaces.map((enlace) => (
                <li key={enlace.etiqueta}>
                  <Link to={enlace.href}>{enlace.etiqueta}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="cl-pie__col">
            <p className="kicker">Contacto</p>
            <ul>
              <li>
                <Link to={`${ESTUDIO}#contacto`}>
                  Escríbenos por el formulario
                </Link>
              </li>
              {CORREO && (
                <li>
                  <a href={`mailto:${CORREO}`}>{CORREO}</a>
                </li>
              )}
              {WHATSAPP && (
                <li>
                  <a href={`https://wa.me/${WHATSAPP}`}>
                    WhatsApp {telefonoLegible(WHATSAPP)}
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div className="cl-pie__col">
            {REDES.length > 0 && (
              <>
                <p className="kicker">Redes</p>
                <ul>
                  {REDES.map((red) => (
                    <li key={red.etiqueta}>
                      <a
                        href={red.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {red.etiqueta}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <p className="kicker">Producto propio</p>
            <ul>
              <li>
                <a href={LEVELY_URL} target="_blank" rel="noopener noreferrer">
                  Levely, nuestro producto de IA
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="cl-pie__bottom">
          <p>
            © {new Date().getFullYear()} CreativaLab · {UBICACION.ciudad}
          </p>
          <Link to="/consultoria/privacidad">Política de privacidad</Link>
        </div>
      </div>
    </footer>
  )
}
