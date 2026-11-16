import { Link } from "react-router-dom"
import { Flecha } from "@/components/v2/flecha"

const beneficios = [
  {
    etiqueta: "Empresas",
    color: "var(--color-azul)",
    titulo: "Para tu equipo",
    texto:
      "Fondos, licitaciones, becas o vacantes para tu organización o tus clientes.",
  },
  {
    etiqueta: "Personas",
    color: "var(--color-conecta)",
    titulo: "Para ti",
    texto:
      "Solo las becas a las que puedes postular, con mentorías 1:1 para prepararlas.",
  },
  {
    etiqueta: "Integraciones",
    color: "var(--color-optimiza)",
    titulo: "Donde ya trabajas",
    texto:
      "Avisos por correo o WhatsApp, y todo guardado en Google Sheets o Notion.",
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
            Levely Pro es un radar con IA que vigila las fuentes que te
            importan, filtra lo que de verdad aplica y te avisa solo cuando hay
            algo nuevo. Para empresas, instituciones y personas.
          </p>
          <Link
            to="/pro"
            className="group/btn mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-[1.5px] border-offwhite/70 bg-transparent px-5 py-3 font-cuerpo text-[0.95rem] leading-none font-bold text-offwhite transition-[transform,background-color,box-shadow] duration-300 ease-(--ease-suave) hover:bg-offwhite hover:text-oscuro active:scale-[0.98]"
          >
            <span>Conoce Levely Pro</span>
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
