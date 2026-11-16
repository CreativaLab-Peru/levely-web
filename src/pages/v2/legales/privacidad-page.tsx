import { Seo } from "@/components/seo"

export default function PrivacidadPage() {
  return (
    <>
      <Seo
        title="Política de privacidad"
        description="Qué datos personales recoge Levely, para qué los usa y cómo ejercer tus derechos, según la Ley N.° 29733."
        path="/politica-de-privacidad"
      />
      <header className="contenedor pt-10 pb-10 sm:pt-16">
        <h1 className="max-w-4xl text-titulo">Política de privacidad</h1>
      </header>

      <div className="contenedor prosa max-w-3xl pb-20">
        <p>
          En Levely respetamos tu privacidad. Esta política explica qué datos
          personales recogemos, para qué los usamos y cómo puedes ejercer tus
          derechos, de acuerdo con la Ley N.° 29733, Ley de Protección de Datos
          Personales, y su reglamento.
        </p>

        <h2>1. Qué datos recogemos</h2>
        <ul>
          <li>
            Boletín: tu correo electrónico y, si decides responder, tus
            intereses y nivel de estudios.
          </li>
          <li>
            Levely Pro: nombre, correo, número de WhatsApp, lo que quieres
            estudiar o hacer, tu nivel e intereses.
          </li>
          <li>
            Universidades y anunciantes: nombre, correo, organización y tu
            mensaje.
          </li>
          <li>
            Datos de origen de la visita (por ejemplo, la red social desde la
            que llegaste) para saber qué canales funcionan.
          </li>
        </ul>

        <h2>2. Para qué los usamos</h2>
        <ul>
          <li>
            Enviarte el boletín semanal y avisos de oportunidades que pediste.
          </li>
          <li>
            Contactarte por correo y WhatsApp si solicitaste Levely Pro, para
            coordinar el servicio.
          </li>
          <li>Responder solicitudes de universidades y anunciantes.</li>
          <li>
            Mejorar nuestro contenido con estadísticas agregadas y anónimas.
          </li>
        </ul>

        <h2>3. Consentimiento</h2>
        <p>
          Tratamos tus datos con tu consentimiento libre, previo, expreso e
          informado. Al suscribirte confirmas tu correo (doble confirmación). En
          Levely Pro marcas expresamente que aceptas que te escribamos por
          correo y WhatsApp.
        </p>

        <h2>4. Con quién los compartimos</h2>
        <p>
          Usamos proveedores que nos ayudan a operar, como nuestra plataforma de
          envío de correos (Kit) y nuestro proveedor de alojamiento web. Ellos
          tratan los datos por encargo nuestro. No vendemos tus datos.
        </p>

        <h2>5. Cuánto tiempo los guardamos</h2>
        <p>
          Mientras sigas suscrito o mientras sea necesario para el servicio que
          pediste. Puedes pedir su eliminación en cualquier momento.
        </p>

        <h2>6. Tus derechos</h2>
        <p>
          Puedes ejercer tus derechos de acceso, rectificación, cancelación y
          oposición (ARCO), y revocar tu consentimiento. Para darte de baja del
          boletín basta un clic al final de cualquier correo. Para otros
          pedidos, escríbenos por nuestros canales oficiales. Si consideras que
          no atendimos tu pedido, puedes acudir a la Autoridad Nacional de
          Protección de Datos Personales.
        </p>

        <h2>7. Cambios</h2>
        <p>
          Si cambiamos esta política, publicaremos la nueva versión en esta
          página.
        </p>
      </div>
    </>
  )
}
