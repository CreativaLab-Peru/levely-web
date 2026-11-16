import { Seo } from "@/components/seo"
import { FormCorreo } from "@/components/v2/form-correo"

const pasos = [
  {
    titulo: "Buscamos",
    texto:
      "Nuestro agente de IA identifica convocatorias publicadas en sitios oficiales de embajadas, gobiernos, universidades y fundaciones.",
  },
  {
    titulo: "Seleccionamos",
    texto:
      "Filtramos oportunidades abiertas a peruanos y latinoamericanos, considerando sus requisitos y cobertura.",
  },
  {
    titulo: "Revisamos",
    texto:
      "Nuestro equipo contrasta fechas, requisitos y beneficios con la fuente oficial antes de cada envío.",
  },
  {
    titulo: "Te lo explicamos en español",
    texto:
      "Recibe cada semana lo esencial: qué cubre, quién puede postular y cuándo cierra, con el enlace oficial.",
  },
]

const coberturas = [
  {
    etiqueta: "Full funded",
    clase: "tag-md text-oscuro [--tag-bg:var(--color-azul)]",
    texto: "Matrícula + costo de vida + pasaje.",
  },
  {
    etiqueta: "Parcial",
    clase:
      "tag-md tag-borde text-oscuro [--tag-bg:var(--color-offwhite)] [--tag-borde:var(--color-oscuro)]",
    texto: "Cubre una parte. En la ficha te decimos cuál.",
  },
  {
    etiqueta: "Cierra pronto",
    clase: "tag-md text-oscuro [--tag-bg:var(--color-crece)]",
    texto: "Faltan 14 días o menos para el cierre.",
  },
]

export default function ComoVerificamosPage() {
  return (
    <>
      <Seo
        title="Cómo verificamos cada oportunidad"
        description="Cada ficha de Levely dice de dónde sale la información y cuándo la revisamos: fuente oficial, fechas en hora de Lima y qué cubre cada beca."
        path="/como-verificamos"
      />

      <header className="contenedor pt-10 pb-10 sm:pt-16">
        <h1 className="max-w-4xl text-titulo">
          Cómo <em>verificamos</em> cada oportunidad
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-oscuro/85">
          Lo que publicamos tiene que servirte para decidir. Por eso cada ficha
          dice de dónde sale la información y cuándo la revisamos.
        </p>
      </header>

      <section className="contenedor pb-16">
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {pasos.map((paso, i) => (
            <li
              key={paso.titulo}
              className="aparece rounded-2xl bg-white p-6 ring-1 ring-linea"
              style={{ ["--i" as string]: i }}
            >
              <span
                aria-hidden="true"
                className="font-display text-5xl text-azul-texto"
              >
                {i + 1}
              </span>
              <h2 className="mt-2 text-2xl">{paso.titulo}</h2>
              <p className="mt-2 text-oscuro/85">{paso.texto}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-2xl text-sm text-oscuro/70">
          Levely es un servicio independiente de información. Los requisitos y
          las decisiones de selección corresponden a cada institución
          convocante.
        </p>
      </section>

      <section
        aria-labelledby="criterio"
        className="bg-oscuro py-16 text-offwhite lg:py-24"
      >
        <div className="contenedor grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <h2 id="criterio" className="text-titulo">
              Qué significa{" "}
              <span className="marcador marcador-azul">full funded</span>
            </h2>
            <p className="mt-5 text-lg text-offwhite/85">
              Una beca es <strong>full funded</strong> cuando cubre{" "}
              <strong>matrícula, costo de vida y pasaje</strong>.
            </p>
            <p className="mt-3 text-lg text-offwhite/85">
              Si cubre menos, la marcamos como <strong>parcial</strong> y te
              decimos exactamente qué cubre.
            </p>
          </div>

          <div className="grid content-start gap-4">
            {coberturas.map((cobertura) => (
              <div
                key={cobertura.etiqueta}
                className="rounded-2xl bg-oscuro-2 p-5"
              >
                <span className={`tag ${cobertura.clase}`}>
                  {cobertura.etiqueta}
                </span>
                <p className="mt-3 text-offwhite/85">{cobertura.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="fechas"
        className="contenedor grid grid-cols-1 gap-10 py-16 lg:grid-cols-2 lg:py-24"
      >
        <div>
          <h2 id="fechas" className="text-titulo">
            Fechas y <em>requisitos</em>
          </h2>
        </div>
        <ul className="grid gap-4 text-lg">
          <li className="border-t border-linea pt-4">
            Cada ficha enlaza a la <strong>fuente oficial</strong> y muestra la
            fecha en que la verificamos.
          </li>
          <li className="border-t border-linea pt-4">
            Las fechas de cierre se muestran en <strong>hora de Lima</strong>.
          </li>
          <li className="border-t border-linea pt-4">
            Si una ficha lleva más de 30 días sin revisarse, la volvemos a
            verificar.
          </li>
          <li className="border-t border-linea pt-4">
            Cuando una convocatoria cierra, la marcamos como{" "}
            <strong>Cerrada</strong>.
          </li>
          <li className="border-t border-linea pt-4">
            Antes de postular, confirma siempre en la fuente oficial: los
            programas pueden cambiar sus bases.
          </li>
        </ul>
      </section>

      <section className="border-t border-linea py-16">
        <div className="contenedor max-w-2xl">
          <h2 className="text-3xl sm:text-4xl">
            Recibe las oportunidades verificadas <em>cada domingo</em>
          </h2>
          <div className="mt-6">
            <FormCorreo id="verificamos-form" />
          </div>
        </div>
      </section>
    </>
  )
}
