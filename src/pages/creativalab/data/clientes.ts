/** Marcas y organizaciones con las que construimos.
 *
 * Vacío a propósito: la banda queda oculta hasta tener logos reales con
 * autorización escrita. Los logos de `public/partners/` son aliados de Levely,
 * no clientes del estudio, así que no van acá.
 */
export type Cliente = {
  nombre: string
  logo: string
  href?: string
}

export const clientes: Cliente[] = []
