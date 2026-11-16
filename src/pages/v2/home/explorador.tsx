import { Link } from "react-router-dom"
import { Flecha } from "@/components/v2/flecha"
import { useExplorador } from "../hooks/use-explorador"
import { FiltrosExplorador } from "./filtros-explorador"
import { TarjetaOportunidad } from "./tarjeta-oportunidad"

/** En la home mostramos hasta nueve; el resto vive en /oportunidades. */
const LIMITE = 9

export function Explorador() {
  const { filtros, alternar, limpiar, activos, hayFiltros, total, visibles } =
    useExplorador(LIMITE)

  return (
    <section
      id="explorador"
      aria-labelledby="explorador-titulo"
      className="scroll-mt-16 border-t border-linea py-20 lg:py-28"
    >
      <div className="contenedor">
        <h2 id="explorador-titulo" className="text-titulo">
          Encuentra la beca que va <em>contigo</em>
        </h2>

        <div className="mt-10">
          <FiltrosExplorador
            filtros={filtros}
            activos={activos}
            onElegir={alternar}
          />

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <p aria-live="polite" className="font-bold">
              {total} {total === 1 ? "oportunidad" : "oportunidades"}
              {total > LIMITE ? ` · mostrando ${LIMITE}` : ""}
            </p>
            {hayFiltros && (
              <button
                type="button"
                onClick={limpiar}
                className="min-h-11 font-bold underline underline-offset-4"
              >
                Quitar filtros
              </button>
            )}
          </div>

          {/* La clave fuerza el remontaje para que las tarjetas vuelvan a entrar. */}
          <ul
            key={JSON.stringify(filtros)}
            className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {visibles.map((oportunidad) => (
              <li key={oportunidad.id} className="entra flex">
                <TarjetaOportunidad oportunidad={oportunidad} />
              </li>
            ))}
          </ul>

          {total === 0 && (
            <div className="mt-6 max-w-xl">
              <p className="font-display text-2xl">
                Ninguna oportunidad coincide con esos filtros
              </p>
              <p className="mt-2 text-oscuro/80">
                Prueba quitando uno. Cada domingo sumamos nuevas.
              </p>
            </div>
          )}

          <div className="mt-8">
            <Link
              to="/oportunidades"
              className="group/more inline-flex min-h-11 items-center gap-2 font-bold underline-offset-4 hover:underline"
            >
              Ver todas las oportunidades
              <Flecha className="bg-optimiza text-oscuro group-hover/more:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
