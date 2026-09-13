import {
  BarChart3,
  Globe,
  FileText,
  Mic,
  Radio,
  Map,
  ArrowRight,
  Sparkles,
} from "lucide-react"
import { Link } from "react-router-dom"

const tools = [
  {
    title: "Score de CV",
    tagline: "Agente Score",
    description:
      "¿Cuánto vale tu CV para Chevening hoy? No un score genérico. Un score 0–100 específico para la beca que eliges — con las mejoras exactas que necesitas para subirlo.",
    icon: BarChart3,
    href: "/onboarding/talents",
  },
  {
    title: "Match de oportunidades",
    tagline: "Agente Match",
    description:
      "500+ oportunidades. Las tuyas están aquí. Becas, fellowships, pasantías y voluntariados ordenados por % de match con tu perfil real. Con y sin requisito de inglés.",
    icon: Globe,
    href: "/onboarding/talents",
  },
  {
    title: "CV Internacional",
    tagline: "CV Harvard & Europass",
    description:
      "Tu CV en formato Harvard o Europass en segundos. Olvida las horas editando formatos. Levely convierte tu CV al estándar internacional que pide cada oportunidad.",
    icon: FileText,
    href: "/onboarding/talents",
  },
  {
    title: "Simulador de entrevistas",
    tagline: "Feedback de Voz con IA",
    description:
      "Practica tu entrevista antes del día real. Un entrevistador IA con voz real hace las preguntas exactas que usa Chevening, Fulbright y DAAD. Feedback instantáneo.",
    icon: Mic,
    href: "/onboarding/talents",
  },
  {
    title: "Radar de oportunidades",
    tagline: "Monitoreo 24/7",
    description:
      "Las convocatorias del mundo en español, en tiempo real. El agente monitorea embajadas, ministerios y boletines en inglés, los traduce y los filtra por tu perfil.",
    icon: Radio,
    href: "/onboarding/talents",
  },
  {
    title: "Roadmap personalizado",
    tagline: "Plan hasta ganar",
    description:
      "Tu plan exacto hasta ganar. No tips genéricos. Un plan con fechas reales, pasos en orden y recordatorios — desde hoy hasta el día que envías tu postulación.",
    icon: Map,
    href: "/onboarding/talents",
  },
]

export function ToolsSection() {
  return (
    <section className="section-padding relative overflow-hidden bg-background">
      <div className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[140px]" />
      <div className="pointer-events-none absolute right-0 bottom-0 -z-10 h-[400px] w-[400px] rounded-full bg-accent/5 blur-[100px]" />

      <div className="px-6 sm:px-10 relative z-10">
        <div className="mx-auto mb-16 max-w-3xl text-center sm:mb-20">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[0.5px] border-primary/20 bg-primary/10 px-4 py-2 backdrop-blur-sm">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-xs font-bold tracking-wider text-primary uppercase">
              Nuestros Copilotos con IA
            </span>
          </div>

          <h2 className="text-4xl leading-[1.1] font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Todo lo que necesitas para <br />
            <span className="text-primary">conquistar el mundo.</span>
          </h2>

          <p className="mt-6 text-xl leading-relaxed text-muted-foreground">
            Seis agentes de inteligencia artificial especializados que analizan
            tu perfil, identifican brechas, encuentran becas compatibles y te
            preparan en cada paso.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool, idx) => (
            <div
              key={idx}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-border/40 bg-card/60 p-8 shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-accent/40 hover:shadow-2xl"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div>
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                  <tool.icon className="h-6 w-6 stroke-[2]" />
                </div>

                <span className="mb-2 block text-xs font-bold tracking-widest uppercase">
                  {tool.tagline}
                </span>

                <h3 className="mb-3 text-2xl font-bold tracking-tight text-foreground">
                  {tool.title}
                </h3>

                <p className="text-base leading-relaxed text-muted-foreground">
                  {tool.description}
                </p>
              </div>

              <Link
                to={tool.href}
                className="mt-8 inline-flex items-center gap-1.5 text-sm font-bold text-primary transition-colors duration-300 group-hover:text-accent"
              >
                Probar herramienta
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}