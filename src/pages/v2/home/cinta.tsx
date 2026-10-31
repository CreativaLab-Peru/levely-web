/* Cinta decorativa entre el mapa y Levely Pro. */

const frases = [
  { texto: "Becas full funded", color: "var(--color-azul)", tipo: "titular" },
  { texto: "Fellowships", color: "var(--color-conecta)", tipo: "display" },
  { texto: "Voluntariados", color: "var(--color-optimiza)", tipo: "titular" },
  { texto: "Concursos", color: "var(--color-crece)", tipo: "display" },
  {
    texto: "Desde Perú para el mundo",
    color: "var(--color-azul)",
    tipo: "titular",
  },
  {
    texto: "Explicadas en español",
    color: "var(--color-optimiza)",
    tipo: "display",
  },
] as const

// La lista se repite para que el bucle del marquee no deje huecos.
const VUELTAS = 4

export function Cinta() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-linea bg-offwhite py-6 sm:py-8"
    >
      <ul className="cinta flex w-max items-center">
        {Array.from({ length: VUELTAS }).flatMap((_, vuelta) =>
          frases.map((frase) => (
            <li
              key={`${vuelta}-${frase.texto}`}
              className="flex shrink-0 items-center gap-6 px-6"
            >
              <span
                className="tag tag-md !px-3 !py-2"
                style={{ ["--tag-bg" as string]: frase.color }}
              />
              <span
                className={
                  frase.tipo === "titular"
                    ? "font-titular text-4xl font-bold tracking-[-0.035em] whitespace-nowrap sm:text-6xl"
                    : "font-display text-4xl whitespace-nowrap italic sm:text-6xl"
                }
              >
                {frase.texto}
              </span>
            </li>
          ))
        )}
      </ul>
    </div>
  )
}
