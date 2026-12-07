import { Link } from "react-router-dom"
import { Seo } from "@/components/seo"
import { Flecha } from "@/components/v2/flecha"
import { FormCorreo } from "@/components/v2/form-correo"
import { Migas } from "@/components/v2/migas"
import { oportunidades } from "../data/oportunidades"
import { RejillaOportunidades } from "../home/rejilla-oportunidades"

const maestrias = oportunidades.filter((o) => o.nivel.includes("maestria"))

const faq = [
  {
    pregunta: "¿Qué es una maestría full funded?",
    respuesta:
      "Una maestría cuya beca cubre matrícula, costo de vida y pasaje. Si cubre menos, la marcamos como parcial y te decimos exactamente qué cubre.",
  },
  {
    pregunta: "¿Necesito tener la maestría elegida antes de postular?",
    respuesta:
      "Depende del programa: algunas becas exigen una carta de admisión previa y otras te admiten junto con la beca. Revisa el proceso en la fuente oficial de cada convocatoria.",
  },
  {
    pregunta: "¿Qué países aparecen más seguido?",
    respuesta:
      "Reino Unido, Alemania, Estados Unidos, Japón, China y programas conjuntos en Europa, entre otros. Filtra por país en el explorador completo.",
  },
]

export default function MaestriasPage() {
  return (
    <>
      <Seo
        title="Maestrías en el extranjero: becas full funded y parciales"
        description="Maestrías en el extranjero con beca full funded o parcial, verificadas y explicadas en español: qué cubren, requisitos y cuándo cierran."
        path="/maestrias-en-el-extranjero"
        breadcrumbs={[
          { nombre: "Maestrías en el extranjero", path: "/maestrias-en-el-extranjero" },
        ]}
        faq={faq}
      />

      <section className="contenedor pt-6 pb-6 sm:pt-10">
        <Migas
          items={[
            {
              nombre: "Maestrías en el extranjero",
              path: "/maestrias-en-el-extranjero",
            },
          ]}
        />
        <h1 className="mt-4 text-titulo">
          Maestrías en el <em>extranjero</em>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-oscuro/85">
          Becas que financian una maestría fuera del país, full funded y
          parciales, verificadas contra la fuente oficial.
        </p>
      </section>

      <section aria-label="Maestrías en el extranjero" className="contenedor pb-20">
        <p className="font-bold">
          {maestrias.length} {maestrias.length === 1 ? "maestría" : "maestrías"}
        </p>
        <div className="mt-4">
          <RejillaOportunidades oportunidades={maestrias} />
        </div>

        <Link
          to="/oportunidades?nivel=maestria&cobertura=todas"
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
            Te enviamos las nuevas maestrías financiadas cada domingo.
          </p>
          <div className="mt-6">
            <FormCorreo id="maestrias-form" tono="oscuro" />
          </div>
        </div>
      </section>
    </>
  )
}
