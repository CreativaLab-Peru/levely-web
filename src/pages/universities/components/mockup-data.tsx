export function UniDashboardMockup() {
  const kpis = [
    {
      value: "87",
      label: "registradas de 100",
      color: "text-primary bg-primary/5",
    },
    { value: "68", label: "score promedio", color: "text-accent bg-accent/5" },
    {
      value: "42",
      label: "roadmaps activos",
      color: "text-primary/80 bg-primary/5",
    },
    { value: "18", label: "aplicaciones", color: "text-accent/80 bg-accent/5" },
  ]

  const progress = [
    { label: "Perfil completado", pct: 87, color: "bg-primary text-primary" },
    { label: "Roadmap activo", pct: 48, color: "bg-accent text-accent" },
    {
      label: "Postulación iniciada",
      pct: 21,
      color: "bg-primary/70 text-primary/70",
    },
  ]

  const students = [
    {
      name: "Valentina R.",
      score: 84,
      scoreColor: "text-primary",
      program: "Chevening",
      status: "Activa",
      badgeClass: "bg-primary/15 text-primary border border-primary/20",
    },
    {
      name: "Andrea M.",
      score: 76,
      scoreColor: "text-accent",
      program: "Fulbright",
      status: "Roadmap",
      badgeClass: "bg-accent/15 text-accent border border-accent/20",
    },
    {
      name: "Lucía T.",
      score: 48,
      scoreColor: "text-muted-foreground",
      program: "OEA",
      status: "Inactiva",
      badgeClass: "bg-muted text-muted-foreground border border-border",
    },
  ]

  return (
    <div className="relative space-y-6 overflow-hidden rounded-[2rem] border border-border bg-card p-6 shadow-2xl">
      <div className="pointer-events-none absolute top-0 right-0 -z-10 h-[200px] w-[200px] rounded-full bg-primary/5 blur-3xl" />

      {/* Title */}
      <div className="border-b border-border pb-3 text-[10px] font-bold tracking-widest text-muted-foreground/60 uppercase">
        Dashboard en vivo — Mujeres Digitales · Programa Mujer Global
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {kpis.map((kpi, idx) => (
          <div
            key={idx}
            className={`rounded-2xl border border-border/60 p-4 text-center ${kpi.color}`}
          >
            <div className="text-3xl font-extrabold">{kpi.value}</div>
            <div className="mt-1 text-[10px] leading-snug font-bold tracking-wider text-muted-foreground uppercase">
              {kpi.label}
            </div>
          </div>
        ))}
      </div>

      {/* Progress Bars */}
      <div className="space-y-4 pt-2">
        {progress.map((prog, idx) => (
          <div key={idx} className="space-y-1.5">
            <div className="flex justify-between text-xs font-bold">
              <span className="tracking-wider text-muted-foreground uppercase">
                {prog.label}
              </span>
              <span className={prog.color}>{prog.pct}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-border">
              <div
                className={`h-full rounded-full ${prog.color.split(" ")[0]}`}
                style={{ width: `${prog.pct}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Student Table */}
      <div className="overflow-hidden rounded-2xl border border-border/80 bg-background/50">
        {/* Table Head */}
        <div className="grid grid-cols-4 border-b border-border/60 bg-muted/40 p-3 text-[10px] font-extrabold tracking-widest text-muted-foreground/80 uppercase">
          <div>Nombre</div>
          <div className="text-center">Score</div>
          <div>Beca</div>
          <div className="text-right">Estado</div>
        </div>

        {/* Table Rows */}
        <div className="divide-y divide-border/60">
          {students.map((student, idx) => (
            <div
              key={idx}
              className="grid grid-cols-4 items-center p-4 text-xs font-semibold sm:text-sm"
            >
              <div className="text-foreground">{student.name}</div>
              <div className={`text-center font-bold ${student.scoreColor}`}>
                {student.score}
              </div>
              <div className="text-muted-foreground">{student.program}</div>
              <div className="text-right">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase ${student.badgeClass}`}
                >
                  {student.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
