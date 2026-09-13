import { Button } from "@/components/ui/button"
import {
  GraduationCap,
  ArrowRight,
  Link as LinkIcon,
  BarChart3,
  FileText,
  Target,
  Check,
} from "lucide-react"
import { UniDashboardMockup } from "@/pages/universities/components/mockup-data.tsx"
import { Seo } from "@/components/seo.tsx"

export default function ParaUniversidades() {
  const features = [
    {
      icon: LinkIcon,
      title: "Link exclusivo de acceso",
      description:
        "joinlevely.com/join/tu-universidad — tus estudiantes acceden en un clic. Sin integración técnica. Activo en 48h.",
    },
    {
      icon: BarChart3,
      title: "Dashboard en tiempo real",
      description:
        "Score promedio, progreso por etapa, aplicaciones iniciadas. Semáforo verde/naranja para saber a quién apoyar.",
    },
    {
      icon: FileText,
      title: "Reporte PDF para acreditación",
      description:
        "PDF mensual listo para tu rectorado, SUNEDU o donantes. Datos de impacto medible sin trabajo extra.",
    },
    {
      icon: Target,
      title: "Workshop de activación",
      description:
        "Levely hace un taller online de 45 min con tus estudiantes. Resultado: 80%+ de activación. Tú solo convocas.",
    },
  ]

  const plans = [
    {
      name: "Piloto gratuito",
      price: "S/0",
      per: "1 mes · sin compromiso",
      users: "Hasta 50 miembros",
      feats: ["Link exclusivo", "Dashboard básico", "Workshop activación"],
      cta: "El primer mes es gratis",
      featured: false,
    },
    {
      name: "Comunidad Pro",
      price: "S/599",
      per: "/mes · mín. 6 meses",
      users: "Hasta 150 miembros",
      feats: [
        "Dashboard completo",
        "Reporte PDF mensual",
        "Perfil de Potencial",
        "Soporte directo",
      ],
      cta: "Activar ahora",
      featured: true,
    },
    {
      name: "Enterprise",
      price: "A conversar",
      per: "150+ miembros",
      users: "Ilimitado",
      feats: [
        "White-label",
        "Simulador entrevistas",
        "Capacitación equipo",
        "SLA garantizado",
      ],
      cta: "Hablar con Levely",
      featured: false,
    },
  ]

  const badges = [
    "Mujeres Digitales",
    "AIESEC Perú",
    "Embajada Británica",
    "Paqarina Wasi — UNSAAC",
    "Data Science Perú",
  ]

  return (
    <>
      <Seo
        title="Levely para universidades e instituciones"
        description="Dashboard en tiempo real de becas internacionales para tu oficina de movilidad estudiantil. Activo en 48h."
        path="/universidades"
      />
      {/* Hero & Interactive Preview */}
      <section className="section-padding relative overflow-hidden bg-background">
        {/* Luces decorativas */}
        <div className="pointer-events-none absolute top-0 right-0 -z-10 h-[400px] w-[400px] rounded-full bg-primary/5 blur-[100px]" />
        <div className="pointer-events-none absolute bottom-0 left-0 -z-10 h-[400px] w-[400px] rounded-full bg-accent/5 blur-[100px]" />

        <div className="container-levely relative">
          <div className="mx-auto max-w-3xl space-y-6 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5">
              <GraduationCap className="h-3.5 w-3.5 text-primary" />
              <span className="text-[10px] font-bold tracking-wider text-primary uppercase">
                Levely para instituciones
              </span>
            </div>

            <h1 className="mx-auto max-w-3xl text-4xl leading-[1.1] font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Centraliza la movilidad <br />
              internacional de tus <br />
              <span className="font-italic text-primary italic">
                estudiantes.
              </span>
            </h1>

            <p className="mx-auto max-w-xl text-lg leading-relaxed text-muted-foreground">
              Levely da a tu oficina de becas datos en tiempo real de cuántos
              estudiantes están listos, cuáles necesitan apoyo y cuántas
              postulaciones van en curso —{" "}
              <strong className="font-semibold text-foreground">
                sin trabajo adicional de tu equipo.
              </strong>
            </p>

            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <a
                href="https://calendly.com/joinlevely/30min"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="xl"
                  className="group cursor-pointer gap-2 bg-primary font-bold text-primary-foreground hover:bg-primary/95"
                >
                  El primer mes es gratis
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </a>
            </div>
          </div>

          {/* Centered bottom dashboard mockup card */}
          <div className="mx-auto mt-16 w-full max-w-3xl">
            <UniDashboardMockup />
          </div>
        </div>
      </section>

      {/* Features Card Grid */}
      <section className="section-padding border-t border-border/40 bg-secondary/5">
        <div className="container-levely">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {features.map((feat, idx) => {
              const Icon = feat.icon
              return (
                <div
                  key={idx}
                  className="space-y-4 rounded-[2rem] border border-border/40 bg-card p-8 transition-all duration-300 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">
                    {feat.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {feat.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* B2B Plans Grid */}
      <section className="section-padding border-t border-border/40 bg-background">
        <div className="container-levely space-y-12">
          <div className="mx-auto max-w-2xl space-y-3 text-center">
            <span className="text-[10px] font-bold tracking-widest text-accent uppercase">
              Planes para organizaciones
            </span>
            <h2 className="text-3xl font-extrabold text-foreground">
              Elige la escala para tu comunidad
            </h2>
          </div>

          <div className="mx-auto grid max-w-5xl grid-cols-1 items-stretch gap-8 md:grid-cols-3">
            {plans.map((plan, idx) => (
              <div
                key={idx}
                className={`relative flex flex-col justify-between rounded-[2.5rem] border bg-card p-8 transition-all duration-300 ${
                  plan.featured
                    ? "scale-105 border-primary shadow-xl"
                    : "border-border shadow-md hover:border-primary/40"
                }`}
              >
                {plan.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-[10px] font-extrabold tracking-widest text-primary-foreground uppercase">
                    ⭐ Más popular
                  </div>
                )}

                <div className="space-y-6">
                  <div>
                    <h4 className="text-sm font-bold tracking-wider text-muted-foreground uppercase">
                      {plan.name}
                    </h4>
                    <div className="mt-2 flex items-baseline gap-1.5">
                      <span
                        className={`text-4xl font-extrabold ${plan.featured ? "text-primary" : "text-foreground"}`}
                      >
                        {plan.price}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {plan.per}
                    </p>
                    <p className="mt-2 text-xs font-semibold text-foreground/80">
                      {plan.users}
                    </p>
                  </div>

                  <div className="h-px bg-border/60" />

                  <ul className="space-y-3">
                    {plan.feats.map((feat, fidx) => (
                      <li
                        key={fidx}
                        className="flex items-center gap-2 text-xs text-muted-foreground sm:text-sm"
                      >
                        <Check className="h-4 w-4 flex-shrink-0 text-primary" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8">
                  <a
                    href="https://calendly.com/joinlevely/30min"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full"
                  >
                    <Button
                      size="lg"
                      className={`w-full font-bold ${
                        plan.featured
                          ? "bg-primary text-primary-foreground hover:bg-primary/95"
                          : "border border-border bg-secondary/40 text-foreground hover:bg-secondary/80"
                      }`}
                    >
                      {plan.cta}
                    </Button>
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mx-auto max-w-2xl pt-4 text-center text-xs leading-relaxed text-muted-foreground/80">
            Coach externo: $500–$2,000/alumno · 150 alumnos = $300K USD · Levely
            Pro = $1,950/año ·{" "}
            <strong className="font-semibold text-foreground">
              75x más barato
            </strong>
          </div>
        </div>
      </section>

      {/* Footer badges */}
      <section className="section-padding border-t border-border/40 bg-secondary/5 text-center">
        <div className="container-levely space-y-6">
          <span className="text-[10px] font-bold tracking-widest text-muted-foreground/60 uppercase">
            Instituciones que confían en Levely
          </span>
          <div className="flex flex-wrap justify-center gap-3">
            {badges.map((badge, idx) => (
              <span
                key={idx}
                className="rounded-full border border-border bg-card px-4 py-2 text-xs font-bold text-muted-foreground/80 shadow-sm sm:text-sm"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
