import { useState } from "react"
import { cn } from "@/lib/utils"
import { grupos, type Faceta, type Opcion } from "../data/filtros"

const BOTON_BASE = "tag tag-md tag-boton shrink-0"
const ENCENDIDO = "text-oscuro [--tag-bg:var(--color-azul)]"
const APAGADO =
  "tag-borde font-medium text-oscuro [--tag-bg:var(--color-offwhite)] [--tag-borde:color-mix(in_srgb,var(--color-oscuro)_55%,transparent)]"

function BotonFiltro({
  opcion,
  activo,
  onClick,
}: {
  opcion: Opcion
  activo: boolean
  onClick: () => void
}) {
  const Icono = opcion.icono
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={activo}
      className={cn(
        BOTON_BASE,
        activo ? ENCENDIDO : APAGADO,
        Icono && "!pl-1.5"
      )}
    >
      {Icono ? (
        <span
          aria-hidden="true"
          className="tag !size-7 shrink-0 justify-center !p-0 text-oscuro"
          style={{ ["--tag-bg" as string]: opcion.colorIcono }}
        >
          <Icono />
        </span>
      ) : (
        activo && <span aria-hidden="true">✓</span>
      )}
      {opcion.etiqueta}
    </button>
  )
}

function Grupo({
  etiqueta,
  opciones,
  valor,
  desliza,
  onElegir,
}: {
  etiqueta: string
  opciones: Opcion[]
  valor?: string
  desliza?: boolean
  onElegir: (valor: string) => void
}) {
  return (
    <div
      role="group"
      aria-label={etiqueta}
      className="grid min-w-0 grid-cols-1 gap-2 sm:grid-cols-[8.5rem_1fr] sm:items-start"
    >
      <span className="text-sm font-bold sm:pt-3">{etiqueta}</span>
      <div
        className={cn(
          "flex gap-x-2 gap-y-1",
          desliza
            ? "-mx-4 [scrollbar-width:none] overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
            : "flex-wrap"
        )}
      >
        {opciones.map((opcion) => (
          <BotonFiltro
            key={opcion.valor}
            opcion={opcion}
            activo={valor === opcion.valor}
            onClick={() => onElegir(opcion.valor)}
          />
        ))}
      </div>
    </div>
  )
}

export function FiltrosExplorador({
  filtros,
  activos,
  onElegir,
  buscador = false,
  onBuscar,
}: {
  filtros: Partial<Record<Faceta, string>> & { q?: string }
  activos: number
  onElegir: (faceta: Faceta, valor: string) => void
  /** Solo /oportunidades trae el campo de texto; la home filtra por facetas. */
  buscador?: boolean
  onBuscar?: (texto: string) => void
}) {
  const [abierto, setAbierto] = useState(false)
  const principales = grupos.filter((grupo) => !grupo.secundario)
  const secundarios = grupos.filter((grupo) => grupo.secundario)

  return (
    <>
      <button
        type="button"
        onClick={() => setAbierto((previo) => !previo)}
        aria-expanded={abierto}
        aria-controls="panel-filtros"
        className="mb-3 inline-flex min-h-12 w-full items-center justify-between rounded-xl border-[1.5px] border-oscuro px-4 font-bold sm:hidden"
      >
        <span>
          Filtros
          <span className="ml-2 rounded-md bg-azul px-1.5 py-0.5 text-sm">
            {activos}
          </span>
        </span>
        <span
          aria-hidden="true"
          className={cn("transition-transform", abierto && "rotate-180")}
        >
          ▾
        </span>
      </button>

      <div
        id="panel-filtros"
        className={cn(
          "gap-5 border-y border-linea py-6 sm:grid",
          abierto ? "grid" : "hidden"
        )}
      >
        {buscador && (
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-[8.5rem_1fr] sm:items-center">
            <label htmlFor="buscar" className="text-sm font-bold">
              Buscar
            </label>
            <input
              id="buscar"
              type="search"
              value={filtros.q ?? ""}
              onChange={(evento) => onBuscar?.(evento.target.value)}
              placeholder="Ej. Chevening, maestría, Japón…"
              className="min-h-12 w-full rounded-xl border-[1.5px] border-oscuro/55 bg-white px-4 placeholder:text-oscuro/70"
            />
          </div>
        )}

        {principales.map((grupo) => (
          <Grupo
            key={grupo.faceta}
            etiqueta={grupo.etiqueta}
            opciones={grupo.opciones}
            valor={filtros[grupo.faceta]}
            desliza={grupo.desliza}
            onElegir={(valor) => onElegir(grupo.faceta, valor)}
          />
        ))}

        <details className="group sm:col-span-full">
          <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 text-sm font-bold [&::-webkit-details-marker]:hidden">
            Más filtros
            <span
              aria-hidden="true"
              className="transition-transform group-open:rotate-180"
            >
              ▾
            </span>
          </summary>
          <div className="mt-3 grid gap-5">
            {secundarios.map((grupo) => (
              <Grupo
                key={grupo.faceta}
                etiqueta={grupo.etiqueta}
                opciones={grupo.opciones}
                valor={filtros[grupo.faceta]}
                desliza={grupo.desliza}
                onElegir={(valor) => onElegir(grupo.faceta, valor)}
              />
            ))}
          </div>
        </details>
      </div>
    </>
  )
}
