import { useId, useState } from "react"
import { Seo } from "@/components/seo"
import { urlWhatsApp } from "../config"

const ventajas = [
  {
    titulo: "Con tu marca",
    texto: "Un boletín co-branded para tus estudiantes y egresados.",
  },
  {
    titulo: "Curado para tu comunidad",
    texto: "Oportunidades según las carreras y niveles de tu institución.",
  },
  {
    titulo: "Sin carga para tu equipo",
    texto: "Nosotros buscamos, filtramos y redactamos. Tú lo difundes.",
  },
]

const CAMPO =
  "min-h-12 w-full rounded-xl border-[1.5px] border-oscuro/55 bg-white px-4 text-base focus:border-oscuro"

/** El prototipo no tiene servidor: la solicitud sigue por WhatsApp, el mismo
 *  canal por el que se atiende Levely Pro. */
function FormularioContacto() {
  const base = useId()
  const [error, setError] = useState("")

  function enviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    const datos = new FormData(evento.currentTarget)
    if (datos.get("empresa")) return // trampa para bots

    const nombre = String(datos.get("nombre") ?? "").trim()
    const correo = String(datos.get("email") ?? "").trim()
    const organizacion = String(datos.get("organizacion") ?? "").trim()
    const mensaje = String(datos.get("mensaje") ?? "").trim()

    if (nombre.length < 2 || organizacion.length < 2) {
      setError("Cuéntanos tu nombre y el de tu institución.")
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo)) {
      setError("Revisa tu correo, parece incompleto.")
      return
    }

    setError("")
    const texto = [
      `Hola, soy ${nombre} de ${organizacion}.`,
      "Quiero una propuesta del boletín co-branded de Levely para nuestros estudiantes.",
      `Mi correo es ${correo}.`,
      mensaje,
    ]
      .filter(Boolean)
      .join(" ")

    window.open(urlWhatsApp(texto), "_blank", "noopener,noreferrer")
  }

  return (
    <form noValidate onSubmit={enviar} className="grid grid-cols-1 gap-4">
      <div>
        <label htmlFor={`${base}-nombre`} className="mb-1.5 block font-bold">
          Tu nombre
        </label>
        <input
          id={`${base}-nombre`}
          name="nombre"
          type="text"
          autoComplete="name"
          required
          className={CAMPO}
        />
      </div>
      <div>
        <label htmlFor={`${base}-email`} className="mb-1.5 block font-bold">
          Correo
        </label>
        <input
          id={`${base}-email`}
          name="email"
          type="email"
          autoComplete="email"
          required
          className={CAMPO}
        />
      </div>
      <div>
        <label
          htmlFor={`${base}-organizacion`}
          className="mb-1.5 block font-bold"
        >
          Universidad o instituto
        </label>
        <input
          id={`${base}-organizacion`}
          name="organizacion"
          type="text"
          autoComplete="organization"
          required
          className={CAMPO}
        />
      </div>
      <div>
        <label htmlFor={`${base}-mensaje`} className="mb-1.5 block font-bold">
          Mensaje (opcional)
        </label>
        <textarea
          id={`${base}-mensaje`}
          name="mensaje"
          rows={4}
          className={`${CAMPO} py-3`}
        />
      </div>

      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label>
          Empresa
          <input type="text" tabIndex={-1} autoComplete="off" name="empresa" />
        </label>
      </div>

      <button
        type="submit"
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-oscuro px-6 font-bold text-offwhite hover:bg-oscuro-2"
      >
        Quiero una propuesta
      </button>
      <p aria-live="polite" className="text-sm font-medium text-[#b3261e]">
        {error}
      </p>
    </form>
  )
}

export default function UniversidadesPage() {
  return (
    <>
      <Seo
        title="Un boletín de becas con la marca de tu institución"
        description="Levely arma un boletín co-branded de becas, fellowships y concursos internacionales para los estudiantes y egresados de tu universidad."
        path="/universidades"
      />

      <header className="contenedor pt-10 pb-10 sm:pt-16">
        <h1 className="max-w-4xl text-titulo">
          Lleva las mejores oportunidades a tus <em>estudiantes</em>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-oscuro/85">
          Un boletín de becas, fellowships, voluntariados y concursos
          internacionales, con la marca de tu institución.
        </p>
      </header>

      <section className="contenedor grid grid-cols-1 gap-10 pb-16 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <ul className="grid gap-4">
          {ventajas.map((ventaja, i) => (
            <li
              key={ventaja.titulo}
              className="aparece rounded-2xl bg-white p-6 ring-1 ring-linea"
              style={{ ["--i" as string]: i }}
            >
              <h2 className="text-2xl">{ventaja.titulo}</h2>
              <p className="mt-1 text-oscuro/85">{ventaja.texto}</p>
            </li>
          ))}
        </ul>

        <img
          src="/v2/universidades-cobranded.webp"
          alt="Dos celulares con el boletín co-branded de una universidad: oportunidades seleccionadas para sus estudiantes, con el sello de la institución"
          width={1170}
          height={1100}
          loading="lazy"
          decoding="async"
          className="h-auto w-full"
        />
      </section>

      <section
        id="contacto"
        aria-labelledby="uni-contacto"
        className="scroll-mt-16 border-t border-linea py-16 lg:py-24"
      >
        <div className="contenedor grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 id="uni-contacto" className="text-titulo">
              <em>Conversemos</em>
            </h2>
            <p className="mt-4 max-w-md text-lg text-oscuro/85">
              Cuéntanos sobre tu institución y te enviamos una propuesta.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-6 ring-1 ring-linea sm:p-8">
            <FormularioContacto />
          </div>
        </div>
      </section>
    </>
  )
}
