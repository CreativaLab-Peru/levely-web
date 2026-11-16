import { beneficiosPersonas, pasosPersonas } from "../data"

const perfil = ["23 años", "Ingeniería", "Inglés B2", "Maestría", "Europa"]

const radarSemana = [
  { nombre: "Beca de maestría en Alemania", cobertura: "Full funded" },
  { nombre: "Programa de posgrado en España", cobertura: "Parcial" },
  { nombre: "Fellowship de investigación", cobertura: "Full funded" },
]

export function Personas() {
  return (
    <section
      id="personas"
      aria-labelledby="r-personas"
      className="scroll-mt-20 bg-conecta/15 py-16 lg:py-24"
    >
      <div className="contenedor">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <span className="tag tag-md text-oscuro [--tag-bg:var(--color-conecta)]">
              Para personas
            </span>
            <h2 id="r-personas" className="mt-5 text-titulo">
              ¿Buscas una beca? Tu radar <em>personal</em> busca contigo
            </h2>
            <p className="mt-5 max-w-xl text-lg text-oscuro/85">
              La misma tecnología, pensada para ti. Deja de revisar decenas de
              páginas: cada semana recibes solo las becas a las que sí puedes
              postular, y te acompañamos a prepararlas.
            </p>
          </div>

          <div aria-hidden="true" className="relative mx-auto w-full max-w-md">
            <div className="flotar-lento rounded-2xl bg-white p-5 shadow-[6px_6px_0_0_var(--color-oscuro)] ring-1 ring-oscuro">
              <p className="text-xs font-bold tracking-wider text-oscuro/70 uppercase">
                Tu perfil
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {perfil.map((dato) => (
                  <span
                    key={dato}
                    className="rounded-md border border-oscuro/55 px-2 py-1 text-xs font-bold"
                  >
                    {dato}
                  </span>
                ))}
              </div>

              <div className="my-4 flex items-center gap-2 text-sm font-bold text-azul-texto">
                <span className="h-px flex-1 bg-linea" /> Tu radar de esta
                semana <span className="h-px flex-1 bg-linea" />
              </div>

              <ul className="grid gap-2">
                {radarSemana.map((fila) => (
                  <li
                    key={fila.nombre}
                    className="flex items-center justify-between gap-3 rounded-xl bg-offwhite px-3 py-2.5"
                  >
                    <span className="text-sm font-bold">{fila.nombre}</span>
                    <span
                      className={
                        fila.cobertura === "Full funded"
                          ? "shrink-0 rounded bg-azul px-1.5 py-0.5 text-[0.7rem] font-bold"
                          : "shrink-0 rounded bg-white px-1.5 py-0.5 text-[0.7rem] font-bold ring-1 ring-linea"
                      }
                    >
                      {fila.cobertura}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-oscuro/70">Ejemplo ilustrativo</p>
            </div>
          </div>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {beneficiosPersonas.map((beneficio, i) => (
            <li
              key={beneficio.titulo}
              className="aparece rounded-2xl bg-white p-6 ring-1 ring-linea"
              style={{ ["--i" as string]: i }}
            >
              <span
                className="tag text-oscuro"
                style={{ ["--tag-bg" as string]: beneficio.color }}
              >
                {beneficio.etiqueta}
              </span>
              <h3 className="mt-4 text-3xl">{beneficio.titulo}</h3>
              <p className="mt-2 text-oscuro/85">{beneficio.texto}</p>
            </li>
          ))}
        </ul>

        <ol className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pasosPersonas.map((paso, i) => (
            <li
              key={paso.titulo}
              className="aparece border-t-2 border-oscuro pt-4"
              style={{ ["--i" as string]: i }}
            >
              <span
                aria-hidden="true"
                className="font-display text-5xl text-azul-texto"
              >
                {i + 1}
              </span>
              <h3 className="mt-2 text-2xl">
                <span className="sr-only">Paso {i + 1}: </span>
                {paso.titulo}
              </h3>
              <p className="mt-1 text-oscuro/80">{paso.texto}</p>
            </li>
          ))}
        </ol>

        <p className="mt-10">
          <a
            href="#formulario-pro"
            className="font-bold underline underline-offset-4"
          >
            Quiero mi radar personal <span aria-hidden="true">→</span>
          </a>
          <span className="ml-2 text-oscuro/75">
            Elige “Para mí” en el formulario.
          </span>
        </p>
      </div>
    </section>
  )
}
