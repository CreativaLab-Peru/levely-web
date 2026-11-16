import { cn } from "@/lib/utils"
import { usos } from "../data"

export function Usos() {
  return (
    <section aria-labelledby="r-usos" className="bg-white py-16 lg:py-24">
      <div className="contenedor">
        <h2 id="r-usos" className="max-w-3xl text-titulo">
          Un radar para el tema que{" "}
          <span className="marcador marcador-azul">necesites</span>
        </h2>
        <p className="mt-5 max-w-2xl text-lg text-oscuro/85">
          Nació para rastrear becas y fondos. Hoy se adapta a cualquier tema
          donde la información esté repartida en muchos sitios.
        </p>

        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {usos.map((uso, i) => (
            <li
              key={uso.titulo}
              className="aparece levanta flex flex-col rounded-2xl bg-offwhite p-6 ring-1 ring-linea"
              style={{ ["--i" as string]: i % 3 }}
            >
              <span
                className={cn(
                  "tag self-start text-oscuro",
                  uso.borde &&
                    "tag-borde [--tag-bg:var(--color-offwhite)] [--tag-borde:var(--color-oscuro)]"
                )}
                style={
                  uso.color ? { ["--tag-bg" as string]: uso.color } : undefined
                }
              >
                {uso.publico}
              </span>
              <h3 className="mt-4 text-2xl">{uso.titulo}</h3>
              <p className="mt-2 text-oscuro/80">{uso.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
