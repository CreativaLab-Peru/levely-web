import { useState, type MouseEvent, type ReactNode } from "react"
import {
  ArrowDown,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Phone,
  Rocket,
  Settings,
  Sprout,
  Target,
  Unlock,
  User,
  type LucideIcon,
} from "lucide-react"
import { Seo } from "@/components/seo.tsx"
import {
  RadarArrow,
  RadarButton,
} from "@/pages/radar/components/radar-button.tsx"
import {
  RadarQuoteForm,
  type RadarProfile,
} from "@/pages/radar/components/radar-quote-form.tsx"
import radarImg from "@/assets/radar.png"

type Audience = {
  icon: LucideIcon
  profile: RadarProfile
  title: string
  description: string
  uses: string[]
  cta: string
}

type Step = {
  icon: LucideIcon
  label: string
  title: string
  description: string
  tone: string
}

type Benefit = {
  icon: LucideIcon
  title: string
  description: string
  tone: string
}

const AUDIENCES: Audience[] = [
  {
    icon: User,
    profile: "profesional",
    title: "Profesionales e investigadores",
    description:
      "Tu Radar personal filtrado por tu área, país e intereses. Solo llega lo que es relevante para ti — nada más.",
    uses: [
      "Becas de maestría y doctorado",
      "Fellowships de liderazgo internacional",
      "Pasantías y voluntariados financiados",
      "Alertas cuando cierra una beca compatible",
    ],
    cta: "Cotizar mi Radar personal",
  },
  {
    icon: Sprout,
    profile: "organizacion",
    title: "ONGs e instituciones sociales",
    description:
      "Becas, voluntariados financiados y fondos de cooperación para tus beneficiarios — entregados categorizados cada mañana sin esfuerzo de tu equipo.",
    uses: [
      "Fondos de cooperación internacional",
      "Becas para tu comunidad o beneficiarios",
      "Oportunidades laborales internacionales",
      "Convocatorias APCI, ODS y embajadas",
    ],
    cta: "Cotizar Radar para mi ONG",
  },
  {
    icon: Rocket,
    profile: "organizacion",
    title: "Consultoras e incubadoras",
    description:
      "Fondos, concursos y convocatorias para toda tu cartera de clientes — monitoreados en 40+ fuentes y entregados cada mañana listos para presentar.",
    uses: [
      "Fondos BID Lab, GIZ, UE y embajadas",
      "Premios y concursos para startups",
      "Aceleradoras y programas internacionales",
      "Categorizado por cliente o sector",
    ],
    cta: "Cotizar Radar para mi organización",
  },
]

// `tone` lleva clases completas (borde + color del icono) para que Tailwind las detecte.
const STEPS: Step[] = [
  {
    icon: ClipboardList,
    label: "PASO 1",
    title: "Completas el formulario",
    description: "Nos cuentas qué necesitas monitorear y para quién.",
    tone: "border-radar-green/30 text-radar-green",
  },
  {
    icon: Phone,
    label: "PASO 2",
    title: "Sesión de 30 minutos",
    description:
      "Definimos fuentes, filtros, categorías y formato de entrega exacto.",
    tone: "border-radar-blue/30 text-radar-blue",
  },
  {
    icon: Settings,
    label: "PASO 3",
    title: "Configuramos tu Radar",
    description:
      "El agente queda listo en 7 días. Revisamos el primer correo contigo.",
    tone: "border-radar-amber/30 text-radar-amber",
  },
  {
    icon: CheckCircle2,
    label: "RESULTADO",
    title: "Tu Radar, todos los días",
    description:
      "A las 7am llegan las oportunidades del día. Solo actuar — sin buscar.",
    tone: "border-radar-green/40 bg-primary/5 text-radar-green",
  },
]

const BENEFITS: Benefit[] = [
  {
    icon: Target,
    title: "100% personalizado",
    description:
      "Las fuentes, los filtros y las categorías son tuyas. No es un producto genérico.",
    tone: "bg-primary/10 text-radar-green",
  },
  {
    icon: CalendarDays,
    title: "Sesión de alineación incluida",
    description:
      "30 minutos para entender exactamente qué necesitas antes de empezar.",
    tone: "bg-radar-blue/10 text-radar-blue",
  },
  {
    icon: Unlock,
    title: "Sin contrato mínimo",
    description:
      "Cancelable cuando quieras con 7 días de aviso. Sin letra pequeña.",
    tone: "bg-radar-amber/10 text-radar-amber",
  },
]

const PROOFS = [
  { value: "40+", label: "fuentes monitoreadas por cliente" },
  { value: "10 días", label: "de implementación completa" },
  { value: "Diario", label: "correo automático a las 7am" },
  { value: "100%", label: "configurado para tu sector" },
]

function scrollToId(id: string) {
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" })
}

// Mantiene el href="#..." (accesible, copiable) pero con scroll suave.
function handleAnchorClick(event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault()
  scrollToId(event.currentTarget.hash.slice(1))
}

function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: ReactNode
  description?: string
}) {
  return (
    <header>
      <span className="text-radar-green mb-3.5 block text-[11px] font-semibold tracking-wider">
        {eyebrow}
      </span>
      <h2 className="font-radar-display text-3xl leading-[1.1] md:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-lg text-base leading-7 ">
          {description}
        </p>
      )}
    </header>
  )
}

export default function RadarCompaniesPage() {
  // El perfil vive aquí porque lo controlan dos lugares: las tarjetas de "Para quién" y el formulario.
  const [profile, setProfile] = useState<RadarProfile>("profesional")

  function openQuote(next: RadarProfile) {
    setProfile(next)
    scrollToId("cotizar")
  }

  return (
    <div className="font-radar-sans antialiased">
      <Seo
        title="Radar de Oportunidades: becas, fondos y convocatorias en tu correo"
        description="Recibe cada mañana becas, fellowships, fondos y pasantías internacionales filtradas para ti o tu organización. Cotiza tu Radar con Levely."
        path="/radar"
      />

      {/* Hero */}
      <section className="section-padding relative isolate overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-primary/5 blur-[100px]"
        />
        <div
          aria-hidden
          className="bg-radar-blue/5 pointer-events-none absolute right-[10%] bottom-0 -z-10 h-80 w-80 rounded-full blur-[100px]"
        />

        <div className="container-levely relative">
          <div className="mx-auto max-w-3xl space-y-6 text-center">
            <div className="border-radar-green/20 text-radar-green inline-flex items-center gap-2 rounded-full border bg-primary/5 px-4 py-1.5 text-[11px] font-semibold">
              <span className="h-1.5 w-1.5 rounded-full bg-primary motion-safe:animate-pulse" />
              Radar de Oportunidades · Levely
            </div>

            <h1 className="font-radar-display mx-auto max-w-3xl text-4xl leading-[1.08] md:text-5xl lg:text-6xl">
              Las oportunidades que necesitas,
              <br className="hidden sm:block" />{" "}
              <span className="text-radar-green">directo a tu correo.</span>
            </h1>

            <p className="mx-auto max-w-xl text-base leading-relaxed md:text-lg">
              Cada mañana escaneamos más de 100 fuentes internacionales y
              entregamos las oportunidades del día — ordenadas, categorizadas y
              listas para actuar.
            </p>

            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <RadarButton size="xl">
                <a
                  href="#cotizar"
                  onClick={handleAnchorClick}
                  className={"flex items-center justify-center gap-2"}
                >
                  Cotizar mi Radar <RadarArrow />
                </a>
              </RadarButton>
              <RadarButton tone="ghost" size="xl">
                <a
                  href="#como"
                  onClick={handleAnchorClick}
                  className={
                    "flex items-center justify-center gap-2 text-primary"
                  }
                >
                  Ver cómo funciona <ArrowDown className="h-4 w-4" />
                </a>
              </RadarButton>
            </div>
          </div>

          <div className="mt-16">
            <div
              style={{
                padding: "0 clamp(20px,5vw,56px) clamp(48px,6vw,72px)",
                maxWidth: "1100px",
                margin: "0 auto",
              }}
            >
              <img
                src={radarImg}
                alt="Ejemplo del correo del Radar de Becas con oportunidades del día"
                loading="lazy"
                style={{
                  width: "100%",
                  height: "auto",
                  display: "block",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Para quién */}
      <section className="section-padding bg-radar-surface">
        <div className="container-levely">
          <SectionHeader
            eyebrow="Para quién es"
            title="Un Radar para ti, o para toda tu organización."
            description="El mismo sistema, configurado según lo que necesitas rastrear. Cotizamos juntos en 30 minutos."
          />

          <div className="mt-12 grid gap-3.5 lg:grid-cols-3">
            {AUDIENCES.map((audience) => {
              const Icon = audience.icon
              return (
                <article
                  key={audience.title}
                  className="hover:border-radar-green/20 flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div className="border-radar-green/20 text-radar-green mb-4 flex h-12 w-12 items-center justify-center rounded-xl border bg-primary/10">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-radar-display mb-2.5 text-xl leading-tight">
                    {audience.title}
                  </h3>
                  <p className="mb-4 flex-1 text-[13px] leading-[1.7]">
                    {audience.description}
                  </p>
                  <ul className="mb-5 space-y-1.5">
                    {audience.uses.map((use) => (
                      <li key={use} className="flex gap-2 text-xs leading-snug">
                        <span
                          aria-hidden
                          className="text-radar-green mt-0.5 shrink-0 text-[10px]"
                        >
                          →
                        </span>
                        {use}
                      </li>
                    ))}
                  </ul>
                  <RadarButton
                    size="lg"
                    className="w-full text-xs"
                    onClick={() => openQuote(audience.profile)}
                  >
                    {audience.cta} <RadarArrow />
                  </RadarButton>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section id="como" className="section-padding scroll-mt-20">
        <div className="container-levely">
          <SectionHeader
            eyebrow="El proceso"
            title={
              <>
                De la cotización a tu primer correo
                <br className="hidden sm:block" /> en menos de 10 días.
              </>
            }
          />

          <ol className="relative mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {/* Línea conectora entre los pasos, solo en escritorio */}
            <div
              aria-hidden
              className="absolute top-6 right-[12%] left-[12%] hidden h-px bg-[linear-gradient(90deg,transparent,rgba(210,255,125,0.2),rgba(86,135,255,0.2),transparent)] lg:block"
            />
            {STEPS.map((step) => {
              const Icon = step.icon
              return (
                <li
                  key={step.label}
                  className="relative flex flex-col items-center px-4 text-center"
                >
                  <div
                    className={`relative z-10 mb-4 flex h-12 w-12 items-center justify-center rounded-full border ${step.tone}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="text-radar-gray mb-1.5 text-[10px] font-semibold tracking-wider">
                    {step.label}
                  </div>
                  <h3 className="mb-1.5 text-[13px] leading-snug font-semibold">
                    {step.title}
                  </h3>
                  <p className="text-xs leading-relaxed">{step.description}</p>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      {/* Cotizar */}
      <section
        id="cotizar"
        className="section-padding border-radar-green/10 scroll-mt-20 border-t bg-primary/5"
      >
        <div className="container-levely">
          <div className="mx-auto grid max-w-[1100px] items-start gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <SectionHeader
                eyebrow="Cotizar"
                title={
                  <>
                    Configura tu Radar.
                    <br className="hidden sm:block" /> Cotizamos sin compromiso.
                  </>
                }
                description="Cuéntanos qué necesitas y te respondemos con una propuesta en menos de 24 horas. La sesión de alineación es gratuita."
              />

              <ul className="mt-8 space-y-5">
                {BENEFITS.map((benefit) => {
                  const Icon = benefit.icon
                  return (
                    <li
                      key={benefit.title}
                      className="flex items-start gap-3.5"
                    >
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] ${benefit.tone}`}
                      >
                        <Icon className="h-[18px] w-[18px]" />
                      </div>
                      <div>
                        <h3 className="mb-1 text-sm font-semibold">
                          {benefit.title}
                        </h3>
                        <p className="text-[13px] leading-relaxed">
                          {benefit.description}
                        </p>
                      </div>
                    </li>
                  )
                })}
              </ul>

              <div className="mt-8 grid gap-2.5 sm:grid-cols-2">
                {PROOFS.map((proof) => (
                  <div
                    key={proof.label}
                    className="rounded-[10px] border border-white/10 bg-white/5 p-3.5"
                  >
                    <div className="font-radar-display text-radar-green mb-0.5 text-[26px]">
                      {proof.value}
                    </div>
                    <div className="text-[11px] leading-snug">
                      {proof.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Conectar aquí el envío real: onSubmit={(request) => api.post("/radar/quotes", request)} */}
            <RadarQuoteForm profile={profile} onProfileChange={setProfile} />
          </div>
        </div>
      </section>
    </div>
  )
}
