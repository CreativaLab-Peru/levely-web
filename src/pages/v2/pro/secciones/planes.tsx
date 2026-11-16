import { cn } from "@/lib/utils"
import { planes } from "../data"

export function Planes() {
  return (
    <section aria-labelledby="r-planes" className="py-16 lg:py-24">
      <div className="contenedor">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr] lg:items-end">
          <h2 id="r-planes" className="text-titulo">
            Elige cuánto quieres <em>cubrir</em>
          </h2>
          <p className="max-w-lg text-lg text-oscuro/85">
            Los tres usan el mismo sistema. Cambian el alcance, qué tan fino
            filtra y el soporte que recibes.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {planes.map((plan, i) => (
            <li
              key={plan.nombre}
              className={cn(
                "aparece flex flex-col rounded-2xl p-7",
                plan.destacado
                  ? "relative bg-oscuro text-offwhite shadow-[6px_6px_0_0_var(--color-azul)]"
                  : "bg-white ring-1 ring-linea"
              )}
              style={{ ["--i" as string]: i }}
            >
              <span
                className="tag self-start text-oscuro"
                style={{ ["--tag-bg" as string]: plan.color }}
              >
                {plan.etiqueta}
              </span>
              <h3 className="mt-4 font-titular text-4xl font-bold tracking-tight">
                {plan.nombre}
              </h3>
              <p
                className={cn(
                  "mt-1 font-bold",
                  plan.destacado ? "text-optimiza" : "text-azul-texto"
                )}
              >
                {plan.para}
              </p>
              <ul className="mt-6 grid gap-2.5">
                {plan.incluye.map((linea) => (
                  <li key={linea} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "font-bold",
                        plan.destacado ? "text-optimiza" : "text-azul-texto"
                      )}
                    >
                      ✓
                    </span>
                    <span
                      className={
                        plan.destacado ? "text-offwhite/90" : "text-oscuro/85"
                      }
                    >
                      {linea}
                    </span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          <p className="rounded-2xl bg-white p-5 text-oscuro/85 ring-1 ring-linea">
            <b className="text-oscuro">
              Mantenimiento opcional, primer mes gratis.
            </b>{" "}
            Seguimos vigilando las fuentes, corregimos si alguna cambia y te
            damos soporte cuando lo necesites.
          </p>
          <p className="rounded-2xl bg-white p-5 text-oscuro/85 ring-1 ring-linea">
            <b className="text-oscuro">¿Tu caso no encaja en un plan?</b>{" "}
            Armamos el alcance a tu medida: otro idioma, otra región, más
            fuentes o una integración nueva.
          </p>
        </div>
      </div>
    </section>
  )
}
