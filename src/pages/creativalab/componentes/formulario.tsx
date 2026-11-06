import { useRef, useState } from "react"
import { WHATSAPP, urlWhatsApp } from "@/pages/creativalab/config"
import { servicios } from "@/pages/creativalab/data/servicios"
import { IconoDiagonal, IconoWhatsApp } from "./iconos"

const ORIENTACION = "Necesito orientación"

const OPCIONES_SERVICIO = [
  ...servicios.map((servicio) => servicio.nombre),
  ORIENTACION,
]

type Campos = {
  nombre: string
  organizacion: string
  servicio: string
  programa: string
  mensaje: string
}

const VACIO: Campos = {
  nombre: "",
  organizacion: "",
  servicio: "",
  programa: "",
  mensaje: "",
}

function mensajeParaWhatsApp(campos: Campos, variante: "estudio" | "startup") {
  const lineas =
    variante === "startup"
      ? [
          "Hola CreativaLab, mi proyecto tiene financiamiento y quiero una propuesta.",
          "",
          `Nombre: ${campos.nombre}`,
          `Startup u organización: ${campos.organizacion}`,
          campos.programa && `Programa o concurso: ${campos.programa}`,
          "",
          `Qué necesito implementar: ${campos.mensaje}`,
        ]
      : [
          "Hola CreativaLab, quiero conversar un proyecto.",
          "",
          `Nombre: ${campos.nombre}`,
          campos.organizacion && `Organización: ${campos.organizacion}`,
          campos.servicio && `Me interesa: ${campos.servicio}`,
          "",
          `Proyecto: ${campos.mensaje}`,
        ]

  return lineas.filter(Boolean).join("\n")
}

/**
 * El formulario no envía nada a ningún servidor: arma el mensaje y abre
 * WhatsApp con el texto listo. Es el canal real de contacto del estudio, así
 * que el camino corto es el único camino — sin correo, sin endpoint y sin
 * casilla de consentimiento, porque los datos van directo del teléfono de la
 * persona a la conversación.
 *
 * `variante="startup"` cambia el encabezado del mensaje y pide el programa en
 * lugar del servicio.
 */
export function Formulario({
  variante = "estudio",
}: {
  variante?: "estudio" | "startup"
}) {
  const formulario = useRef<HTMLFormElement>(null)
  const [campos, setCampos] = useState<Campos>(VACIO)
  const [errores, setErrores] = useState<Partial<Record<keyof Campos, string>>>(
    {}
  )
  const [enviado, setEnviado] = useState<string | null>(null)

  const esStartup = variante === "startup"

  function actualizar<C extends keyof Campos>(campo: C, valor: Campos[C]) {
    setCampos((previo) => ({ ...previo, [campo]: valor }))
    setErrores((previo) => ({ ...previo, [campo]: undefined }))
  }

  function validar() {
    const nuevos: Partial<Record<keyof Campos, string>> = {}
    if (!campos.nombre.trim()) nuevos.nombre = "¿Cómo te llamas?"
    if (esStartup && !campos.organizacion.trim())
      nuevos.organizacion = "Cuéntanos el nombre de tu startup u organización."
    if (campos.mensaje.trim().length < 15)
      nuevos.mensaje = "Con una o dos líneas nos alcanza para entenderlo."
    return nuevos
  }

  function enviar(evento: React.FormEvent) {
    evento.preventDefault()

    const nuevos = validar()
    setErrores(nuevos)
    if (Object.keys(nuevos).length > 0) {
      const primero = Object.keys(nuevos)[0]
      formulario.current
        ?.querySelector<HTMLElement>(`[name="${primero}"]`)
        ?.focus()
      return
    }

    const url = urlWhatsApp(mensajeParaWhatsApp(campos, variante))
    // Si el navegador bloquea la pestaña, el enlace queda a la vista abajo.
    window.open(url, "_blank", "noopener")
    setEnviado(url)
  }

  if (enviado) {
    return (
      <div className="form-shell">
        <div className="form-listo">
          <span className="form-listo__marca" aria-hidden="true">
            <IconoWhatsApp size={22} />
          </span>
          <p className="form-listo__texto">
            Abrimos WhatsApp con tu mensaje listo. Solo pulsa enviar.
          </p>
          <a
            className="btn btn--primary"
            href={enviado}
            target="_blank"
            rel="noopener noreferrer"
          >
            ¿No se abrió? Abrir WhatsApp <IconoDiagonal />
          </a>
          <button
            className="link"
            type="button"
            onClick={() => {
              setEnviado(null)
              setCampos(VACIO)
            }}
          >
            Escribir otro mensaje
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="form-shell">
      <form className="form" ref={formulario} onSubmit={enviar} noValidate>
        <p className="form__req">
          Cuatro datos y abrimos WhatsApp con tu mensaje escrito. No guardamos
          nada en el sitio.
        </p>

        <div className="field">
          <label htmlFor="cl-nombre">
            Tu nombre <span className="req">*</span>
          </label>
          <input
            id="cl-nombre"
            name="nombre"
            type="text"
            autoComplete="name"
            value={campos.nombre}
            onChange={(evento) => actualizar("nombre", evento.target.value)}
            aria-invalid={Boolean(errores.nombre)}
            aria-describedby={errores.nombre ? "cl-nombre-err" : undefined}
          />
          <p className="field__err" id="cl-nombre-err">
            {errores.nombre}
          </p>
        </div>

        <div className="field">
          <label htmlFor="cl-organizacion">
            {esStartup ? "Startup u organización" : "Empresa u organización"}{" "}
            {esStartup ? (
              <span className="req">*</span>
            ) : (
              <span className="opt">opcional</span>
            )}
          </label>
          <input
            id="cl-organizacion"
            name="organizacion"
            type="text"
            autoComplete="organization"
            value={campos.organizacion}
            onChange={(evento) =>
              actualizar("organizacion", evento.target.value)
            }
            aria-invalid={Boolean(errores.organizacion)}
            aria-describedby={
              errores.organizacion ? "cl-organizacion-err" : undefined
            }
          />
          <p className="field__err" id="cl-organizacion-err">
            {errores.organizacion}
          </p>
        </div>

        {esStartup ? (
          <div className="field field--full">
            <label htmlFor="cl-programa">
              Programa o concurso <span className="opt">opcional</span>
            </label>
            <input
              id="cl-programa"
              name="programa"
              type="text"
              placeholder="Startup Perú, ProInnóvate…"
              value={campos.programa}
              onChange={(evento) => actualizar("programa", evento.target.value)}
            />
          </div>
        ) : (
          <div className="field field--full">
            <label htmlFor="cl-servicio">
              Qué te interesa <span className="opt">opcional</span>
            </label>
            <div className="select">
              <select
                id="cl-servicio"
                name="servicio"
                value={campos.servicio}
                onChange={(evento) =>
                  actualizar("servicio", evento.target.value)
                }
              >
                <option value="">Elige una opción</option>
                {OPCIONES_SERVICIO.map((opcion) => (
                  <option key={opcion} value={opcion}>
                    {opcion}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        <div className="field field--full">
          <label htmlFor="cl-mensaje">
            {esStartup ? "Qué necesitas implementar" : "Tu proyecto en breve"}{" "}
            <span className="req">*</span>
          </label>
          <textarea
            id="cl-mensaje"
            name="mensaje"
            value={campos.mensaje}
            onChange={(evento) => actualizar("mensaje", evento.target.value)}
            aria-invalid={Boolean(errores.mensaje)}
            aria-describedby={
              errores.mensaje ? "cl-mensaje-err" : "cl-mensaje-hint"
            }
          />
          <p className="field__hint" id="cl-mensaje-hint">
            Qué quieres lanzar, construir o mejorar, y para quién.
          </p>
          <p className="field__err" id="cl-mensaje-err">
            {errores.mensaje}
          </p>
        </div>

        <div className="form__foot field--full">
          <button className="btn btn--primary btn--lg" type="submit">
            <IconoWhatsApp />
            {esStartup ? "Enviar por WhatsApp" : "Escribir por WhatsApp"}
          </button>
          {WHATSAPP && (
            <a
              className="link"
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              O escribir directo, sin llenar nada
            </a>
          )}
        </div>
      </form>
    </div>
  )
}
