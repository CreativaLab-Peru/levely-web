import { Seo } from "@/components/seo"

const COMPARTIR =
  "https://wa.me/?text=" +
  encodeURIComponent(
    "Me suscribí a Levely: cada domingo llegan becas full funded y oportunidades internacionales explicadas en español. Suscríbete gratis: https://www.joinlevely.com/?ref=whatsapp"
  )

/**
 * Destino de los formularios del boletín.
 * El prototipo además pregunta por intereses; eso llega al portar /gracias completa.
 */
export default function GraciasPage() {
  return (
    <>
      <Seo
        title="Revisa tu correo y confirma tu suscripción"
        description="Te enviamos un correo de confirmación para empezar a recibir el boletín de Levely."
        path="/gracias"
      />
      <div className="contenedor grid grid-cols-1 gap-14 py-14 lg:py-20">
        <section className="max-w-2xl">
          <h1 className="text-titulo">
            Revisa tu correo y <span className="marcador">confirma</span> tu
            suscripción
          </h1>
          <p className="mt-5 max-w-lg text-lg text-oscuro/85">
            Te enviamos un correo de confirmación. Si no lo ves en unos minutos,
            revisa Promociones o Spam y muévelo a tu bandeja principal.
          </p>

          <div className="mt-10 rounded-2xl bg-oscuro p-6 text-offwhite">
            <h2 className="mt-2 text-3xl">
              ¿Conoces a alguien que esté buscando becas?
            </h2>
            <a
              href={COMPARTIR}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-xl bg-offwhite px-5 font-bold text-oscuro hover:bg-optimiza"
            >
              Compartir por WhatsApp ↗
              <span className="sr-only">(se abre en otra pestaña)</span>
            </a>
          </div>
        </section>
      </div>
    </>
  )
}
