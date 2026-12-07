import type { Oportunidad } from "../data/oportunidades"
import { TarjetaOportunidad } from "./tarjeta-oportunidad"

/** Grilla de tarjetas reutilizada por el explorador y por las páginas pilar
 *  (/becas, /becas/pregrado, /becas/posgrado, /maestrias-en-el-extranjero). */
export function RejillaOportunidades({
  oportunidades,
}: {
  oportunidades: Oportunidad[]
}) {
  return (
    <ul className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {oportunidades.map((oportunidad) => (
        <li key={oportunidad.id} className="entra flex">
          <TarjetaOportunidad oportunidad={oportunidad} />
        </li>
      ))}
    </ul>
  )
}
