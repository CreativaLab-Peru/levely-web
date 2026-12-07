import { Link } from "react-router-dom"
import { Flecha } from "@/components/v2/flecha"
import { etiquetaDe } from "../data/filtros"
import type { Oportunidad } from "../data/oportunidades"

export function TarjetaOportunidad({
  oportunidad,
}: {
  oportunidad: Oportunidad
}) {
  return (
    <div
      className="carpeta group h-full"
      style={
        {
          "--carpeta-frente": "#ffffff",
          "--carpeta-trasera": "#e4e4da",
        } as React.CSSProperties
      }
    >
      <span aria-hidden="true" className="carpeta-trasera" />
      <span aria-hidden="true" className="carpeta-hoja">
        <span>{oportunidad.cubre}</span>
      </span>

      <div className="carpeta-frente text-oscuro">
        <div className="flex flex-wrap items-end gap-1.5">
          <span className="tag text-oscuro [--tag-bg:var(--color-azul)]">
            {etiquetaDe("cobertura", oportunidad.cobertura)}
          </span>
          <span className="tag tag-borde text-oscuro [--tag-bg:var(--color-offwhite)] [--tag-borde:var(--color-oscuro)]">
            {etiquetaDe("tipo", oportunidad.tipo)}
          </span>
        </div>

        <p className="mt-4 text-sm text-oscuro/75">{oportunidad.pais}</p>
        <h3 className="mt-1 text-[1.6rem] leading-[1.1]">
          <Link
            to={`/oportunidades/${oportunidad.id}`}
            className="after:absolute after:inset-0 after:content-['']"
          >
            {oportunidad.titulo}
            <span className="sr-only"> (ver requisitos y cómo postular)</span>
          </Link>
        </h3>
        <p className="mt-1 text-sm text-oscuro/75">{oportunidad.org}</p>
        <p className="mt-3 line-clamp-3 text-[0.95rem] text-oscuro/90">
          {oportunidad.resumen}
        </p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Condiciones">
          {oportunidad.condiciones.map((condicion) => (
            <li
              key={condicion}
              className="rounded-md border border-oscuro/55 px-2 py-1 text-xs leading-none font-medium"
            >
              {condicion}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <span
            aria-hidden="true"
            className="inline-flex items-center gap-2 font-bold"
          >
            Ver requisitos
            <Flecha
              diagonal
              className="bg-optimiza text-oscuro group-hover:-translate-y-0.5"
            />
          </span>

          <a
            href={oportunidad.url}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 text-sm font-bold text-oscuro/70 underline underline-offset-4 hover:text-oscuro"
          >
            Fuente oficial
            <span className="sr-only"> (abre en otra pestaña)</span>
          </a>
        </div>
      </div>
    </div>
  )
}
