import { Link } from "react-router-dom"
import type { Miga } from "@/components/seo"

/** Migas de pan visibles, a juego con el BreadcrumbList que arma <Seo>. */
export function Migas({ items }: { items: Miga[] }) {
  const todas = [{ nombre: "Inicio", path: "/" }, ...items]

  return (
    <nav aria-label="Migas de pan" className="text-sm text-oscuro/60">
      <ol className="flex flex-wrap items-center gap-1.5">
        {todas.map((miga, indice) => (
          <li key={miga.path} className="flex items-center gap-1.5">
            {indice > 0 && <span aria-hidden="true">/</span>}
            {indice === todas.length - 1 ? (
              <span aria-current="page" className="font-bold text-oscuro/80">
                {miga.nombre}
              </span>
            ) : (
              <Link to={miga.path} className="hover:underline">
                {miga.nombre}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
