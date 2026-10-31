import { Flecha } from "@/components/v2/flecha"
import { useCarrusel } from "../hooks/use-carrusel"
import { cn } from "@/lib/utils"

const imagenes = [
  {
    src: "/v2/boletin-notificacion.webp",
    alt: "Notificación del correo semanal de Levely: Radar de Becas, 9 nuevas oportunidades",
  },
  {
    src: "/v2/boletin-celular.webp",
    alt: "Edición del boletín de Levely abierta en el celular, con becas y fellowships",
  },
]

export function Boletin() {
  const { pista, indice, mover, pausa } = useCarrusel(imagenes.length)

  return (
    <section
      aria-labelledby="recibes-titulo"
      className="overflow-hidden py-20 lg:py-28"
    >
      <div className="contenedor grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <h2 id="recibes-titulo" className="text-titulo">
            Cada semana, descubre nuevas <em>posibilidades</em> para estudiar,
            impulsar tus proyectos y conectar con el mundo
          </h2>
          <p className="mt-6 max-w-lg text-xl text-oscuro/85">
            Dedica cinco minutos a explorar lo que podría convertirse en tu
            próximo gran paso.
          </p>
          <a
            href="#suscribete"
            className="group mt-8 inline-flex min-h-11 items-center gap-2 font-bold hover:underline hover:underline-offset-4"
          >
            Recibe la próxima edición
            <Flecha
              diagonal
              className="bg-optimiza text-oscuro group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        <div
          role="region"
          aria-roledescription="carrusel"
          aria-label="Así se ve el boletín de Levely"
          className="mx-auto w-full max-w-[30rem]"
          {...pausa}
        >
          <div
            ref={pista}
            className="flex aspect-[4/5] w-full snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto [&::-webkit-scrollbar]:hidden"
          >
            {imagenes.map((imagen, i) => (
              <div
                key={imagen.src}
                role="group"
                aria-roledescription="diapositiva"
                aria-label={`${i + 1} de ${imagenes.length}`}
                aria-hidden={i !== indice}
                className="relative size-full shrink-0 snap-start"
              >
                <img
                  src={imagen.src}
                  alt={imagen.alt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 size-full object-contain"
                />
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => mover(indice - 1)}
              className="inline-grid size-11 place-items-center rounded-xl border-[1.5px] border-oscuro/55 hover:bg-oscuro hover:text-offwhite"
            >
              <span className="sr-only">Anterior</span>
              <span aria-hidden="true">←</span>
            </button>
            <div className="flex">
              {imagenes.map((imagen, i) => (
                <button
                  key={imagen.src}
                  type="button"
                  onClick={() => mover(i)}
                  aria-current={i === indice || undefined}
                  className="grid size-11 place-items-center"
                >
                  <span className="sr-only">Ir a la imagen {i + 1}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-2 rounded-full transition-all",
                      i === indice ? "w-6 bg-azul" : "w-2 bg-oscuro/40"
                    )}
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => mover(indice + 1)}
              className="inline-grid size-11 place-items-center rounded-xl border-[1.5px] border-oscuro/55 hover:bg-oscuro hover:text-offwhite"
            >
              <span className="sr-only">Siguiente</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
