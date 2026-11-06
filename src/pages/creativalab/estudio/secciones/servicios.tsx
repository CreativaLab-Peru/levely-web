import { useState } from "react"
import { servicios } from "@/pages/creativalab/data/servicios"
import { Antetitulo } from "@/pages/creativalab/componentes/antetitulo"
import { IconoMas } from "@/pages/creativalab/componentes/iconos"
import { numero } from "../numeracion"

/** Los cinco servicios en lista vertical, no en cuadrícula de iconos: el
 *  cliente busca su problema, no nuestro catálogo.
 *
 * Los paneles arrancan cerrados y el resumen queda siempre visible: con cinco
 * servicios abiertos la sección se vuelve interminable. */
export function Servicios() {
  const [abierto, setAbierto] = useState<string | null>(null)

  return (
    <section
      className="section services"
      id="servicios"
      aria-labelledby="cl-servicios"
    >
      <div className="wrap">
        <header className="section-head">
          <Antetitulo num={numero("servicios")}>Lo que hacemos</Antetitulo>
          <h2 className="h2 services__title" id="cl-servicios">
            Diseñamos, construimos y potenciamos con IA.
          </h2>
        </header>

        <ol className="svc-list">
          {servicios.map((servicio) => {
            const expandido = abierto === servicio.slug
            const idPanel = `cl-panel-${servicio.slug}`

            return (
              <li
                className="svc"
                key={servicio.slug}
                id={`servicio-${servicio.slug}`}
              >
                <div className="svc__head">
                  <span className="svc__num" aria-hidden="true">
                    {servicio.num}
                  </span>
                  <div className="svc__main">
                    <h3 className="svc__name">{servicio.nombre}</h3>
                    <p className="svc__lead">{servicio.lead}</p>
                  </div>
                  <div className="svc__text">
                    <p>{servicio.texto}</p>
                    {servicio.plazo && (
                      <p className="svc__plazo">
                        Plazo típico: {servicio.plazo}
                      </p>
                    )}
                  </div>
                  <button
                    className="svc__toggle"
                    type="button"
                    aria-expanded={expandido}
                    aria-controls={idPanel}
                    onClick={() => setAbierto(expandido ? null : servicio.slug)}
                  >
                    <span>{expandido ? "Ocultar" : "Ver detalle"}</span>
                    <IconoMas />
                  </button>
                </div>

                <div className="svc__panel" id={idPanel} hidden={!expandido}>
                  <div className="svc__panel-in">
                    <div className="svc__body">
                      <p className="kicker">Puede incluir</p>
                      <ul className="ticks">
                        {servicio.incluye.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                      {servicio.nota && (
                        <p className="svc__note">{servicio.nota}</p>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
