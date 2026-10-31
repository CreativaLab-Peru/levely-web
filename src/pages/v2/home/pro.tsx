import { Link } from "react-router-dom"
import { Flecha } from "@/components/v2/flecha"

const beneficios = [
  {
    etiqueta: "Optimiza",
    color: "var(--color-optimiza)",
    titulo: "Radar semanal",
    texto: "Becas filtradas según tu perfil, con requisitos y fecha de cierre.",
  },
  {
    etiqueta: "Conecta",
    color: "var(--color-conecta)",
    titulo: "Mentorías 1:1",
    texto: "Revisamos contigo tu plan de postulación y tus documentos.",
  },
  {
    etiqueta: "Crece",
    color: "var(--color-crece)",
    titulo: "Comunidad",
    texto: "Un grupo de personas que postula a las mismas convocatorias.",
  },
]

export function Pro() {
  return (
    <section
      id="pro"
      aria-labelledby="pro-titulo"
      className="scroll-mt-16 bg-oscuro py-20 text-offwhite lg:py-28"
    >
      <div className="contenedor grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <h2 id="pro-titulo" className="text-titulo">
            ¿Quieres que busquemos <em>por ti</em>?
          </h2>
          <p className="mt-5 max-w-xl text-lg text-offwhite/85">
            En una videollamada conocemos tu perfil: edad, carrera, nivel e
            idiomas. Desde entonces, cada semana recibes solo las becas a las
            que puedes postular, y te acompañamos hasta enviar tu postulación.
          </p>
          <p className="mt-3 max-w-xl text-offwhite/75">
            También trabajamos con empresas e instituciones.
          </p>
          {/* El prototipo apunta a /pro; hasta portar esa vista va al radar actual. */}
          <Link
            to="/radar"
            className="group/btn mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-[1.5px] border-offwhite/70 bg-transparent px-5 py-3 font-cuerpo text-[0.95rem] leading-none font-bold text-offwhite transition-[transform,background-color,box-shadow] duration-300 ease-(--ease-suave) hover:bg-offwhite hover:text-oscuro active:scale-[0.98]"
          >
            <span>Quiero Levely Pro</span>
            <Flecha className="bg-conecta text-oscuro group-hover/btn:translate-x-0.5" />
          </Link>
        </div>

        <ul className="border-b border-linea-clara">
          {beneficios.map((beneficio, i) => (
            <li
              key={beneficio.titulo}
              className="aparece border-t border-linea-clara py-6"
              style={{ ["--i" as string]: i }}
            >
              <span
                className="tag text-oscuro"
                style={{ ["--tag-bg" as string]: beneficio.color }}
              >
                {beneficio.etiqueta}
              </span>
              <h3 className="mt-3 text-3xl leading-tight">
                {beneficio.titulo}
              </h3>
              <p className="mt-1 text-offwhite/80">{beneficio.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
