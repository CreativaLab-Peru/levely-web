import { CheckCircle2, Clock, TrendingUp } from "lucide-react"

export function ConsultingResultsMockup() {
  const stats = [
    { value: "2–4", label: "semanas para tu primer entregable", icon: Clock },
    { value: "100%", label: "código y datos son tuyos", icon: CheckCircle2 },
    { value: "24/7", label: "tu sistema trabajando sin ti", icon: TrendingUp },
  ]

  const milestones = [
    { label: "Diagnóstico gratuito", pct: 100, done: true },
    { label: "Propuesta a medida", pct: 100, done: true },
    { label: "Desarrollo del sistema", pct: 65, done: false },
    { label: "Lanzamiento", pct: 0, done: false },
  ]

  return (
    <div className="relative space-y-6 overflow-hidden rounded-[2rem] border border-border bg-card p-6 shadow-2xl">
      <div className="pointer-events-none absolute top-0 right-0 -z-10 h-[200px] w-[200px] rounded-full bg-primary/5 blur-3xl" />

      {/* Title */}
      <div className="border-b border-border pb-3 text-[10px] font-bold tracking-widest text-muted-foreground/60 uppercase">
        Panel de proyecto — Cliente ejemplo
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <div
              key={idx}
              className="rounded-2xl border border-border/60 bg-primary/5 p-4 text-center"
            >
              <Icon className="mx-auto mb-2 h-4 w-4 text-primary" />
              <div className="text-2xl font-extrabold text-foreground">
                {stat.value}
              </div>
              <div className="mt-1 text-[10px] leading-snug font-bold tracking-wider text-muted-foreground uppercase">
                {stat.label}
              </div>
            </div>
          )
        })}
      </div>

      {/* Progreso del proyecto */}
      <div className="space-y-4 pt-2">
        {milestones.map((m, idx) => (
          <div key={idx} className="space-y-1.5">
            <div className="flex justify-between text-xs font-bold">
              <span className="flex items-center gap-1.5 tracking-wider text-muted-foreground uppercase">
                {m.done && (
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                )}
                {m.label}
              </span>
              <span
                className={
                  m.pct > 0 ? "text-primary" : "text-muted-foreground/50"
                }
              >
                {m.pct}%
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-border">
              <div
                className="h-full rounded-full bg-primary transition-all"
                style={{ width: `${m.pct}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
