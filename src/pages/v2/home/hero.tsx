import { FormCorreo } from "@/components/v2/form-correo"

const chips = ["Fellowships", "Voluntariados", "Concursos"]

export function Hero() {
  return (
    <section aria-labelledby="hero-titulo" className="relative overflow-hidden">
      <div className="contenedor grid grid-cols-1 items-center gap-10 pt-8 pb-16 sm:pt-14 lg:grid-cols-[1.25fr_1fr] lg:gap-8 lg:pt-16 lg:pb-24">
        <div>
          <h1 id="hero-titulo" className="text-hero">
            <span className="linea">
              <span>
                El <em>talento</em> lo tienes
              </span>
            </span>
            <span className="linea">
              <span>Encuentra la oportunidad</span>
            </span>
            <span className="linea">
              <span className="subrayado">
                de llevarlo <em>más lejos</em>
                <svg
                  viewBox="0 0 300 20"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 13 C 60 5, 120 4, 180 9 S 270 15, 297 7"
                    pathLength="1"
                    fill="none"
                    stroke="var(--color-optimiza)"
                    strokeWidth="11"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </span>
          </h1>

          <p className="mt-6 max-w-[38rem] text-[1.075rem] leading-relaxed text-oscuro/85 sm:text-lg">
            Nuestro agente de IA busca, filtra y selecciona becas, fellowships y
            oportunidades internacionales, y te las explica en español. Cada
            semana en tu correo, con lo esencial para decidir: qué cubren, quién
            puede postular y cuándo cierran.
          </p>

          <div id="suscribete" className="mt-8 max-w-[36rem] scroll-mt-24">
            <FormCorreo id="hero-form" />
            <ul
              className="mt-1 flex flex-wrap gap-x-2 gap-y-1.5"
              aria-label="Qué encontrarás"
            >
              <li>
                <span className="tag text-oscuro [--tag-bg:var(--color-azul)]">
                  Full funded
                </span>
              </li>
              {chips.map((chip) => (
                <li key={chip}>
                  <span className="tag tag-borde text-oscuro [--tag-bg:var(--color-offwhite)] [--tag-borde:var(--color-oscuro)]">
                    {chip}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[36rem]">
          <div className="flotar-lento mix-blend-multiply">
            <img
              src="/v2/hero-boletin.webp"
              alt="Celular con el boletín de Levely rodeado de un mapamundi, un pasaporte, un avión y etiquetas: Full funded, IELTS/TOEFL, Cierra en 5 días y LatAm"
              width={1499}
              height={1500}
              decoding="async"
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
