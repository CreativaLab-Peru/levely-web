import { Antetitulo } from "@/pages/creativalab/componentes/antetitulo"
import { IconoPin } from "@/pages/creativalab/componentes/iconos"
import { Medio } from "@/pages/creativalab/componentes/medio"
import { numero } from "../numeracion"

/** TODO: foto del estudio, B/N, 1200×1500. */
const FOTO: string | undefined = undefined

export function Estudio() {
  return (
    <section
      className="section studio"
      id="estudio"
      aria-labelledby="cl-estudio"
    >
      <div className="wrap studio__grid">
        <header className="studio__head">
          <Antetitulo num={numero("estudio")}>El estudio</Antetitulo>
          <h2 className="h2" id="cl-estudio">
            Ideas con dirección. Tecnología para llevarlas más lejos.
          </h2>
        </header>

        <div className="studio__copy">
          <p className="lead">
            Conectamos estrategia, diseño e inteligencia artificial para
            construir herramientas, experiencias y contenido. Nos involucramos
            desde la idea hasta la implementación.
          </p>
          <p className="studio__place">
            <IconoPin />
            Desde Cusco, trabajamos con empresas, organizaciones e instituciones
            de todo el Perú.
          </p>
        </div>

        {FOTO && (
          <figure className="studio__figure">
            <div className="studio__disc" aria-hidden="true" />
            <Medio
              src={FOTO}
              alt="El estudio de CreativaLab en Cusco"
              ratio="4/5"
            />
          </figure>
        )}
      </div>
    </section>
  )
}
