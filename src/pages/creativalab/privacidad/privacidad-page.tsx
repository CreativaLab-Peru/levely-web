import { Seo } from "@/components/seo"
import { CORREO, UBICACION } from "@/pages/creativalab/config"

/** Política de privacidad.
 *
 * El formulario del sitio no envía nada a un servidor nuestro: arma el texto
 * y lo abre en WhatsApp desde el dispositivo de la persona. La política dice
 * exactamente eso, porque describir una recolección que no existe sería tan
 * incorrecto como ocultarla.
 *
 * TODO: revisar con asesoría legal y completar el titular de los datos
 * (razón social y RUC) — Ley N.º 29733 de protección de datos personales.
 */
export default function PrivacidadPage() {
  return (
    <>
      <Seo
        title="Política de privacidad · CreativaLab"
        description="Qué hacemos con la información que nos envías cuando nos escribes por WhatsApp o desde el formulario de CreativaLab."
        path="/consultoria/privacidad"
      />

      <section className="section" aria-labelledby="cl-privacidad">
        <div className="wrap legal">
          <p className="kicker">Legal</p>
          <h1 className="h2" id="cl-privacidad">
            Política de privacidad
          </h1>

          <p className="lead">
            El formulario de este sitio no envía información a nuestros
            servidores: arma un mensaje y lo abre en WhatsApp desde tu
            dispositivo. Nada de lo que escribas queda guardado en la web.
          </p>
          <p>
            Lo que nos compartes por esa conversación —tu nombre, tu
            organización y la descripción de tu proyecto— lo usamos únicamente
            para responderte y preparar una propuesta.
          </p>
          <p>
            No vendemos ni compartimos tus datos con terceros para fines
            publicitarios. Los mensajes se transmiten y almacenan a través de
            WhatsApp, que los procesa según sus propias políticas.
          </p>
          <p>
            Conservamos la información mientras sea necesaria para atender tu
            solicitud.
          </p>
          <p>
            Puedes pedir el acceso, la rectificación o la eliminación de tus
            datos escribiéndonos a{" "}
            <a className="link" href={`mailto:${CORREO}`}>
              {CORREO}
            </a>
            .
          </p>
          <p>CreativaLab · {UBICACION.ciudad}</p>
        </div>
      </section>
    </>
  )
}
