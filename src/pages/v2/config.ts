/** Formulario de Kit (antes ConvertKit) al que se suscribe el boletín.
 *
 * Es el id numérico que aparece en el `action` del embed:
 * https://app.kit.com/forms/<id>/subscriptions
 *
 * Es el mismo formulario que ya operaba el Radar (uid bfc8a3a54f), así que
 * los suscriptores del sitio nuevo entran a la secuencia que ya existe.
 * Si está vacío, los formularios validan y redirigen sin enviar nada.
 */
export const KIT_FORM_ID = "9256807"

/** WhatsApp en formato internacional sin "+", como lo pide wa.me.
 *  Es el canal al que llegan el formulario de Levely Pro y los patrocinios. */
export const WHATSAPP = "51914773770"

export const REDES = {
  instagram: "https://instagram.com/joinlevely",
  linkedin: "https://linkedin.com/company/joinlevely",
}

/** Arma un enlace de WhatsApp con el mensaje ya escrito. */
export function urlWhatsApp(texto: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`
}
