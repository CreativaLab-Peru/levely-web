import { Seo } from "@/components/seo"
import { Flecha } from "@/components/v2/flecha"
import { urlWhatsApp } from "../config"

const cifras = [
  { valor: "+5 000", etiqueta: "suscriptores", tabular: true },
  { valor: "1", etiqueta: "correo cada domingo" },
  { valor: "9", etiqueta: "países de destino" },
  { valor: "100 %", etiqueta: "en español" },
]

const audiencias = [
  {
    etiqueta: "Crece",
    color: "var(--color-crece)",
    titulo: "Estudiantes de pregrado",
    texto:
      "Buscan su primera experiencia internacional: intercambios, concursos y voluntariados.",
  },
  {
    etiqueta: "Optimiza",
    color: "var(--color-optimiza)",
    titulo: "Egresados y profesionales jóvenes",
    texto:
      "Preparan una maestría, un doctorado o un fellowship, y comparan opciones antes de postular.",
  },
  {
    etiqueta: "Conecta",
    color: "var(--color-conecta)",
    titulo: "Comunidades e instituciones",
    texto:
      "Universidades y organizaciones que comparten las oportunidades con sus estudiantes.",
  },
]

const formatos = [
  {
    titulo: "Mención en el boletín",
    texto:
      "Tu marca y tu enlace dentro de la edición del domingo, junto a las oportunidades de la semana.",
  },
  {
    titulo: "Oportunidad destacada",
    texto:
      "Tu beca, programa o concurso explicado en español: qué cubre, quién puede postular y cuándo cierra.",
  },
  {
    titulo: "Alianzas a medida",
    texto:
      "Campañas para universidades, fundaciones y empresas que buscan talento de Perú y Latinoamérica.",
  },
]

const MENSAJE = urlWhatsApp(
  "Hola, quiero patrocinar Levely. ¿Me pueden enviar audiencia, formatos y precios?"
)

export default function PatrociniosPage() {
  return (
    <>
      <Seo
        title="Patrocina el boletín de becas de Levely"
        description="Cada domingo, miles de jóvenes de Perú y Latinoamérica abren Levely para decidir a qué beca o concurso postular. Menciones, oportunidades destacadas y alianzas a medida."
        path="/patrocinios"
      />

      <header className="contenedor pt-10 pb-10 sm:pt-16">
        <h1 className="max-w-4xl text-titulo">
          Llega a quienes están construyendo su <em>futuro</em>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-oscuro/85">
          Cada domingo, jóvenes de Perú y Latinoamérica abren Levely para
          decidir a qué beca, fellowship o concurso postular. Tu marca puede
          estar en ese momento.
        </p>
      </header>

      <section aria-label="Cifras" className="contenedor pb-16">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[1.5rem] bg-linea-clara lg:grid-cols-4">
          {cifras.map((cifra, i) => (
            <div
              key={cifra.etiqueta}
              className="aparece flex flex-col-reverse justify-end bg-oscuro p-6 text-offwhite sm:p-8"
              style={{ ["--i" as string]: i }}
            >
              <dt className="mt-3 text-offwhite/80">{cifra.etiqueta}</dt>
              <dd className="font-display text-5xl leading-none text-optimiza sm:text-6xl">
                <span className={cifra.tabular ? "tabular-nums" : undefined}>
                  {cifra.valor}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="pat-audiencia" className="contenedor pb-16">
        <h2 id="pat-audiencia" className="text-titulo">
          A quién <em>llegas</em>
        </h2>
        <ul className="mt-8 border-b border-linea">
          {audiencias.map((audiencia, i) => (
            <li
              key={audiencia.titulo}
              className="aparece grid grid-cols-1 gap-x-8 gap-y-2 border-t border-linea py-6 sm:grid-cols-[8rem_1fr_1.4fr] sm:items-baseline"
              style={{ ["--i" as string]: i }}
            >
              <div>
                <span
                  className="tag text-oscuro"
                  style={{ ["--tag-bg" as string]: audiencia.color }}
                >
                  {audiencia.etiqueta}
                </span>
              </div>
              <h3 className="text-2xl leading-tight">{audiencia.titulo}</h3>
              <p className="text-oscuro/85">{audiencia.texto}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="pat-formatos" className="contenedor pb-16">
        <h2 id="pat-formatos" className="text-titulo">
          <em>Formatos</em>
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {formatos.map((formato, i) => (
            <div
              key={formato.titulo}
              className="aparece rounded-2xl bg-white p-6 ring-1 ring-linea"
              style={{ ["--i" as string]: i }}
            >
              <span
                aria-hidden="true"
                className="font-display text-4xl text-azul-texto"
              >
                {i + 1}
              </span>
              <h3 className="mt-2 text-2xl">{formato.titulo}</h3>
              <p className="mt-1 text-oscuro/85">{formato.texto}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="pat-cta" className="contenedor pb-20">
        <div className="relative flex flex-col items-start gap-6 overflow-hidden rounded-[1.75rem] bg-oscuro p-8 text-offwhite sm:p-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="relative max-w-xl">
            <h2 id="pat-cta" className="text-titulo">
              Patrocina <span className="marcador">Levely</span>
            </h2>
            <p className="mt-4 text-lg text-offwhite/80">
              Cuéntanos tu objetivo y te enviamos audiencia, formatos y precios.
            </p>
          </div>
          <div className="relative">
            <a
              href={MENSAJE}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex min-h-14 items-center gap-3 rounded-xl bg-offwhite px-6 text-lg font-bold text-oscuro transition-transform duration-300 ease-(--ease-suave) hover:-translate-y-0.5"
            >
              Quiero patrocinar
              <Flecha
                diagonal
                className="bg-conecta text-oscuro group-hover/btn:-translate-y-0.5"
              />
              <span className="sr-only">(se abre en WhatsApp)</span>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
