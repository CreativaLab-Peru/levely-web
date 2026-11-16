const puntos = [
  { left: "30%", top: "28%", d: "0s" },
  { left: "68%", top: "36%", d: "1.1s" },
  { left: "58%", top: "70%", d: "2.2s" },
  { left: "24%", top: "62%", d: "3s" },
]

const chips = [
  "Solo avisa si hay algo nuevo",
  "0 repetidos",
  "Enlaces verificados",
]

/** El dibujo del hero: un radar con avisos flotando. Es decorativo. */
function Radar() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-[30rem] pt-16 pb-24 select-none sm:pt-6 sm:pb-12"
    >
      <div className="radar mx-auto w-[78%]">
        <span className="radar-barrido" />
        <span className="radar-cruz" />
        {puntos.map((punto) => (
          <span
            key={`${punto.left}-${punto.top}`}
            className="radar-punto"
            style={{
              left: punto.left,
              top: punto.top,
              ["--d" as string]: punto.d,
              ["--c" as string]: "var(--color-optimiza)",
            }}
          />
        ))}
        <span className="radar-centro">
          <svg
            viewBox="0 0 24 24"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          >
            <circle cx="11" cy="11" r="6" />
            <path d="m20 20-4.2-4.2" />
          </svg>
        </span>
      </div>

      <div className="aviso aviso-1 absolute top-0 left-0 w-[64%] max-w-[17rem] sm:top-[2%] sm:-left-4">
        <div className="flex items-center gap-2">
          <span className="grid size-7 place-items-center rounded-full bg-optimiza text-oscuro">
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
              <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" />
            </svg>
          </span>
          <p className="text-[0.7rem] font-bold">WhatsApp · ahora</p>
        </div>
        <p className="mt-1.5 text-[0.8rem] leading-snug">
          <b>2 convocatorias nuevas</b> para tu radar. Cierre: 15 de diciembre.
        </p>
      </div>

      <div className="aviso aviso-2 absolute top-[50%] right-0 w-[60%] max-w-[16rem] sm:top-[54%] sm:-right-4">
        <p className="text-[0.7rem] font-bold text-oscuro/70">
          Correo · Radar de la semana
        </p>
        <p className="mt-1 font-display text-lg leading-tight">
          3 oportunidades que sí aplican
        </p>
        <div className="mt-2 flex gap-1.5">
          <span className="rounded bg-optimiza px-1.5 py-0.5 text-[0.65rem] font-bold">
            Verificado
          </span>
          <span className="rounded bg-offwhite px-1.5 py-0.5 text-[0.65rem] font-bold ring-1 ring-linea">
            0 repetidos
          </span>
        </div>
      </div>

      <div className="aviso aviso-3 absolute bottom-0 left-[6%] w-[78%] max-w-[20rem] overflow-hidden !p-0">
        <p className="flex items-center gap-1.5 border-b border-linea px-3 py-1.5 text-[0.7rem] font-bold">
          <span className="inline-block size-2.5 rounded-sm bg-oscuro" /> Google
          Sheets · actualizado hoy
        </p>
        <div className="grid grid-cols-[1.4fr_0.8fr_0.8fr] text-[0.68rem]">
          <span className="bg-offwhite px-3 py-1 font-bold text-oscuro/70">
            Convocatoria
          </span>
          <span className="bg-offwhite px-3 py-1 font-bold text-oscuro/70">
            Cierre
          </span>
          <span className="bg-offwhite px-3 py-1 font-bold text-oscuro/70">
            Estado
          </span>
          <span className="truncate px-3 py-1.5">Fondo semilla regional</span>
          <span className="px-3 py-1.5">30 nov</span>
          <span className="px-3 py-1.5 font-bold text-[#3f6212]">Nuevo</span>
        </div>
      </div>
    </div>
  )
}

export function HeroPro() {
  return (
    <section className="relative overflow-hidden">
      <div className="contenedor grid grid-cols-1 items-center gap-10 py-14 lg:grid-cols-[1.1fr_1fr] lg:py-20">
        <div>
          <h1 className="text-hero">
            Las oportunidades que buscas,{" "}
            <span className="marcador">encontradas</span> por ti
          </h1>
          <p className="mt-5 max-w-xl text-lg text-oscuro/85">
            Un radar con inteligencia artificial que vigila las fuentes que te
            importan, filtra lo que de verdad aplica y te avisa por correo,
            WhatsApp, Google Sheets o Notion. Para empresas, instituciones y
            personas.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href="#formulario-pro"
              className="inline-flex min-h-14 items-center gap-2 rounded-xl bg-azul px-6 font-bold text-oscuro shadow-[0_2px_0_0_var(--color-oscuro)] transition-transform hover:-translate-y-0.5"
            >
              Cuéntanos qué quieres monitorear <span aria-hidden="true">→</span>
            </a>
            <a
              href="#ejemplo"
              className="font-bold underline underline-offset-4 hover:text-azul-texto"
            >
              Ver un ejemplo
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2">
            {chips.map((chip) => (
              <li
                key={chip}
                className="rounded-full border border-oscuro/55 px-3 py-1.5 text-sm font-bold"
              >
                {chip}
              </li>
            ))}
          </ul>
        </div>

        <Radar />
      </div>
    </section>
  )
}
