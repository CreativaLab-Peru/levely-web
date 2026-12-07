import { Link } from "react-router-dom"
import { Seo } from "@/components/seo"
import { Flecha } from "@/components/v2/flecha"
import { FormCorreo } from "@/components/v2/form-correo"
import { Migas } from "@/components/v2/migas"
import { oportunidades } from "../data/oportunidades"
import { RejillaOportunidades } from "../home/rejilla-oportunidades"

const becas = oportunidades.filter(
  (o) => o.tipo === "beca" && o.nivel.includes("pregrado")
)

const faq = [
  {
    pregunta: "¿Hay becas de pregrado para estudiar fuera del Perú?",
    respuesta:
      "Sí, aunque hoy son menos que las de posgrado: la mayoría de becas full funded del mundo priorizan maestría y doctorado. Verifica en cada ficha el nivel exacto que cubre.",
  },
  {
    pregunta: "¿Beca 18 es una beca para estudiar en el extranjero?",
    respuesta:
      "No: Beca 18 es del Estado peruano para estudiar una carrera en universidades e institutos dentro del Perú. La incluimos aquí porque es la beca de pregrado más conocida entre estudiantes peruanos.",
  },
  {
    pregunta: "¿Con qué frecuencia suman becas de pregrado nuevas?",
    respuesta:
      "Cada domingo revisamos fuentes oficiales y sumamos lo que verificamos. Suscríbete para no perderte las nuevas.",
  },
]

export default function BecasPregradoPage() {
  return (
    <>
      <Seo
        title="Becas de pregrado"
        description="Becas de pregrado, nacionales e internacionales, verificadas y explicadas en español: qué cubren, quién puede postular y cuándo cierran."
        path="/becas/pregrado"
        breadcrumbs={[
          { nombre: "Becas", path: "/becas" },
          { nombre: "Pregrado", path: "/becas/pregrado" },
        ]}
        faq={faq}
      />

      <section className="contenedor pt-6 pb-6 sm:pt-10">
        <Migas
          items={[
            { nombre: "Becas", path: "/becas" },
            { nombre: "Pregrado", path: "/becas/pregrado" },
          ]}
        />
        <h1 className="mt-4 text-titulo">
          Becas de <em>pregrado</em>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-oscuro/85">
          Para quienes van a empezar o están cursando una carrera. Full
          funded y parciales, verificadas contra la fuente oficial.
        </p>
      </section>

      <section aria-label="Becas de pregrado" className="contenedor pb-20">
        <p className="font-bold">
          {becas.length} {becas.length === 1 ? "beca" : "becas"}
        </p>

        {becas.length > 0 ? (
          <div className="mt-4">
            <RejillaOportunidades oportunidades={becas} />
          </div>
        ) : (
          <div className="mt-6 max-w-xl">
            <p className="font-display text-2xl">
              Por ahora no tenemos ninguna verificada
            </p>
            <p className="mt-2 text-oscuro/80">
              Suscríbete y te avisamos apenas sumemos una.
            </p>
          </div>
        )}

        <Link
          to="/oportunidades?tipo=beca&nivel=pregrado"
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
            <FormCorreo id="becas-pregrado-form" tono="oscuro" />
          </div>
        </div>
      </section>
    </>
  )
}
