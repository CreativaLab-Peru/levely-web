import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  Globe2,
  Receipt,
  Smartphone,
  Plug,
  Search,
  FileCheck2,
  Rocket,
  LifeBuoy,
  Sparkles,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react"
import { ConsultingResultsMockup } from "@/pages/consultoria/components/consulting-results-mockup.tsx"
import { Seo } from "@/components/seo.tsx"

const CALENDLY_URL = "https://calendly.com/joinlevely/30min"

function CalendlyButton({
  children,
  size = "xl",
  className = "",
}: {
  children: React.ReactNode
  size?: "default" | "sm" | "lg" | "xl" | "icon"
  className?: string
}) {
  return (
    <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
      <Button
        size={size}
        className={`group cursor-pointer gap-2 bg-primary font-bold text-primary-foreground hover:bg-primary/95 ${className}`}
      >
        {children}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Button>
    </a>
  )
}

export default function ConsultoriaPage() {
  const services = [
    {
      icon: Globe2,
      title: "Presencia digital que convierte",
      description:
        "Tu página o plataforma web diseñada para que los visitantes se conviertan en clientes — rápida, moderna y lista para crecer contigo.",
    },
    {
      icon: Receipt,
      title: "Tu operación, en piloto automático",
      description:
        "Sistemas de facturación y gestión a la medida de tu negocio. Menos Excel, menos errores manuales, más tiempo para lo que importa.",
    },
    {
      icon: Smartphone,
      title: "Tu negocio en el bolsillo de tus clientes",
      description:
        "Aplicaciones móviles para iOS y Android que acercan tu marca a donde ya está tu audiencia — todos los días, en su mano.",
    },
    {
      icon: Plug,
      title: "Todas tus herramientas, conectadas",
      description:
        "Integramos lo que ya usas — pagos, CRM, WhatsApp, inventario — para que la información fluya sola, sin trabajo doble.",
    },
  ]

  const process = [
    {
      icon: Search,
      title: "Diagnóstico gratuito",
      description:
        "Entendemos tu negocio y dónde está la fricción. Sin costo, sin compromiso.",
    },
    {
      icon: FileCheck2,
      title: "Propuesta a tu medida",
      description:
        "Te mostramos exactamente qué construimos, en cuánto tiempo y qué resultado esperar.",
    },
    {
      icon: Rocket,
      title: "Desarrollo ágil",
      description:
        "Avances visibles cada semana — nunca esperas meses para ver algo funcionando.",
    },
    {
      icon: LifeBuoy,
      title: "Lanzamiento y soporte",
      description:
        "Te acompañamos después de lanzar, ajustando y mejorando con datos reales de uso.",
    },
  ]

  const differentiators = [
    {
      icon: Users,
      title: "Equipo senior, no aprendices",
      description:
        "Trabajas directo con quienes construyen, sin intermediarios ni cadenas de subcontratación.",
    },
    {
      icon: Zap,
      title: "Velocidad real",
      description: "Primeros resultados visibles en semanas, no en trimestres.",
    },
    {
      icon: ShieldCheck,
      title: "Todo es tuyo",
      description:
        "Código, datos y accesos quedan 100% en tu poder. Sin candados ni dependencia eterna de nosotros.",
    },
  ]

  return (
    <>
      <Seo
        title="Consultoría de software para tu negocio"
        description="Páginas web, sistemas de gestión, apps móviles e integraciones. Agenda un diagnóstico gratuito con Levely."
        path="/consultoria"
      />
      {/* Hero */}
      <section className="section-padding relative overflow-hidden bg-background">
        <div className="pointer-events-none absolute top-0 right-0 -z-10 h-[400px] w-[400px] rounded-full bg-primary/5 blur-[100px]" />
        <div className="pointer-events-none absolute bottom-0 left-0 -z-10 h-[400px] w-[400px] rounded-full bg-accent/5 blur-[100px]" />

        <div className="container-levely relative">
          <div className="mx-auto max-w-3xl space-y-6 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span className="text-[10px] font-bold tracking-wider text-primary uppercase">
                Consultoría Levely
              </span>
            </div>

            <h1 className="mx-auto max-w-3xl text-4xl leading-[1.1] font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Convertimos tu idea en un{" "}
              <span className="text-primary italic">sistema que trabaja</span>{" "}
              para ti.
            </h1>

            <p className="mx-auto max-w-xl text-lg leading-relaxed text-muted-foreground">
              Páginas web, sistemas de gestión, apps móviles e integraciones —
              construidos por un equipo senior que entiende de negocio, no solo
              de código.{" "}
              <strong className="font-semibold text-foreground">
                Agenda una llamada y te decimos exactamente qué necesitas.
              </strong>
            </p>

            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <CalendlyButton>Agenda tu diagnóstico gratuito</CalendlyButton>
            </div>
          </div>

          {/* Mockup */}
          <div className="mx-auto mt-16 w-full max-w-3xl">
            <ConsultingResultsMockup />
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section className="section-padding border-t border-border/40 bg-secondary/5">
        <div className="container-levely">
          <div className="mx-auto mb-16 max-w-2xl space-y-3 text-center">
            <span className="text-[10px] font-bold tracking-widest text-accent uppercase">
              Lo que construimos
            </span>
            <h2 className="text-3xl font-extrabold text-foreground sm:text-4xl">
              Todo lo que tu negocio necesita para operar sin fricción
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {services.map((service, idx) => {
              const Icon = service.icon
              return (
                <div
                  key={idx}
                  className="space-y-4 rounded-[2rem] border border-border/40 bg-card p-8 transition-all duration-300 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Proceso */}
      <section className="section-padding border-t border-border/40 bg-background">
        <div className="container-levely">
          <div className="mx-auto mb-16 max-w-2xl space-y-3 text-center">
            <span className="text-[10px] font-bold tracking-widest text-accent uppercase">
              Cómo trabajamos
            </span>
            <h2 className="text-3xl font-extrabold text-foreground sm:text-4xl">
              De la idea al lanzamiento, sin sorpresas
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, idx) => {
              const Icon = step.icon
              return (
                <div key={idx} className="relative space-y-4 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[11px] font-extrabold text-primary-foreground">
                    {idx + 1}
                  </div>
                  <h3 className="text-lg font-bold text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Diferenciadores */}
      <section className="section-padding border-t border-border/40 bg-secondary/5">
        <div className="container-levely">
          <div className="mx-auto mb-16 max-w-2xl space-y-3 text-center">
            <span className="text-[10px] font-bold tracking-widest text-accent uppercase">
              Por qué Levely
            </span>
            <h2 className="text-3xl font-extrabold text-foreground sm:text-4xl">
              No somos una agencia más
            </h2>
          </div>

          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-3">
            {differentiators.map((item, idx) => {
              const Icon = item.icon
              return (
                <div
                  key={idx}
                  className="space-y-4 rounded-[2rem] border border-border bg-card p-8 text-center shadow-sm transition-all duration-300 hover:shadow-lg"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="section-padding border-t border-border/40 bg-background text-center">
        <div className="container-levely">
          <div className="mx-auto max-w-2xl space-y-6">
            <h2 className="text-3xl font-extrabold text-foreground sm:text-4xl">
              ¿Listo para dejar de perder tiempo en tareas manuales?
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Cuéntanos qué necesitas en una llamada de 30 minutos, sin costo ni
              compromiso.
            </p>
            <div className="flex justify-center pt-2">
              <CalendlyButton size="xl">
                Agenda tu llamada gratuita
              </CalendlyButton>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
