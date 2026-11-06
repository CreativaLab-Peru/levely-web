import { LEVELY_URL } from "@/pages/creativalab/config"
import { IconoDiagonal } from "@/pages/creativalab/componentes/iconos"

/**
 * La prueba que ninguna agencia puede copiar: el estudio tiene un producto
 * propio en producción. Una sola mención, sin cifras discutibles.
 */
export function Producto() {
  return (
    <section className="producto" aria-labelledby="cl-producto">
      <div className="wrap producto__in">
        <div>
          <p className="eyebrow">
            <span className="eyebrow__n">+</span>
            <span className="eyebrow__sep" aria-hidden="true">
              /
            </span>
            Producto propio
          </p>
          <h2 className="producto__titulo" id="cl-producto">
            También construimos para nosotros.
          </h2>
        </div>

        <div className="producto__lado">
          <p className="producto__texto">
            Levely es nuestro producto: un sistema que busca, filtra y explica
            oportunidades internacionales, y las entrega por correo. Lo
            diseñamos, lo construimos y lo operamos nosotros.
          </p>
          <a
            className="btn btn--ghost"
            href={LEVELY_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Verlo funcionando <IconoDiagonal />
          </a>
        </div>
      </div>
    </section>
  )
}
