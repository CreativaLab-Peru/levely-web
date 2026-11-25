import type { ReactNode } from "react"
import { Link } from "react-router-dom"
import { cn } from "@/lib/utils"
import { Seo } from "@/components/seo"
import { BotonCopiar } from "@/components/v2/boton-copiar"
import { CORREO, urlCompartirWhatsApp } from "../config"

/** Visto bueno de la doble confirmación de Kit. */
function Insignia() {
  return (
    <p className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-oscuro/15 bg-white py-1.5 pr-4 pl-1.5 text-sm font-bold">
      <span
        aria-hidden="true"
        className="grid size-6 place-items-center rounded-full bg-optimiza text-oscuro"
      >
        <svg
          viewBox="0 0 24 24"
          className="size-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m5 12.5 4.5 4.5L19 7" />
        </svg>
      </span>
      Suscripción confirmada
    </p>
  )
}

function Paso({
  numero,
  antetitulo,
  titulo,
  texto,
  color,
  destacado = false,
  children,
}: {
  numero: string
  antetitulo: string
  titulo: ReactNode
  texto: ReactNode
  /** Clase de color del número, el único acento de la tarjeta. */
  color: string
  /** El paso que de verdad queremos: tarjeta oscura y un poco más alta. */
  destacado?: boolean
  /** El CTA, anclado abajo para que los tres queden a la misma altura. */
  children: ReactNode
}) {
  return (
    <li
      className={cn(
        "aparece flex flex-col rounded-2xl p-6",
        destacado
          ? "bg-oscuro text-offwhite shadow-[0_5px_0_0_var(--color-azul)] lg:-my-4 lg:p-7"
          : "bg-white ring-1 ring-linea"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          aria-hidden="true"
          className={cn("font-display text-5xl leading-none", color)}
        >
          {numero}
        </span>
        {destacado && (
          <span className="tag text-oscuro [--tag-bg:var(--color-optimiza)]">
            Recomendado
          </span>
        )}
      </div>

      <h3 className="mt-6">
        <span
          className={cn(
            "antetitulo block",
            destacado ? "text-offwhite/60" : "text-oscuro/55"
          )}
        >
          <span className="sr-only">Paso {numero}: </span>
          {antetitulo}
        </span>
        <span className="mt-2 block text-2xl leading-tight">{titulo}</span>
      </h3>

      <p
        className={cn(
          "mt-3 text-[0.95rem] leading-relaxed",
          destacado ? "text-offwhite/80" : "text-oscuro/80"
        )}
      >
        {texto}
      </p>

      <div className="mt-auto pt-7">{children}</div>
    </li>
  )
}

export default function ConfirmacionPage() {
  return (
    <>
      <Seo
        title="¡Ya eres parte de Levely!"
        description="Tu suscripción quedó confirmada. Cada semana recibirás becas, fellowships y oportunidades internacionales seleccionadas y explicadas en español."
        path="/confirmacion"
        noIndex
      />

      <div className="contenedor py-10 lg:py-14">
        <header className="max-w-3xl">
          <Insignia />
          <h1 className="mt-5 text-titulo">
            ¡Ya eres parte de <span className="marcador">Levely</span>!{" "}
            <span aria-hidden="true">🌍</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-oscuro/85">
            Tu próximo paso empieza aquí. Cada semana recibirás becas,
            fellowships y oportunidades internacionales seleccionadas y
            explicadas en español.
          </p>
        </header>

        <section aria-labelledby="pasos-titulo" className="mt-12">
          <h2 id="pasos-titulo" className="antetitulo text-oscuro/55">
            Tus próximos tres pasos
          </h2>

          <ol className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-5">
            <Paso
              numero="01"
              color="text-azul-texto"
              antetitulo="Guarda nuestro correo"
              titulo="Que ninguna oportunidad se pierda."
              texto={
                <>
                  Agrega <strong className="font-bold">{CORREO}</strong> a tus
                  contactos para recibir nuestras oportunidades directamente en
                  tu bandeja de entrada.
                </>
              }
            >
              <BotonCopiar texto={CORREO} etiqueta="Copiar correo" />
            </Paso>

            <Paso
              numero="02"
              color="text-optimiza"
              destacado
              antetitulo="Personaliza tu radar inteligente"
              titulo="Encuentra oportunidades que encajen contigo."
              texto="Cuéntanos qué buscas y configura tu perfil para descubrir becas, fellowships y programas internacionales alineados con tus objetivos."
            >
              <Link
                to="/pro#formulario-pro"
                className="group/btn inline-flex min-h-12 items-center gap-2 rounded-xl bg-azul px-5 font-bold text-oscuro shadow-[0_2px_0_0_var(--color-offwhite)] transition-[transform,box-shadow] duration-300 ease-(--ease-suave) hover:-translate-y-0.5 hover:shadow-[0_4px_0_0_var(--color-offwhite)] active:scale-[0.98]"
              >
                Personalizar mi radar
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover/btn:translate-x-0.5"
                >
                  →
                </span>
              </Link>
            </Paso>

            <Paso
              numero="03"
              color="text-conecta"
              antetitulo="Comparte Levely"
              titulo="Las oportunidades se comparten."
              texto="¿Conoces a alguien que sueña con estudiar en el extranjero, conseguir una beca o participar en un programa internacional? Compártele Levely."
            >
              <a
                href={urlCompartirWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border-[1.5px] border-oscuro/55 bg-white px-4 text-[0.95rem] font-bold text-oscuro transition-[background-color,border-color] hover:border-oscuro hover:bg-optimiza"
              >
                Compartir por WhatsApp
                <span aria-hidden="true">↗</span>
                <span className="sr-only">(se abre en otra pestaña)</span>
              </a>
            </Paso>
          </ol>
        </section>

        <aside className="mt-10 grid grid-cols-1 items-center gap-5 rounded-2xl bg-white p-6 ring-1 ring-linea sm:p-8 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <h2 className="text-2xl leading-tight">
              ¿Buscas oportunidades para toda tu organización?
            </h2>
            <p className="mt-2 text-[0.95rem] text-oscuro/80">
              Creamos radares inteligentes personalizados para identificar
              becas, fondos, convocatorias y oportunidades estratégicas según
              las necesidades de cada organización.
            </p>
          </div>
          <Link
            to="/pro"
            className="group/org inline-flex min-h-11 items-center gap-2 font-bold underline underline-offset-4 lg:justify-self-end"
          >
            Conoce Levely para organizaciones
            <span
              aria-hidden="true"
              className="no-underline transition-transform duration-300 group-hover/org:translate-x-0.5"
            >
              →
            </span>
          </Link>
        </aside>
      </div>
    </>
  )
}
