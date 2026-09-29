import { useState, type FormEvent, type ReactNode } from "react"
import { CalendarDays, MessageCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import { RadarArrow, RadarButton } from "./radar-button"

const WHATSAPP_NUMBER = "51997029770" // ← cambia solo esto

export type RadarProfile = "profesional" | "organizacion"

export type RadarQuoteRequest = {
  profile: RadarProfile
  name: string
  email: string
  organization?: string
  need: string
  message?: string
}

type Status = "idle" | "submitting" | "success" | "error"

const PROFILES: { id: RadarProfile; label: string }[] = [
  { id: "profesional", label: "Soy profesional" },
  { id: "organizacion", label: "Soy una organización" },
]

const PROFILE_LABELS: Record<RadarProfile, string> = {
  profesional: "Profesional",
  organizacion: "Organización",
}

function buildWhatsAppUrl(request: RadarQuoteRequest) {
  const lines = [
    "Hola, quiero cotizar mi Radar de Oportunidades.",
    "",
    `Perfil: ${PROFILE_LABELS[request.profile]}`,
    `Nombre: ${request.name}`,
    `Correo: ${request.email}`,
    request.organization && `Organización: ${request.organization}`,
    `Necesito monitorear: ${request.need}`,
    request.message && `Detalle: ${request.message}`,
  ].filter((line): line is string => typeof line === "string")

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`
}

const NEEDS = [
  "Becas de maestría y doctorado",
  "Fellowships de liderazgo internacional",
  "Pasantías y voluntariados financiados",
  "Fondos y convocatorias de financiamiento",
  "Oportunidades laborales internacionales",
  "Licitaciones y contratos públicos",
  "Varios de los anteriores",
]

// TODO: mover a una constante compartida; hoy está duplicada en ConsultoriaPage y ParaUniversidades.
const CALENDLY_URL = "https://calendly.com/joinlevely/30min"
const CONTACT_EMAIL = "contacto@joinlevely.com"

const cardClass =
  "rounded-2xl border bg-primary/20 bg-white/5 p-8 lg:sticky lg:top-20"

const fieldClass =
  "w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-[13px] outline-none transition-colors placeholder:focus:bg-primary/40 focus:ring-2 focus:ring-radar-green/20"

// El <label> envuelve al control: asociación implícita, sin ids que mantener.
function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[10px] font-semibold ">
        {label}
      </span>
      {children}
    </label>
  )
}

type RadarQuoteFormProps = {
  profile: RadarProfile
  onProfileChange: (profile: RadarProfile) => void
  /**
   * Envía la solicitud a tu backend/CRM. Si lanza un error, el formulario lo muestra.
   * Sin esta prop el formulario solo simula el envío (igual que el HTML original).
   */
  onSubmit?: (request: RadarQuoteRequest) => Promise<void> | void
}

export function RadarQuoteForm({
  profile,
  onProfileChange,
  onSubmit,
}: RadarQuoteFormProps) {
  const [status, setStatus] = useState<Status>("idle")
  const isOrganization = profile === "organizacion"
  const [whatsAppUrl, setWhatsAppUrl] = useState("")

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const text = (key: string) => String(data.get(key) ?? "").trim()

    const request: RadarQuoteRequest = {
      profile,
      name: text("name"),
      email: text("email"),
      organization: isOrganization
        ? text("organization") || undefined
        : undefined,
      need: text("need"),
      message: text("message") || undefined,
    }

    setStatus("submitting")
    try {
      const url = buildWhatsAppUrl(request)
      // Debe ir antes de cualquier await; así el navegador no bloquea la ventana.
      window.open(url, "_blank", "noopener,noreferrer")
      setWhatsAppUrl(url)
      await onSubmit?.(request)
      setStatus("success")
    } catch {
      setStatus("error")
    }
  }

  if (status === "success") {
    return (
      <div className={cardClass}>
        <div role="status" className="py-8 text-center">
          <MessageCircle className="mx-auto mb-3.5 h-11 w-11 text-primary" />
          <p className="font-radar-display mb-2 text-[22px]">
            Casi listo: envía tu mensaje
          </p>
          <p className="text-radar-gray text-[13px] leading-relaxed">
            Abrimos WhatsApp con tu solicitud ya escrita. Presiona enviar para
            que llegue a nuestro equipo y te respondemos en menos de 24 horas
            hábiles.
          </p>
          <a
            href={whatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-[13px] font-semibold text-primary underline"
          >
            ¿No se abrió? Abrir WhatsApp
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className={cardClass}>
      <h3 className="font-radar-display mb-1.5 text-[22px] ">
        Solicitar cotización
      </h3>
      <p className="mb-6 text-[13px] leading-relaxed">
        Cuéntanos tu perfil. Te respondemos en menos de 24 horas hábiles.
      </p>

      <div className="mb-5 flex gap-1 rounded-xl border border-white/10 bg-white/5 p-1">
        {PROFILES.map(({ id, label }) => {
          const active = profile === id
          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              onClick={() => onProfileChange(id)}
              className={cn(
                "flex-1 cursor-pointer rounded-lg px-3 py-2 text-xs font-semibold transition-colors",
                active
                  ? "bg-primary text-secondary"
                  : ""
              )}
            >
              {label}
            </button>
          )
        })}
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div className="grid gap-2.5 sm:grid-cols-2">
          <Field label="Nombre">
            <input
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Tu nombre"
              className={fieldClass}
            />
          </Field>
          <Field label="Correo">
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="correo@email.com"
              className={fieldClass}
            />
          </Field>
        </div>

        {isOrganization && (
          <Field label="Nombre de tu organización">
            <input
              name="organization"
              type="text"
              autoComplete="organization"
              placeholder="Consultora, ONG, incubadora..."
              className={fieldClass}
            />
          </Field>
        )}

        <Field label="¿Qué necesitas monitorear?">
          <select
            name="need"
            required
            defaultValue=""
            className={cn(fieldClass, "[&>option]:bg-radar-surface")}
          >
            <option value="" disabled>
              Selecciona
            </option>
            {NEEDS.map((need) => (
              <option key={need} value={need}>
                {need}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Cuéntanos más (opcional)">
          <textarea
            name="message"
            rows={3}
            placeholder="¿Para qué lo usarías? ¿Para cuántas personas? ¿Tienes urgencia?"
            className={cn(fieldClass, "min-h-20 resize-y")}
          />
        </Field>

        <div className="pt-1.5">
          <RadarButton
            type="submit"
            size="lg"
            className="w-full text-[15px]"
            disabled={status === "submitting"}
          >
            {status === "submitting" ? (
              "Enviando…"
            ) : (
              <>
                Solicitar cotización <RadarArrow />
              </>
            )}
          </RadarButton>

          {status === "error" && (
            <p
              role="alert"
              className="mt-2 text-center text-xs"
            >
              No pudimos enviar tu solicitud. Inténtalo de nuevo o escríbenos a{" "}
              {CONTACT_EMAIL}.
            </p>
          )}

          <p className="mt-2 text-center text-[10px]">
            Sin compromiso · Te respondemos en &lt;24h hábiles
          </p>
        </div>
      </form>

      <div className="my-4 flex items-center gap-2.5 text-[10px]">
        <span className="h-px flex-1" />
        <span className="whitespace-nowrap text-primary">o agenda directamente</span>
        <span className="h-px flex-1" />
      </div>

      <RadarButton
        tone="outline"
        size="lg"
        className="w-full text-[13px]"
      >
        <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className={"flex items-center gap-2 text-primary"}>
          <CalendarDays className="h-4 w-4" />
          Agendar sesión en Calendly (30 min)
        </a>
      </RadarButton>

      <p className="mt-3 text-center text-[11px] ">
        Contacto directo:{" "}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="transition-colors "
        >
          {CONTACT_EMAIL}
        </a>
      </p>
    </div>
  )
}
