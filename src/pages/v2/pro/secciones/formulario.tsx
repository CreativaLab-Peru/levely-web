import { useId, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { cn } from "@/lib/utils"

type Perfil = "persona" | "empresa"

const CAMPO =
  "min-h-12 min-w-0 rounded-xl border-[1.5px] border-oscuro/55 bg-white px-4 text-base placeholder:text-oscuro/70 focus:border-oscuro aria-[invalid=true]:border-[#b3261e]"

const EDADES = ["17 a 20", "21 a 25", "26 a 30", "31 a 35", "36 a más"]

const NIVELES = [
  { valor: "pregrado", etiqueta: "Pregrado" },
  { valor: "maestria", etiqueta: "Maestría" },
  { valor: "doctorado", etiqueta: "Doctorado" },
  { valor: "profesional", etiqueta: "Profesional" },
]

const TEMAS_EMPRESA = [
  "Fondos y financiamiento",
  "Becas y programas",
  "Licitaciones",
  "Vacantes y talento",
  "Alertas regulatorias",
  "Otro tema",
]

const TEMAS_PERSONA = [
  "Full funded",
  "Parcial",
  "Fellowship",
  "Voluntariado",
  "Concurso",
]

const GARANTIAS = [
  "Sin compromiso",
  "Cotización a tu medida en 48 horas",
  "Para empresas, instituciones y personas",
]

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** Casilla con apariencia de chip: marcada, se pinta de verde lima. */
function Chip({
  etiqueta,
  inicial = false,
}: {
  etiqueta: string
  inicial?: boolean
}) {
  const [marcada, setMarcada] = useState(inicial)
  return (
    <label
      className={cn(
        "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border-[1.5px] px-3.5 font-medium has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-azul",
        marcada ? "border-oscuro bg-optimiza" : "border-linea bg-white"
      )}
    >
      <input
        type="checkbox"
        name="temas"
        value={etiqueta}
        checked={marcada}
        onChange={(evento) => setMarcada(evento.target.checked)}
        className="size-4 accent-oscuro"
      />
      {etiqueta}
    </label>
  )
}

export function FormularioPro() {
  const base = useId()
  const navegar = useNavigate()
  const [perfil, setPerfil] = useState<Perfil>("empresa")
  const [error, setError] = useState("")
  const esEmpresa = perfil === "empresa"

  function enviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    const datos = new FormData(evento.currentTarget)
    if (datos.get("empresa_trampa")) return // trampa para bots

    const texto = (campo: string) => String(datos.get(campo) ?? "").trim()
    const nombre = texto("nombre")
    const organizacion = texto("organizacion")
    const area = texto("area")

    // Mismo orden de validación que el prototipo: una sola lista de faltantes.
    const faltan: string[] = []
    if (nombre.length < 2) faltan.push("nombre")
    if (esEmpresa && organizacion.length < 2)
      faltan.push("empresa o institución")
    if (!EMAIL.test(texto("email"))) faltan.push("correo")
    if (texto("telefono").replace(/\D/g, "").length < 7) faltan.push("WhatsApp")
    if (!esEmpresa && !datos.get("edad")) faltan.push("edad")
    if (!esEmpresa && !datos.get("nivel")) faltan.push("nivel")
    if (area.length < 2)
      faltan.push(esEmpresa ? "qué buscan" : "qué quieres estudiar")
    if (!datos.get("consentimiento")) faltan.push("la autorización")

    if (faltan.length) {
      setError(`Falta completar: ${faltan.join(", ")}.`)
      return
    }
    setError("")

    const nivel = NIVELES.find(
      (opcion) => opcion.valor === datos.get("nivel")
    )?.etiqueta.toLowerCase()

    const mensaje = esEmpresa
      ? `Hola, soy ${nombre} de ${organizacion}. Llené el formulario de Levely Pro para empresas y quiero agendar una videollamada. Buscamos ${area}.`
      : `Hola, soy ${nombre}. Llené el formulario de Levely Pro y quiero agendar una videollamada para armar mi radar de becas. Me interesa ${area} a nivel de ${nivel ?? ""}.`

    navegar("/gracias-pro", { state: { nombre, mensaje } })
  }

  return (
    <section
      id="formulario-pro"
      aria-labelledby="pro-form"
      className="scroll-mt-20 border-t border-linea py-16 lg:py-24"
    >
      <div className="contenedor grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 id="pro-form" className="text-titulo">
            Cuéntanos qué quieres <em>monitorear</em>
          </h2>
          <p className="mt-4 max-w-md text-lg text-oscuro/85">
            Te toma un minuto. Después seguimos por WhatsApp para definir el
            alcance y enviarte una cotización exacta.
          </p>
          <ul className="mt-8 grid gap-3 text-oscuro/85">
            {GARANTIAS.map((garantia) => (
              <li key={garantia} className="flex gap-2.5">
                <span aria-hidden="true" className="font-bold text-azul-texto">
                  ✓
                </span>
                {garantia}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl bg-white p-6 ring-1 ring-linea sm:p-8">
          <form noValidate onSubmit={enviar} className="grid grid-cols-1 gap-5">
            <fieldset>
              <legend className="mb-2 font-bold">¿Para quién es?</legend>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {(
                  [
                    {
                      valor: "persona",
                      titulo: "Para mí",
                      texto: "Estudiante o profesional",
                    },
                    {
                      valor: "empresa",
                      titulo: "Empresa o institución",
                      texto: "Para un equipo u organización",
                    },
                  ] as const
                ).map((opcion) => (
                  <label
                    key={opcion.valor}
                    className={cn(
                      "flex min-h-14 cursor-pointer items-start gap-3 rounded-xl border-[1.5px] p-3.5 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-azul",
                      perfil === opcion.valor
                        ? "border-oscuro bg-optimiza"
                        : "border-oscuro/55 bg-white"
                    )}
                  >
                    <input
                      type="radio"
                      name="perfil"
                      value={opcion.valor}
                      checked={perfil === opcion.valor}
                      onChange={() => setPerfil(opcion.valor)}
                      className="mt-1 size-4 accent-oscuro"
                    />
                    <span>
                      <span className="block font-bold">{opcion.titulo}</span>
                      <span className="block text-sm text-oscuro/80">
                        {opcion.texto}
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <label
                htmlFor={`${base}-nombre`}
                className="mb-1.5 block font-bold"
              >
                Nombre
              </label>
              <input
                id={`${base}-nombre`}
                name="nombre"
                autoComplete="name"
                className={`${CAMPO} w-full`}
              />
            </div>

            {esEmpresa && (
              <div>
                <label
                  htmlFor={`${base}-organizacion`}
                  className="mb-1.5 block font-bold"
                >
                  Empresa o institución
                </label>
                <input
                  id={`${base}-organizacion`}
                  name="organizacion"
                  autoComplete="organization"
                  className={`${CAMPO} w-full`}
                />
              </div>
            )}

            <div>
              <label
                htmlFor={`${base}-email`}
                className="mb-1.5 block font-bold"
              >
                Correo
              </label>
              <input
                id={`${base}-email`}
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                className={`${CAMPO} w-full`}
              />
            </div>

            <div>
              <label
                htmlFor={`${base}-whatsapp`}
                className="mb-1.5 block font-bold"
              >
                WhatsApp
              </label>
              <div className="flex gap-2">
                <label htmlFor={`${base}-codigo`} className="sr-only">
                  Código de país
                </label>
                <input
                  id={`${base}-codigo`}
                  name="codigo"
                  inputMode="tel"
                  defaultValue="+51"
                  className={`${CAMPO} w-20 shrink-0 text-center`}
                />
                <input
                  id={`${base}-whatsapp`}
                  name="telefono"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel-national"
                  placeholder="987 654 321"
                  className={`${CAMPO} flex-1`}
                />
              </div>
            </div>

            {!esEmpresa && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor={`${base}-edad`}
                    className="mb-1.5 block font-bold"
                  >
                    Edad
                  </label>
                  <select
                    id={`${base}-edad`}
                    name="edad"
                    defaultValue=""
                    className={`${CAMPO} w-full`}
                  >
                    <option value="" disabled>
                      Elige un rango
                    </option>
                    {EDADES.map((rango) => (
                      <option key={rango} value={rango}>
                        {rango} años
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor={`${base}-nivel`}
                    className="mb-1.5 block font-bold"
                  >
                    Nivel
                  </label>
                  <select
                    id={`${base}-nivel`}
                    name="nivel"
                    defaultValue=""
                    className={`${CAMPO} w-full`}
                  >
                    <option value="" disabled>
                      Elige una opción
                    </option>
                    {NIVELES.map((nivel) => (
                      <option key={nivel.valor} value={nivel.valor}>
                        {nivel.etiqueta}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            <div>
              <label
                htmlFor={`${base}-area`}
                className="mb-1.5 block font-bold"
              >
                {esEmpresa
                  ? "¿Qué quieren monitorear?"
                  : "¿Qué quieres estudiar o hacer?"}
              </label>
              <input
                id={`${base}-area`}
                name="area"
                placeholder="Ej. fondos para startups de impacto en LatAm"
                className={`${CAMPO} w-full`}
              />
            </div>

            <fieldset key={perfil}>
              <legend className="mb-1.5 font-bold">
                {esEmpresa ? (
                  <>
                    Temas{" "}
                    <span className="font-normal text-oscuro/80">
                      (opcional)
                    </span>
                  </>
                ) : (
                  "¿Qué te interesa más?"
                )}
              </legend>
              <div className="flex flex-wrap gap-2">
                {(esEmpresa ? TEMAS_EMPRESA : TEMAS_PERSONA).map((tema, i) => (
                  <Chip
                    key={tema}
                    etiqueta={tema}
                    inicial={!esEmpresa && i === 0}
                  />
                ))}
              </div>
            </fieldset>

            <div
              aria-hidden="true"
              className="absolute -left-[9999px] h-px w-px overflow-hidden"
            >
              <label>
                Empresa
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  name="empresa_trampa"
                />
              </label>
            </div>

            <div>
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  name="consentimiento"
                  className="mt-1 size-5 shrink-0 accent-oscuro"
                />
                <span>
                  Acepto que Levely me escriba por correo y WhatsApp y la{" "}
                  <Link
                    to="/politica-de-privacidad"
                    target="_blank"
                    className="enlace"
                  >
                    política de privacidad
                  </Link>
                  .
                </span>
              </label>
            </div>

            <button
              type="submit"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-azul px-6 font-bold text-oscuro shadow-[0_2px_0_0_var(--color-oscuro)] transition-transform hover:-translate-y-0.5"
            >
              Enviar y continuar por WhatsApp <span aria-hidden="true">→</span>
            </button>

            <p
              aria-live="polite"
              className="text-sm font-medium text-[#b3261e]"
            >
              {error}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
