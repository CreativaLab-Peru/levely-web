import { Link } from "react-router-dom"
import { Flecha } from "@/components/v2/flecha"

const pasos = [
  {
    titulo: "Identificamos",
    texto:
      "Consultamos los sitios oficiales de gobiernos, embajadas, universidades y fundaciones, también en inglés.",
  },
  {
    titulo: "Filtramos",
    texto:
      "Nos quedamos con lo que un peruano o latinoamericano sí puede postular.",
  },
  {
    titulo: "Te lo explicamos",
    texto: "En español claro: qué cubre, quién puede postular y cuándo cierra.",
  },
]

export function ComoFunciona() {
  return (
    <section
      id="como"
      aria-labelledby="como-titulo"
      className="scroll-mt-16 py-20 lg:py-28"
    >
      <div className="contenedor">
        <h2 id="como-titulo" className="text-titulo">
          Del sitio oficial a tu <em>bandeja de entrada</em>
        </h2>

        <ol className="relative mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          <span
            aria-hidden="true"
            className="linea-pasos absolute inset-x-0 top-0 hidden h-[2px] bg-oscuro md:block"
          />
          {pasos.map((paso, i) => (
            <li
              key={paso.titulo}
              className="aparece border-t-2 border-oscuro pt-6 md:border-t-0"
              style={{ ["--i" as string]: i }}
            >
              <span
                aria-hidden="true"
                className="block font-display text-7xl leading-none text-azul-texto"
              >
                {i + 1}
              </span>
              <h3 className="mt-4 text-3xl">
                <span className="sr-only">Paso {i + 1}: </span>
                {paso.titulo}
              </h3>
              <p className="mt-2 max-w-xs text-oscuro/85">{paso.texto}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
          <p className="text-oscuro/85">
            Revisamos fechas y requisitos en la fuente oficial antes de enviar.
          </p>
          <Link
            to="/como-verificamos"
            className="group/more inline-flex min-h-11 items-center gap-2 font-bold underline-offset-4 hover:underline"
          >
            Cómo verificamos
            <Flecha className="bg-azul text-oscuro group-hover/more:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
