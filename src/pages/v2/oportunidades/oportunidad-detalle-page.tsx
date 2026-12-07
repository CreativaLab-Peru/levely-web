import { useParams } from "react-router-dom"
import { Seo } from "@/components/seo"
import { Flecha } from "@/components/v2/flecha"
import { FormCorreo } from "@/components/v2/form-correo"
import { Migas } from "@/components/v2/migas"
import { etiquetaDe } from "../data/filtros"
import { oportunidades, type Oportunidad } from "../data/oportunidades"
import { RejillaOportunidades } from "../home/rejilla-oportunidades"
import NoEncontradaPage from "../no-encontrada/no-encontrada-page"

/** "Qué cubre: por confirmar" no sirve como respuesta de FAQ: lo convertimos
 *  en una frase honesta en vez de repetir el placeholder de la tarjeta. */
function queCubre(oportunidad: Oportunidad) {
  const texto = oportunidad.cubre.replace(/^Qué cubre:\s*/i, "")
  if (/por confirmar/i.test(texto)) {
    return "Aún no confirmamos el detalle exacto de la cobertura. Revisa la convocatoria oficial o suscríbete para que te avisemos apenas lo verifiquemos."
  }
  return texto
}

function relacionadas(actual: Oportunidad) {
  return oportunidades
    .filter(
      (o) =>
        o.id !== actual.id &&
        (o.tipo === actual.tipo || o.nivel.some((n) => actual.nivel.includes(n)))
    )
    .slice(0, 3)
}

export default function OportunidadDetallePage() {
  const { id } = useParams<{ id: string }>()
  const oportunidad = oportunidades.find((o) => o.id === id)

  if (!oportunidad) return <NoEncontradaPage />

  const niveles = oportunidad.nivel.map((n) => etiquetaDe("nivel", n))
  const desde = oportunidad.desde.map((d) => etiquetaDe("desde", d))
  const idioma = etiquetaDe("idioma", oportunidad.idioma)
  const cubre = queCubre(oportunidad)

  const faq = [
    {
      pregunta: `¿Qué cubre ${oportunidad.titulo}?`,
      respuesta: cubre,
    },
    {
      pregunta: `¿Quién puede postular a ${oportunidad.titulo}?`,
      respuesta: `Pueden postular quienes estén en ${desde.join(", ")}, a nivel ${niveles.join(", ").toLowerCase()}.`,
    },
    {
      pregunta: `¿${oportunidad.titulo} pide algún idioma?`,
      respuesta:
        oportunidad.idioma === "ninguno"
          ? "No pide un idioma adicional al que ya acredites en tus estudios."
          : `Sí: pide acreditar ${idioma.toLowerCase()}.`,
    },
    {
      pregunta: "¿Dónde reviso la convocatoria vigente?",
      respuesta: `En la fuente oficial: ${oportunidad.org} (${oportunidad.url}). Levely verifica cada ficha contra esa fuente.`,
    },
  ]

  const relacionadasLista = relacionadas(oportunidad)

  return (
    <>
      <Seo
        title={`${oportunidad.titulo}: requisitos y cómo postular`}
        description={oportunidad.resumen}
        path={`/oportunidades/${oportunidad.id}`}
        breadcrumbs={[
          { nombre: "Oportunidades", path: "/oportunidades" },
          {
            nombre: oportunidad.titulo,
            path: `/oportunidades/${oportunidad.id}`,
          },
        ]}
        faq={faq}
      />

      <section className="contenedor pt-6 pb-6 sm:pt-10">
        <Migas
          items={[
            { nombre: "Oportunidades", path: "/oportunidades" },
            {
              nombre: oportunidad.titulo,
              path: `/oportunidades/${oportunidad.id}`,
            },
          ]}
        />
        <p className="antetitulo mt-4 text-azul">
          {oportunidad.org} · {oportunidad.pais}
        </p>
        <h1 className="mt-2 text-titulo">{oportunidad.titulo}</h1>

        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          <span className="tag text-oscuro [--tag-bg:var(--color-azul)]">
            {etiquetaDe("cobertura", oportunidad.cobertura)}
          </span>
          <span className="tag tag-borde text-oscuro [--tag-bg:var(--color-offwhite)] [--tag-borde:var(--color-oscuro)]">
            {etiquetaDe("tipo", oportunidad.tipo)}
          </span>
        </div>

        <p className="mt-6 max-w-2xl text-lg text-oscuro/85">
          {oportunidad.resumen}
        </p>

        <a
          href={oportunidad.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group/cta mt-6 inline-flex min-h-12 items-center gap-2 rounded-xl bg-oscuro px-5 font-bold text-offwhite"
        >
          Ver convocatoria oficial
          <Flecha
            diagonal
            className="bg-optimiza text-oscuro group-hover/cta:-translate-y-0.5"
          />
        </a>
      </section>

      <section
        aria-label="Lo esencial"
        className="contenedor grid grid-cols-1 gap-6 py-6 sm:grid-cols-3"
      >
        <div className="rounded-xl border border-linea p-5">
          <p className="text-sm font-bold text-oscuro/60">Qué cubre</p>
          <p className="mt-1 text-oscuro/90">{cubre}</p>
        </div>
        <div className="rounded-xl border border-linea p-5">
          <p className="text-sm font-bold text-oscuro/60">Nivel</p>
          <p className="mt-1 text-oscuro/90">{niveles.join(", ")}</p>
        </div>
        <div className="rounded-xl border border-linea p-5">
          <p className="text-sm font-bold text-oscuro/60">
            Pueden postular desde
          </p>
          <p className="mt-1 text-oscuro/90">{desde.join(", ")}</p>
        </div>
      </section>

      <section className="contenedor pb-16">
        <ul className="flex flex-wrap gap-1.5" aria-label="Condiciones">
          {oportunidad.condiciones.map((condicion) => (
            <li
              key={condicion}
              className="rounded-md border border-oscuro/55 px-2 py-1 text-xs leading-none font-medium"
            >
              {condicion}
            </li>
          ))}
        </ul>

        <div className="mt-10 max-w-2xl divide-y divide-linea border-y border-linea">
          {faq.map(({ pregunta, respuesta }) => (
            <details key={pregunta} className="group py-1">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-bold [&::-webkit-details-marker]:hidden">
                {pregunta}
                <span
                  aria-hidden="true"
                  className="inline-grid size-7 shrink-0 place-items-center rounded-lg bg-optimiza text-lg leading-none transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="pr-10 pb-4 text-oscuro/85">{respuesta}</p>
            </details>
          ))}
        </div>

        <p className="mt-6 max-w-xl text-sm text-oscuro/70">
          Verificamos esta ficha contra la fuente oficial. Lee cómo en{" "}
          <a
            href="/como-verificamos"
            className="font-bold underline underline-offset-4"
          >
            Cómo verificamos
          </a>
          .
        </p>
      </section>

      {relacionadasLista.length > 0 && (
        <section
          aria-labelledby="relacionadas-titulo"
          className="contenedor border-t border-linea py-16"
        >
          <h2 id="relacionadas-titulo" className="text-2xl font-bold">
            Otras oportunidades que te pueden interesar
          </h2>
          <div className="mt-6">
            <RejillaOportunidades oportunidades={relacionadasLista} />
          </div>
        </section>
      )}

      <section
        aria-labelledby="dir-cierre"
        className="bg-oscuro py-16 text-offwhite"
      >
        <div className="contenedor max-w-2xl">
          <h2 id="dir-cierre" className="text-3xl sm:text-4xl">
            No te pierdas la fecha de <em>cierre</em>
          </h2>
          <p className="mt-3 text-offwhite/80">
            Te avisamos por correo cuando confirmemos los detalles y abran
            nuevas convocatorias como esta.
          </p>
          <div className="mt-6">
            <FormCorreo id="oportunidad-detalle-form" tono="oscuro" />
          </div>
        </div>
      </section>
    </>
  )
}
