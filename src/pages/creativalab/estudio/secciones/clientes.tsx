import { clientes } from "@/pages/creativalab/data/clientes"

/** Banda de logos. Mientras no haya logos reales con autorización, la sección
 *  entera no se renderiza. */
export function Clientes() {
  if (clientes.length === 0) return null

  return (
    <section className="clients" aria-label="Clientes">
      <div className="wrap clients__in">
        <p className="clients__title">
          Marcas y organizaciones con las que construimos.
        </p>
        <ul className="clients__grid">
          {clientes.map((cliente) => (
            <li className="client" key={cliente.nombre}>
              {cliente.href ? (
                <a
                  href={cliente.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src={cliente.logo} alt={cliente.nombre} />
                </a>
              ) : (
                <img src={cliente.logo} alt={cliente.nombre} />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
