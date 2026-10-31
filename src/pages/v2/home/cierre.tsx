import { FormCorreo } from "@/components/v2/form-correo"

export function Cierre() {
  return (
    <section
      id="cierre"
      aria-labelledby="cierre-titulo"
      className="bg-oscuro py-20 text-offwhite lg:py-28"
    >
      <div className="contenedor grid grid-cols-1 items-end gap-10 lg:grid-cols-[1.1fr_1fr]">
        <h2 id="cierre-titulo" className="max-w-xl text-titulo">
          Tu próxima oportunidad llega este{" "}
          <span className="marcador">domingo</span>
        </h2>
        <FormCorreo id="cierre-form" tono="oscuro" />
      </div>
    </section>
  )
}
