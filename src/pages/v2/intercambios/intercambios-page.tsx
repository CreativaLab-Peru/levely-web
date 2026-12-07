import { Seo } from "@/components/seo"
import { FormCorreo } from "@/components/v2/form-correo"
import { Migas } from "@/components/v2/migas"
import { oportunidades } from "../data/oportunidades"
import { RejillaOportunidades } from "../home/rejilla-oportunidades"

/** Aún no tenemos intercambios verificados como categoría propia: mostramos
 *  becas que también implican mudarte a estudiar fuera, sin llamarlas
 *  "intercambios" para no prometer algo que no son. */
const relacionadas = oportunidades
  .filter((o) => o.nivel.includes("maestria"))
  .slice(0, 3)

const faq = [
  {
    pregunta: "¿Levely incluye intercambios académicos?",
    respuesta:
      "Los sumamos a medida que verificamos convocatorias vigentes. Suscríbete al boletín y te avisamos apenas publiquemos el primero.",
  },
  {
    pregunta: "¿Qué diferencia hay entre un intercambio y una beca de posgrado?",
    respuesta:
      "Un intercambio suele ser una estancia corta (un semestre o un año) dentro de una carrera que ya estás cursando, mientras que una beca de posgrado financia un programa completo de maestría o doctorado.",
  },
]

export default function IntercambiosPage() {
  return (
    <>
      <Seo
        title="Intercambios académicos"
        description="Intercambios académicos internacionales: qué son, cómo se financian y cómo saber cuándo Levely verifica una convocatoria nueva."
        path="/intercambios"
        breadcrumbs={[{ nombre: "Intercambios", path: "/intercambios" }]}
        faq={faq}
      />

      <section className="contenedor pt-6 pb-16 sm:pt-10">
        <Migas items={[{ nombre: "Intercambios", path: "/intercambios" }]} />
        <h1 className="mt-4 text-titulo">
          Intercambios <em>académicos</em>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-oscuro/85">
          Un intercambio te lleva a estudiar un semestre o un año fuera,
          dentro de la carrera que ya cursas. Todavía no tenemos convocatorias
          de intercambio verificadas como categoría propia: suscríbete y te
          avisamos apenas publiquemos la primera.
        </p>

        <div className="mt-8 max-w-xl">
          <FormCorreo id="intercambios-form" />
        </div>
      </section>

      {relacionadas.length > 0 && (
        <section
          aria-labelledby="mientras-tanto"
          className="contenedor border-t border-linea pb-20 pt-16"
        >
          <h2 id="mientras-tanto" className="text-2xl font-bold">
            Mientras tanto, estas becas también te llevan a estudiar fuera
          </h2>
          <p className="mt-2 max-w-2xl text-oscuro/80">
            No son intercambios, son becas de posgrado completas, pero
            resuelven la misma necesidad: salir a estudiar al extranjero.
          </p>
          <div className="mt-6">
            <RejillaOportunidades oportunidades={relacionadas} />
          </div>
        </section>
      )}
    </>
  )
}
