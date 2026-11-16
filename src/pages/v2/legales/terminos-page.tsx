import { Link } from "react-router-dom"
import { Seo } from "@/components/seo"

export default function TerminosPage() {
  return (
    <>
      <Seo
        title="Términos y condiciones"
        description="Condiciones de uso del sitio y de los servicios de Levely: el boletín gratuito y Levely Pro."
        path="/terminos-y-condiciones"
      />
      <header className="contenedor pt-10 pb-10 sm:pt-16">
        <h1 className="max-w-4xl text-titulo">Términos y condiciones</h1>
      </header>

      <div className="contenedor prosa max-w-3xl pb-20">
        <p>
          Al usar este sitio y nuestros servicios aceptas estas condiciones.
        </p>

        <h2>1. Qué ofrecemos</h2>
        <p>
          Levely es un boletín gratuito que reúne becas, fellowships,
          voluntariados y concursos internacionales. Levely Pro es un servicio
          opcional de pago con radar personal, mentorías 1:1 y comunidad.
        </p>

        <h2>2. La información que publicamos</h2>
        <p>
          Revisamos la información en fuentes oficiales, pero los programas
          pueden cambiar sus bases, fechas y requisitos sin aviso. Antes de
          postular, confirma siempre en la fuente oficial. Levely no otorga
          becas ni decide quién las recibe.
        </p>

        <h2>3. Sin garantía de resultados</h2>
        <p>
          Ni el boletín ni Levely Pro aseguran que obtengas una beca u
          oportunidad. La decisión es de cada programa.
        </p>

        <h2>4. Levely Pro</h2>
        <p>
          La duración, el precio y la forma de pago se acuerdan por WhatsApp
          antes de empezar. El servicio comienza cuando confirmamos tu pago.
        </p>

        <h2>5. Uso del sitio</h2>
        <p>
          No está permitido usar el sitio para fines ilícitos, enviar
          información falsa ni intentar afectar su funcionamiento.
        </p>

        <h2>6. Propiedad intelectual</h2>
        <p>
          Los textos, la marca y el diseño de Levely son nuestros. Los logos de
          terceros pertenecen a sus dueños.
        </p>

        <h2>7. Datos personales</h2>
        <p>
          Tratamos tus datos según nuestra{" "}
          <Link to="/politica-de-privacidad">política de privacidad</Link> y la
          Ley N.° 29733.
        </p>

        <h2>8. Cambios y ley aplicable</h2>
        <p>
          Podemos actualizar estos términos y publicaremos la versión vigente
          aquí. Se rigen por las leyes de la República del Perú.
        </p>
      </div>
    </>
  )
}
