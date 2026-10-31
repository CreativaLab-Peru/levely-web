import { aliados } from "../data/aliados"

export function Aliados() {
  return (
    <section
      aria-labelledby="aliados-titulo"
      className="overflow-hidden bg-oscuro py-12 text-offwhite lg:py-16"
    >
      <h2
        id="aliados-titulo"
        className="contenedor text-center font-titular text-2xl font-bold tracking-tight text-offwhite/85 sm:text-3xl"
      >
        Instituciones que ya confían en Levely
      </h2>

      <div className="marquee-pausa mt-10 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <ul className="marquee-logos flex w-max items-center">
          {/* La lista va dos veces: la segunda copia es la que hace el bucle. */}
          {[0, 1].map((vuelta) =>
            aliados.map((aliado) => (
              <li
                key={`${vuelta}-${aliado.nombre}`}
                aria-hidden={vuelta === 1 || undefined}
                className="flex shrink-0 items-center px-8 sm:px-12"
              >
                <img
                  src={aliado.logo}
                  alt={vuelta === 0 ? aliado.nombre : ""}
                  width={220}
                  height={72}
                  loading="lazy"
                  decoding="async"
                  className="h-9 w-auto max-w-none object-contain sm:h-11"
                />
              </li>
            ))
          )}
        </ul>
      </div>
    </section>
  )
}
