import { useState } from "react"
import {
  categoriasConProyectos,
  proyectos,
  type Proyecto,
} from "@/pages/creativalab/data/portafolio"
import { Antetitulo } from "@/pages/creativalab/componentes/antetitulo"
import { IconoDiagonal } from "@/pages/creativalab/componentes/iconos"
import { Medio } from "@/pages/creativalab/componentes/medio"
import { numero } from "../numeracion"

const TODOS = "Todos"

/** La ficha de detalle recién llega en la fase 4: mientras un proyecto no
 *  declare `enlace`, la tarjeta se arma sin <a> en vez de apuntar a una ruta
 *  que todavía no existe. */
function Tarjeta({ proyecto }: { proyecto: Proyecto }) {
  const contenido = (
    <>
      <Medio
        src={proyecto.portada}
        alt={`${proyecto.nombre} — ${proyecto.resumen}`}
        ratio="4/3"
        color
      />
      {proyecto.enlace && (
        <span className="work__go" aria-hidden="true">
          <IconoDiagonal />
        </span>
      )}
      <span className="work__meta">
        <span className="work__name">{proyecto.nombre}</span>
        <span className="work__info">
          {proyecto.cliente} · {proyecto.categoria}
        </span>
      </span>
    </>
  )

  if (!proyecto.enlace) return <div className="work__link">{contenido}</div>

  return (
    <a className="work__link" href={proyecto.enlace}>
      {contenido}
    </a>
  )
}

/** Trabajo seleccionado.
 *
 * Con la lista vacía no se renderiza nada — ni el título ni los filtros — y el
 * ítem del menú también desaparece. Los filtros aparecen solos cuando hay más
 * de una categoría con proyectos. */
export function Portafolio() {
  const categorias = categoriasConProyectos()
  const [filtro, setFiltro] = useState(TODOS)

  if (proyectos.length === 0) return null

  const visibles =
    filtro === TODOS
      ? proyectos
      : proyectos.filter((proyecto) => proyecto.categoria === filtro)

  return (
    <section
      className="section portfolio"
      id="portafolio"
      aria-labelledby="cl-portafolio"
    >
      <div className="wrap">
        <header className="section-head section-head--row">
          <div>
            <Antetitulo num={numero("portafolio")}>
              Trabajo seleccionado
            </Antetitulo>
            <h2 className="h2" id="cl-portafolio">
              Ideas que ya tomaron forma.
            </h2>
          </div>

          {categorias.length > 1 && (
            <div
              className="filters"
              role="group"
              aria-label="Filtrar por categoría"
            >
              {[TODOS, ...categorias].map((categoria) => (
                <button
                  className="chip"
                  type="button"
                  key={categoria}
                  aria-pressed={filtro === categoria}
                  onClick={() => setFiltro(categoria)}
                >
                  {categoria}
                </button>
              ))}
            </div>
          )}
        </header>

        <div className="works">
          {visibles.map((proyecto) => (
            <article
              className={`work work--${proyecto.tamano}`}
              key={proyecto.slug}
            >
              <Tarjeta proyecto={proyecto} />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
