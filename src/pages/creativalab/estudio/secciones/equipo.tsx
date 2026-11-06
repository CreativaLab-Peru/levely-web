import { equipo, galeria } from "@/pages/creativalab/data/equipo"
import { Antetitulo } from "@/pages/creativalab/componentes/antetitulo"
import { Medio } from "@/pages/creativalab/componentes/medio"
import { numero } from "../numeracion"
import { cn } from "@/lib/utils"

/** En consultoría se contrata gente, no una marca: la página la firman tres
 *  personas con nombre y rol. Las fotos son opcionales mientras no exista la
 *  sesión de retratos. */
export function Equipo() {
  const conFoto = equipo.some((persona) => persona.foto)

  return (
    <section className="section team" id="equipo" aria-labelledby="cl-equipo">
      <div className="wrap">
        <header className="team__head">
          <Antetitulo num={numero("equipo")}>Las personas</Antetitulo>
          <h2 className="h2" id="cl-equipo">
            Trabajas con quienes construyen.
          </h2>
          <p className="team__text">
            Somos un estudio pequeño en Cusco: sin intermediarios ni cadenas de
            subcontratación.
          </p>
        </header>

        <div className={cn("members", conFoto && "members--con-foto")}>
          {equipo.map((persona, indice) => (
            <article
              className={`member member--${indice + 1}`}
              key={persona.nombre}
            >
              <Medio
                src={persona.foto}
                alt={`${persona.nombre}, ${persona.rol}`}
                ratio="4/5"
              />
              <div className="member__body">
                <h3 className="member__name">{persona.nombre}</h3>
                <p className="member__role">{persona.rol}</p>
                <p className="member__bio">{persona.bio}</p>
                {persona.linkedin && (
                  <a
                    className="link"
                    href={persona.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {galeria.length > 0 && (
          <div className="gallery">
            <h3 className="gallery__title">Así trabajamos.</h3>
            <div className="gallery__grid">
              {galeria.map((foto, indice) => (
                <figure
                  className={`gal ${indice === 0 ? "gal--large" : indice === 1 ? "gal--small" : "gal--wide"}`}
                  key={foto.src}
                >
                  <Medio src={foto.src} alt={foto.alt} ratio="4/5" />
                </figure>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
