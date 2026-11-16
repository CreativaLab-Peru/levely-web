const sinRadar = [
  "Decenas de pestañas abiertas y sitios que revisar cada semana",
  "Convocatorias que cierran antes de que alguien las vea",
  "Enlaces a noticias en vez de la página para postular",
  "La misma oportunidad repetida en tres lugares",
]

const conRadar = [
  "Un sistema que revisa las fuentes por ti, sin trabajo manual",
  "Te avisa a tiempo, con la fecha de cierre a la vista",
  "Cada enlace va a la página oficial de la convocatoria",
  "Cada oportunidad aparece una sola vez",
]

export function Problema() {
  return (
    <section aria-labelledby="r-problema" className="py-16 lg:py-24">
      <div className="contenedor">
        <h2 id="r-problema" className="max-w-3xl text-titulo">
          La información está dispersa y nadie tiene tiempo de{" "}
          <em>revisarla</em>
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div
            className="aparece rounded-2xl bg-white p-6 ring-1 ring-linea sm:p-8"
            style={{ ["--i" as string]: 0 }}
          >
            <p className="font-titular text-2xl font-bold tracking-tight text-oscuro/60">
              Sin radar
            </p>
            <ul className="mt-5 grid gap-3">
              {sinRadar.map((linea) => (
                <li key={linea} className="flex gap-3 text-oscuro/80">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-crece/20 text-sm font-bold text-[#a3271e]"
                  >
                    ✕
                  </span>
                  {linea}
                </li>
              ))}
            </ul>
          </div>

          <div
            className="aparece rounded-2xl bg-oscuro p-6 text-offwhite sm:p-8"
            style={{ ["--i" as string]: 1 }}
          >
            <p className="font-titular text-2xl font-bold tracking-tight">
              Con tu radar Levely
            </p>
            <ul className="mt-5 grid gap-3">
              {conRadar.map((linea) => (
                <li key={linea} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-optimiza text-sm font-bold text-oscuro"
                  >
                    ✓
                  </span>
                  {linea}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
