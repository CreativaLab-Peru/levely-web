import type { ReactNode } from "react"

const trazo = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
}

const canales: { nombre: string; texto: string; icono: ReactNode }[] = [
  {
    nombre: "Correo",
    texto: "Un resumen claro con lo nuevo y el enlace para postular.",
    icono: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
  },
  {
    nombre: "WhatsApp",
    texto: "El aviso corto, directo a tu celular o al grupo de tu equipo.",
    icono: (
      <>
        <path d="M12 3.5a8.5 8.5 0 0 0-7.4 12.7L3.5 20.5l4.4-1.1A8.5 8.5 0 1 0 12 3.5Z" />
        <path d="M9 9.2c.2 2.6 2.3 5 5.8 5.8l1-1.3-1.8-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-1.8Z" />
      </>
    ),
  },
  {
    nombre: "Google Sheets",
    texto: "Tu base de datos en vivo: historial completo y filtrable.",
    icono: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M4 9h16M4 15h16M10 9v12" />
      </>
    ),
  },
  {
    nombre: "Notion",
    texto: "Una base de datos dentro del espacio de trabajo de tu equipo.",
    icono: (
      <>
        <path d="M6 3.5h9l3 3v14H6z" />
        <path d="M9 9h6M9 12.5h6M9 16h4" />
      </>
    ),
  },
  {
    nombre: "Slack",
    texto: "Los avisos en el canal donde tu equipo ya conversa.",
    icono: <path d="M9.5 3.5v17M14.5 3.5v17M3.5 9.5h17M3.5 14.5h17" />,
  },
  {
    nombre: "Tu CRM",
    texto: "Conectado a la herramienta donde gestionas tus contactos.",
    icono: (
      <>
        <circle cx="12" cy="8" r="3.2" />
        <path d="M5.5 20a6.5 6.5 0 0 1 13 0" />
        <path d="M18.5 4.5v4M16.5 6.5h4" />
      </>
    ),
  },
]

export function Canales() {
  return (
    <section aria-labelledby="r-canales" className="py-16 lg:py-24">
      <div className="contenedor grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <h2 id="r-canales" className="text-titulo">
            Llega donde tu equipo ya <em>trabaja</em>
          </h2>
          <p className="mt-5 max-w-md text-lg text-oscuro/85">
            El correo y WhatsApp te avisan de lo nuevo. Google Sheets o Notion
            guardan todo el historial para filtrarlo cuando lo necesites.
          </p>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {canales.map((canal, i) => (
            <li
              key={canal.nombre}
              className="aparece rounded-2xl bg-white p-5 ring-1 ring-linea"
              style={{ ["--i" as string]: i % 3 }}
            >
              <span className="grid size-12 place-items-center rounded-xl bg-oscuro text-optimiza">
                <svg
                  viewBox="0 0 24 24"
                  className="size-7"
                  aria-hidden="true"
                  {...trazo}
                >
                  {canal.icono}
                </svg>
              </span>
              <p className="mt-4 font-bold">{canal.nombre}</p>
              <p className="mt-1 text-sm text-oscuro/80">{canal.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
