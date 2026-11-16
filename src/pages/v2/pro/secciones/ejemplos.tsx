import { ejemplos } from "../data"

export function Ejemplos() {
  return (
    <section
      id="ejemplo"
      aria-labelledby="r-ejemplo"
      className="scroll-mt-20 border-t border-linea bg-[#eceee6] py-16 lg:py-24"
    >
      <div className="contenedor">
        <span className="tag tag-md text-oscuro [--tag-bg:var(--color-optimiza)]">
          Casos reales, datos de ejemplo
        </span>
        <h2 id="r-ejemplo" className="mt-5 max-w-3xl text-titulo">
          Así le llega el radar a <em>cada equipo</em>
        </h2>

        {ejemplos.map((ejemplo, i) => (
          <div
            key={ejemplo.titulo}
            className={i === 0 ? "mt-12" : "mt-14 border-t border-linea pt-12"}
          >
            <h3 className="font-titular text-2xl font-bold tracking-tight">
              {ejemplo.titulo}
            </h3>
            <p className="mt-2 max-w-2xl text-oscuro/85">{ejemplo.texto}</p>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              <figure className="flex flex-col rounded-2xl bg-white p-6 ring-1 ring-linea">
                <figcaption className="flex items-center gap-3">
                  <span className="grid size-8 place-items-center rounded-full bg-oscuro font-bold text-optimiza">
                    1
                  </span>
                  <span className="font-bold">Te llega un aviso</span>
                </figcaption>
                <p className="mt-1 text-sm text-oscuro/75">{ejemplo.canal}</p>
                <div className="mt-5 flex-1 rounded-xl bg-offwhite p-4">
                  <p className="font-titular text-lg font-bold tracking-tight">
                    {ejemplo.aviso}
                  </p>
                  <ul className="mt-3 grid gap-2">
                    {ejemplo.filas.map((fila) => (
                      <li
                        key={fila.nombre}
                        className="flex items-center justify-between gap-3 rounded-lg bg-white px-3 py-2.5"
                      >
                        <span className="text-sm font-bold">{fila.nombre}</span>
                        <span className="shrink-0 text-xs text-oscuro/75">
                          {fila.cierre}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </figure>

              <figure className="flex flex-col rounded-2xl bg-white p-6 ring-1 ring-linea">
                <figcaption className="flex items-center gap-3">
                  <span className="grid size-8 place-items-center rounded-full bg-oscuro font-bold text-optimiza">
                    2
                  </span>
                  <span className="font-bold">Todo queda guardado</span>
                </figcaption>
                <p className="mt-1 text-sm text-oscuro/75">{ejemplo.destino}</p>
                <div className="mt-5 flex-1 overflow-hidden rounded-xl ring-1 ring-linea">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="bg-offwhite text-xs text-oscuro/75">
                        <th scope="col" className="px-3 py-2 font-bold">
                          Convocatoria
                        </th>
                        <th scope="col" className="px-3 py-2 font-bold">
                          {ejemplo.columna}
                        </th>
                        <th scope="col" className="px-3 py-2 font-bold">
                          Postular
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {ejemplo.filas.map((fila) => (
                        <tr key={fila.nombre} className="border-t border-linea">
                          <td className="px-3 py-2.5">{fila.nombre}</td>
                          <td className="px-3 py-2.5">{fila.dato}</td>
                          <td className="px-3 py-2.5">
                            <span className="enlace whitespace-nowrap">
                              Sitio oficial
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </figure>
            </div>
          </div>
        ))}

        <p className="mt-5 text-sm text-oscuro/70">
          Ejemplos con datos ficticios para mostrar el formato.
        </p>
      </div>
    </section>
  )
}
