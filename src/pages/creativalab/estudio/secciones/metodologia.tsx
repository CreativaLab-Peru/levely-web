import { etapas } from "@/pages/creativalab/data/metodologia"
import { Antetitulo } from "@/pages/creativalab/componentes/antetitulo"
import { numero } from "../numeracion"

/** Cada etapa declara su resultado: es lo que reduce la incertidumbre de
 *  quien todavía no trabajó con nosotros. */
export function Metodologia() {
  return (
    <section
      className="section method"
      id="metodologia"
      aria-labelledby="cl-metodo"
    >
      <div className="method__bloom" aria-hidden="true" />
      <div className="wrap">
        <header className="method__head">
          <div>
            <Antetitulo num={numero("metodologia")}>Cómo trabajamos</Antetitulo>
            <h2 className="h2" id="cl-metodo">
              De la primera conversación a algo que puedes poner en marcha.
            </h2>
          </div>
          <p className="method__intro">
            Cada proyecto tiene su propio desafío. Nuestro proceso combina
            escucha, dirección creativa y ejecución para construir contigo.
          </p>
        </header>

        <ol className="steps">
          {etapas.map((etapa) => (
            <li className="step" key={etapa.num}>
              <span className="step__n" aria-hidden="true">
                {etapa.num}
              </span>
              <span className="step__node" aria-hidden="true" />
              <h3 className="step__name">{etapa.nombre}</h3>
              <p className="step__text">{etapa.texto}</p>
              <p className="step__result">
                <span className="kicker">
                  Resultado{etapa.duracion ? ` · ${etapa.duracion}` : ""}
                </span>
                {etapa.resultado}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
