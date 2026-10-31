import { useNavigate } from "react-router-dom"
import {
  arcosVisibles,
  destinos,
  origen,
  trazoPeru,
  trazosBase,
  trazosDestacados,
} from "../data/mapa"
import { oportunidades } from "../data/oportunidades"

/** Curva suave entre el origen y el destino, combada hacia arriba. */
function arco(cx: number, cy: number) {
  const mitadX = (origen.cx + cx) / 2
  const mitadY = (origen.cy + cy) / 2
  const distancia = Math.hypot(cx - origen.cx, cy - origen.cy)
  return `M${origen.cx},${origen.cy} Q${mitadX},${mitadY - distancia * 0.35} ${cx},${cy}`
}

const cuantas = (pais: string) =>
  oportunidades.filter((oportunidad) => oportunidad.pais === pais).length

/** Enlace al explorador con el país ya filtrado. */
const filtroDe = (pais: string) =>
  `/?pais=${encodeURIComponent(pais)}&cobertura=todas#explorador`

export function Mapa() {
  const navegar = useNavigate()

  /** Filtra el explorador y sube hasta él, que queda por encima del mapa. */
  const irAlExplorador = (evento: React.MouseEvent, pais: string) => {
    if (
      evento.metaKey ||
      evento.ctrlKey ||
      evento.shiftKey ||
      evento.button !== 0
    )
      return
    evento.preventDefault()
    navegar(filtroDe(pais))
    document.getElementById("explorador")?.scrollIntoView()
  }

  return (
    <section
      aria-labelledby="mapa-titulo"
      className="overflow-hidden border-t border-linea py-20 lg:py-28"
    >
      <div className="contenedor">
        <h2 id="mapa-titulo" className="text-titulo">
          Desde Perú hacia el{" "}
          <span className="marcador marcador-azul">mundo</span>
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-oscuro/85">
          Nueve destinos, un mismo punto de partida. Toca un país para ver sus
          becas.
        </p>

        <div className="mt-10">
          <div className="aspect-[2/1] w-full">
            <div className="relative">
              <svg
                viewBox="0 0 960 480"
                className="h-auto w-full"
                role="group"
                aria-label="Mapa de oportunidades por país"
              >
                <g className="stroke-offwhite stroke-[0.6]" aria-hidden="true">
                  {trazosBase.map((d) => (
                    <path key={d} d={d} className="fill-[#dcdcd2]" />
                  ))}
                  {trazosDestacados.map((d) => (
                    <path
                      key={d}
                      d={d}
                      className="cursor-pointer fill-azul/45 transition-colors hover:fill-azul/70"
                    />
                  ))}
                  <path d={trazoPeru} className="fill-crece/80" />
                </g>

                <g aria-hidden="true" fill="none">
                  {destinos.slice(0, arcosVisibles).map((destino, i) => (
                    <g key={destino.pais}>
                      <path
                        d={arco(destino.cx, destino.cy)}
                        pathLength="1"
                        className="mapa-arco stroke-oscuro/35"
                        strokeWidth="1.4"
                        style={{ animationDelay: `${i * 0.25}s` }}
                      />
                      <path
                        d={arco(destino.cx, destino.cy)}
                        pathLength="1"
                        className="mapa-flujo stroke-crece"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                    </g>
                  ))}
                </g>

                <g aria-hidden="true">
                  <circle
                    cx={origen.cx}
                    cy={origen.cy}
                    r="14"
                    className="mapa-pulso fill-crece/40"
                  />
                  <circle
                    cx={origen.cx}
                    cy={origen.cy}
                    r="6"
                    className="fill-crece stroke-offwhite"
                    strokeWidth="2"
                  />
                  <text
                    x={origen.cx + 10}
                    y={origen.cy + 22}
                    className="fill-oscuro font-cuerpo text-[15px] font-bold"
                  >
                    Perú
                  </text>
                </g>

                {destinos.map((destino, i) => {
                  const total = cuantas(destino.pais)
                  const texto = `${destino.pais}: ${total} ${
                    total === 1 ? "oportunidad" : "oportunidades"
                  }`
                  return (
                    <a
                      key={destino.pais}
                      href={filtroDe(destino.pais)}
                      onClick={(evento) => irAlExplorador(evento, destino.pais)}
                      aria-label={`${texto}. Filtrar el explorador`}
                      className="group cursor-pointer outline-none"
                    >
                      <title>{texto}</title>
                      <circle
                        cx={destino.cx}
                        cy={destino.cy}
                        r="18"
                        className="mapa-pulso fill-azul/35"
                        style={{ animationDelay: `${(i % 5) * 0.4}s` }}
                      />
                      <circle
                        cx={destino.cx}
                        cy={destino.cy}
                        r="11"
                        className="fill-azul stroke-oscuro transition-transform group-focus-visible:stroke-[3px]"
                        strokeWidth="1.5"
                      />
                      <text
                        x={destino.cx}
                        y={destino.cy + 4.5}
                        textAnchor="middle"
                        className="pointer-events-none fill-oscuro font-cuerpo text-[12px] font-bold"
                      >
                        {total}
                      </text>
                    </a>
                  )
                })}
              </svg>
            </div>
          </div>
        </div>

        <h3 className="sr-only">Países con oportunidades</h3>
        <ul
          className="mt-6 flex flex-wrap gap-2"
          aria-label="Países con oportunidades"
        >
          {destinos.map((destino) => (
            <li key={destino.pais}>
              <a
                href={filtroDe(destino.pais)}
                onClick={(evento) => irAlExplorador(evento, destino.pais)}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border-[1.5px] border-linea bg-white px-3 text-sm font-medium transition-colors hover:border-oscuro"
              >
                {destino.pais}
                <span className="rounded-md bg-azul px-1.5 py-0.5 text-xs font-bold">
                  {cuantas(destino.pais)}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
