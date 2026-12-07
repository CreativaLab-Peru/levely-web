import { Link } from "react-router-dom"
import { Seo } from "@/components/seo"
import { Flecha } from "@/components/v2/flecha"
import { FormCorreo } from "@/components/v2/form-correo"
import { Migas } from "@/components/v2/migas"
import { oportunidades } from "../data/oportunidades"
import { RejillaOportunidades } from "../home/rejilla-oportunidades"

const becas = oportunidades.filter(
  (o) =>
    o.tipo === "beca" &&
    (o.nivel.includes("maestria") || o.nivel.includes("doctorado"))
)

const faq = [
  {
    pregunta: "¿Qué cuenta como beca de posgrado?",
    respuesta:
      "Aquí agrupamos becas para maestría y doctorado, full funded y parciales, de gobiernos, universidades y organismos internacionales.",
  },
  {
    pregunta: "¿Piden inglés todas estas becas?",
    respuesta:
      "No todas: algunas piden IELTS/TOEFL, otras piden otro idioma y otras no piden ninguno adicional. Cada ficha dice el requisito exacto y puedes filtrar por idioma en el explorador.",
  },
  {
    pregunta: "¿Puedo postular desde cualquier país de Latinoamérica?",
    respuesta:
      "Depende de la beca: cada ficha dice desde qué países se puede postular. Puedes filtrar por Perú, Latinoamérica o todo el mundo.",
  },
]

export default function BecasPosgradoPage() {
  return (
    <>
      <Seo
        title="Becas de posgrado: maestría y doctorado en el extranjero"
        description="Becas de posgrado para maestría y doctorado en el extranjero, full funded y parciales, verificadas y explicadas en español."
        path="/becas/posgrado"
        breadcrumbs={[
          { nombre: "Becas", path: "/becas" },
          { nombre: "Posgrado", path: "/becas/posgrado" },
        ]}
        faq={faq}
      />

      <section className="contenedor pt-6 pb-6 sm:pt-10">
        <Migas
          items={[
            { nombre: "Becas", path: "/becas" },
            { nombre: "Posgrado", path: "/becas/posgrado" },
          ]}
        />
        <h1 className="mt-4 text-titulo">
          Becas de <em>posgrado</em>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-oscuro/85">
          Maestría y doctorado en el extranjero: full funded y parciales,
          verificadas contra la fuente oficial.
        </p>
      </section>

      <section aria-label="Becas de posgrado" className="contenedor pb-20">
        <p className="font-bold">
          {becas.length} {becas.length === 1 ? "beca" : "becas"}
        </p>
        <div className="mt-4">
          <RejillaOportunidades oportunidades={becas} />
        </div>

        <Link
          to="/oportunidades?tipo=beca&cobertura=todas"
          className="group/more mt-8 inline-flex min-h-11 items-center gap-2 font-bold underline-offset-4 hover:underline"
        >
          Filtrar en el explorador completo
          <Flecha className="bg-optimiza text-oscuro group-hover/more:translate-x-0.5" />
        </Link>
      </section>

      <section
        aria-labelledby="dir-cierre"
        className="bg-oscuro py-16 text-offwhite"
      >
        <div className="contenedor max-w-2xl">
          <h2 id="dir-cierre" className="text-3xl sm:text-4xl">
            No te pierdas la próxima <em>convocatoria</em>
          </h2>
          <p className="mt-3 text-offwhite/80">
            Te enviamos las nuevas becas cada domingo.
          </p>
          <div className="mt-6">
            <FormCorreo id="becas-posgrado-form" tono="oscuro" />
          </div>
        </div>
      </section>
    </>
  )
}
