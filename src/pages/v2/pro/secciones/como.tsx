import { pasosRadar } from "../data"

export function ComoFuncionaPro() {
  return (
    <section
      aria-labelledby="r-como"
      className="border-t border-linea py-16 lg:py-24"
    >
      <div className="contenedor">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr] lg:items-end">
          <h2 id="r-como" className="text-titulo">
            Funciona solo, <em>todo el tiempo</em>
          </h2>
          <p className="max-w-lg text-lg text-oscuro/85">
            Primero definimos contigo qué vigilar y con qué criterios. Desde
            ahí, el radar trabaja sin que nadie lo revise a mano.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pasosRadar.map((paso, i) => (
            <li
              key={paso.titulo}
              className="aparece relative border-t-2 border-oscuro pt-5"
              style={{ ["--i" as string]: i }}
            >
              <span
                aria-hidden="true"
                className="font-display text-6xl leading-none text-azul-texto"
              >
                {i + 1}
              </span>
              <h3 className="mt-3 text-2xl">
                <span className="sr-only">Paso {i + 1}: </span>
                {paso.titulo}
              </h3>
              <p className="mt-2 text-oscuro/80">{paso.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
