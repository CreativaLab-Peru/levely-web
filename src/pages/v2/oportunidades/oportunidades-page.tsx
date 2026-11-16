import { Seo } from "@/components/seo"
import { FormCorreo } from "@/components/v2/form-correo"
import { useExplorador } from "../hooks/use-explorador"
import { FiltrosExplorador } from "../home/filtros-explorador"
import { TarjetaOportunidad } from "../home/tarjeta-oportunidad"

export default function OportunidadesPage() {
  // Sin límite: la home muestra nueve, aquí van todas.
  const { filtros, alternar, limpiar, activos, hayFiltros, total, visibles } =
    useExplorador()

  return (
    <>
      <Seo
        title="Todas las oportunidades"
        description="Becas, fellowships, voluntariados y concursos internacionales, con lo esencial: qué cubren, quién puede postular y cuándo cierran."
        path="/oportunidades"
      />

      <section className="contenedor pt-10 pb-6 sm:pt-16">
        <h1 className="text-titulo">
          Todas las <em>oportunidades</em>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-oscuro/85">
          Becas, fellowships, voluntariados y concursos con lo esencial: qué
          cubren, quién puede postular y cuándo cierran. Por defecto ves las
          full funded.
        </p>
      </section>

      <section
        id="explorador"
        aria-label="Explorador de oportunidades"
        className="contenedor scroll-mt-16 pb-20"
      >
        <FiltrosExplorador
          filtros={filtros}
          activos={activos}
          onElegir={alternar}
          buscador
          onBuscar={(texto) => alternar("q", texto)}
        />

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p aria-live="polite" className="font-bold">
            {total} {total === 1 ? "oportunidad" : "oportunidades"}
          </p>
          {hayFiltros && (
            <button
              type="button"
              onClick={limpiar}
              className="min-h-11 font-bold underline underline-offset-4"
            >
              Quitar filtros
            </button>
          )}
        </div>

        {/* La clave fuerza el remontaje para que las tarjetas vuelvan a entrar. */}
        <ul
          key={JSON.stringify(filtros)}
          className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibles.map((oportunidad) => (
            <li key={oportunidad.id} className="entra flex">
              <TarjetaOportunidad oportunidad={oportunidad} />
            </li>
          ))}
        </ul>

        {total === 0 && (
          <div className="mt-6 max-w-xl">
            <p className="font-display text-2xl">
              Ninguna oportunidad coincide con esos filtros
            </p>
            <p className="mt-2 text-oscuro/80">
              Prueba quitando uno. Cada domingo sumamos nuevas.
            </p>
          </div>
        )}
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
            Te enviamos las nuevas cada domingo.
          </p>
          <div className="mt-6">
            <FormCorreo id="oportunidades-form" tono="oscuro" />
          </div>
        </div>
      </section>
    </>
  )
}
