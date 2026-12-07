import { Link } from "react-router-dom"
import { Seo } from "@/components/seo"
import { Flecha } from "@/components/v2/flecha"
import { FormCorreo } from "@/components/v2/form-correo"
import { Migas } from "@/components/v2/migas"
import { oportunidades } from "../data/oportunidades"
import { RejillaOportunidades } from "../home/rejilla-oportunidades"

const becas = oportunidades.filter((o) => o.tipo === "beca")

const faq = [
  {
    pregunta: "¿Es gratis postular a estas becas?",
    respuesta:
      "Suscribirte al boletín de Levely es gratis. Cada beca tiene sus propios requisitos y, si los hay, costos de postulación, que detallamos en su ficha.",
  },
  {
    pregunta: "¿Qué diferencia hay entre una beca full funded y una parcial?",
    respuesta:
      "Full funded cubre matrícula, costo de vida y pasaje. Si una beca cubre menos, la marcamos como parcial y te decimos exactamente qué cubre.",
  },
  {
    pregunta: "¿Cómo verifican que una beca sigue vigente?",
    respuesta:
      "Confirmamos cada ficha contra la fuente oficial y mostramos el enlace y la fecha de verificación. Más en Cómo verificamos.",
  },
]

export default function BecasPage() {
  return (
    <>
      <Seo
        title="Becas internacionales, full funded y parciales"
        description="Becas full funded y parciales para estudiar en el extranjero, verificadas y explicadas en español. Filtra por nivel, país o idioma."
        path="/becas"
        breadcrumbs={[{ nombre: "Becas", path: "/becas" }]}
        faq={faq}
      />

      <section className="contenedor pt-6 pb-6 sm:pt-10">
        <Migas items={[{ nombre: "Becas", path: "/becas" }]} />
        <h1 className="mt-4 text-titulo">
          Becas <em>internacionales</em>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-oscuro/85">
          Full funded y parciales, verificadas contra la fuente oficial: qué
          cubren, quién puede postular y cuándo cierran. Sumamos nuevas cada
          domingo.
        </p>

        <nav
          aria-label="Explorar becas por nivel"
          className="mt-6 flex flex-wrap gap-2"
        >
          <Link
            to="/becas/pregrado"
            className="rounded-full border border-oscuro/30 px-4 py-2 text-sm font-bold hover:border-oscuro"
          >
            Becas de pregrado
          </Link>
          <Link
            to="/becas/posgrado"
            className="rounded-full border border-oscuro/30 px-4 py-2 text-sm font-bold hover:border-oscuro"
          >
            Becas de posgrado
          </Link>
          <Link
            to="/maestrias-en-el-extranjero"
            className="rounded-full border border-oscuro/30 px-4 py-2 text-sm font-bold hover:border-oscuro"
          >
            Maestrías en el extranjero
          </Link>
        </nav>
      </section>

      <section
        aria-label="Becas disponibles"
        className="contenedor scroll-mt-16 pb-20"
      >
        <p className="font-bold">
          {becas.length} {becas.length === 1 ? "beca" : "becas"}
        </p>
        <div className="mt-4">
          <RejillaOportunidades oportunidades={becas} />
        </div>

        <Link
          to="/oportunidades?tipo=beca"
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
            ¿No quieres revisar esto <em>cada semana</em>?
          </h2>
          <p className="mt-3 text-offwhite/80">
            Te enviamos las nuevas becas cada domingo.
          </p>
          <div className="mt-6">
            <FormCorreo id="becas-form" tono="oscuro" />
          </div>
        </div>
      </section>
    </>
  )
}
