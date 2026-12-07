import { Helmet } from "react-helmet-async"
import { preguntas } from "../data/faq"

const schemaFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: preguntas.map(({ pregunta, respuesta }) => ({
    "@type": "Question",
    name: pregunta,
    acceptedAnswer: {
      "@type": "Answer",
      text: respuesta,
    },
  })),
}

export function Faq() {
  return (
    <section aria-labelledby="faq-titulo" className="py-20 lg:py-28">
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(schemaFaq)}
        </script>
      </Helmet>

      <div className="contenedor grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.6fr]">
        <h2 id="faq-titulo" className="text-titulo">
          Preguntas frecuentes
        </h2>

        <div className="divide-y divide-linea border-y border-linea">
          {preguntas.map(({ pregunta, respuesta }) => (
            <details key={pregunta} className="group">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-bold [&::-webkit-details-marker]:hidden">
                {pregunta}
                <span
                  aria-hidden="true"
                  className="inline-grid size-8 shrink-0 place-items-center rounded-lg bg-optimiza text-xl leading-none transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="pr-12 pb-5 text-oscuro/85">{respuesta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
