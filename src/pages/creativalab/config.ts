/** Datos de contacto y enlaces del estudio CreativaLab.
 *
 * Todo lo que está vacío se oculta solo en la interfaz: preferimos un hueco
 * antes que un dato de relleno.
 */

/** Correo del estudio.
 *  TODO: confirmar si CreativaLab usa una casilla propia o la de Levely. */
export const CORREO = "contacto@joinlevely.com"

/** WhatsApp en formato internacional sin "+", como lo pide wa.me.
 *
 * Es el canal de contacto del estudio: el formulario arma el mensaje y lo
 * abre acá, y los CTA principales apuntan a este número.
 * TODO: confirmar que es el número del estudio y no solo el de Radar. */
export const WHATSAPP = "51914773770"

/** Agenda para la sesión de diagnóstico.
 *  TODO: migrar a una cuenta con la marca CreativaLab; hoy apunta a Levely. */
export const AGENDA_URL = "https://calendly.com/joinlevely/30min"

/** Producto propio del estudio: la prueba de que construimos y operamos. */
export const LEVELY_URL = "https://www.joinlevely.com"

export const REDES: { etiqueta: string; href: string }[] = [
  // { etiqueta: "Instagram", href: "https://instagram.com/..." },
  // { etiqueta: "LinkedIn", href: "https://linkedin.com/company/..." },
]

export const UBICACION = {
  ciudad: "Cusco, Perú",
  coordenadas: "13°31′ S · 71°58′ O",
}

export function urlWhatsApp(texto: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`
}
