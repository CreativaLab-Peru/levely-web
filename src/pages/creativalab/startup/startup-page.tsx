import { useState } from "react"
import { Link } from "react-router-dom"
import { Seo } from "@/components/seo"
import { etapas } from "@/pages/creativalab/data/metodologia"
import { equipo } from "@/pages/creativalab/data/equipo"
import {
  componentes,
  encaje,
  notaLegal,
  preguntas,
  urgencias,
} from "@/pages/creativalab/data/pack"
import { Antetitulo } from "@/pages/creativalab/componentes/antetitulo"
import { BarraMovil } from "@/pages/creativalab/componentes/barra-movil"
import { Formulario } from "@/pages/creativalab/componentes/formulario"
import { IconoDiagonal, IconoMas } from "@/pages/creativalab/componentes/iconos"

/**
 * Landing del Pack Impulso Digital.
 *
 * Una sola intención: convertir un presupuesto ya aprobado en una propuesta.
 * No repite el catálogo de servicios del estudio — para eso enlaza a
 * /consultoria — porque dos páginas que dicen lo mismo compiten entre sí.
 */
export default function StartupPage() {
  const [abierta, setAbierta] = useState<string | null>(null)

  return (
    <>
      <Seo
        title="Pack Impulso Digital · Para startups con financiamiento de ProInnóvate"
        description="Conseguiste el financiamiento de Startup Perú o ProInnóvate. Convertimos tus actividades aprobadas en entregables: web o MVP, contenido de lanzamiento, automatizaciones e integraciones."
        path="/consultoria-startup"
      />

      {/* Hero */}
      <section className="hero" id="inicio" aria-labelledby="cl-startup-titulo">
        <div className="hero__glow" aria-hidden="true" />
        <div className="wrap">
          <div className="hero__top">
            <p className="hero__eyebrow">
              <span className="dot" aria-hidden="true" />
              Pack Impulso Digital
            </p>
            <p className="hero__place">
              Para beneficiarios de Startup Perú y concursos de ProInnóvate
            </p>
          </div>

          <h1 className="hero__title" id="cl-startup-titulo">
            Conseguiste el financiamiento. Construyamos tu{" "}
            <span className="sf">siguiente etapa.</span>
          </h1>

          <div className="hero__grid">
            <div className="hero__copy">
              <p className="lead">
                Convertimos las necesidades de tu proyecto en entregables
                concretos: una web, un MVP, contenido de lanzamiento,
                automatizaciones o integraciones. Revisamos contigo tus
                objetivos y las actividades previstas para definir una propuesta
                de implementación.
              </p>
              <div className="actions" id="cl-hero-cta">
                <Link
                  className="btn btn--primary"
                  to="/consultoria-startup#contacto"
                >
                  Solicitar propuesta <IconoDiagonal />
                </Link>
                <a className="btn btn--secondary" href="#componentes">
                  Ver componentes
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Qué resuelve */}
      <section
        className="section garantias"
        id="que-resuelve"
        aria-labelledby="cl-urgencias"
      >
        <div className="wrap">
          <header className="section-head">
            <Antetitulo num="01">Qué resuelve</Antetitulo>
            <h2 className="h2" id="cl-urgencias">
              Un fondo aprobado viene con reloj.
            </h2>
          </header>
          <ul className="garantias__grid">
            {urgencias.map((urgencia) => (
              <li key={urgencia.titulo}>
                <h3 className="garantias__t">{urgencia.titulo}</h3>
                <p className="garantias__d">{urgencia.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Componentes del pack */}
      <section className="pack" id="componentes" aria-labelledby="cl-pack">
        <div className="wrap">
          <div className="pack__card">
            <div className="pack__shape" aria-hidden="true" />
            <div className="pack__top">
              <p className="pack__label">
                Para empresas beneficiarias de Startup Perú y otros concursos de
                ProInnóvate
              </p>
              <p className="pack__name sf">Pack Impulso Digital</p>
            </div>

            <h2 className="pack__title" id="cl-pack">
              Un paquete modular, ajustado a tu proyecto.
            </h2>

            <div className="pack__grid">
              <div className="pack__copy">
                <p>
                  Revisamos tus objetivos y tus actividades aprobadas, y
                  definimos qué componentes entran en el alcance. Si el
                  presupuesto no alcanza para todo, priorizamos contigo.
                </p>
                <p>
                  La propuesta detalla qué construiremos, cuándo lo entregaremos
                  y qué herramientas o servicios adicionales se necesitan.
                </p>
              </div>

              <div className="pack__components">
                <p className="kicker">Componentes posibles</p>
                <ul className="pack__list">
                  {componentes.map((componente) => (
                    <li key={componente.nombre}>
                      <span>{componente.nombre}</span>
                      {componente.plazo && (
                        <span className="pack__plazo">{componente.plazo}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pack__foot">
              <p className="pack__closing">
                Cada componente se entrega funcionando y documentado, por hitos
                alineados a tu cronograma.
              </p>
              <Link
                className="btn btn--primary btn--lg"
                to="/consultoria-startup#contacto"
              >
                Solicitar propuesta para mi proyecto <IconoDiagonal />
              </Link>
              <p className="pack__note">{notaLegal}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Cómo encaja con tu fondo */}
      <section className="section" id="tu-fondo" aria-labelledby="cl-encaje">
        <div className="wrap">
          <header className="section-head">
            <Antetitulo num="02">Cómo encaja con tu fondo</Antetitulo>
            <h2 className="h2" id="cl-encaje">
              Trabajamos contra tus hitos, no contra un cronograma nuevo.
            </h2>
          </header>
          <ul className="garantias__grid">
            {encaje.map((item) => (
              <li key={item.titulo}>
                <h3 className="garantias__t">{item.titulo}</h3>
                <p className="garantias__d">{item.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Metodología, en corto */}
      <section
        className="section method"
        id="metodologia"
        aria-labelledby="cl-metodo-startup"
      >
        <div className="method__bloom" aria-hidden="true" />
        <div className="wrap">
          <header className="method__head">
            <div>
              <Antetitulo num="03">Cómo trabajamos</Antetitulo>
              <h2 className="h2" id="cl-metodo-startup">
                Cuatro etapas, con un resultado cada una.
              </h2>
            </div>
            <p className="method__intro">
              El mismo proceso del estudio, ajustado a los plazos de tu
              programa.
            </p>
          </header>

          <ol className="steps">
            {etapas.map((etapa) => (
              <li className="step" key={etapa.num}>
                <span className="step__n" aria-hidden="true">
                  {etapa.num}
                </span>
                <span className="step__node" aria-hidden="true" />
                <h3 className="step__name">{etapa.nombre}</h3>
                <p className="step__text">{etapa.texto}</p>
                <p className="step__result">
                  <span className="kicker">Resultado</span>
                  {etapa.resultado}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Quién lo hace */}
      <section
        className="section team"
        id="equipo"
        aria-labelledby="cl-equipo-startup"
      >
        <div className="wrap">
          <header className="team__head">
            <Antetitulo num="04">Quién lo hace</Antetitulo>
            <h2 className="h2" id="cl-equipo-startup">
              Trabajas con nosotros tres, no con un ejecutivo de cuenta.
            </h2>
            <p className="team__text">
              Somos un estudio pequeño en Cusco. Quien te atiende es quien
              construye.{" "}
              <Link className="link" to="/consultoria#equipo">
                Conocer al equipo
              </Link>
            </p>
          </header>

          <div className="members">
            {equipo.map((persona, indice) => (
              <article
                className={`member member--${indice + 1}`}
                key={persona.nombre}
              >
                <div className="member__body">
                  <h3 className="member__name">{persona.nombre}</h3>
                  <p className="member__role">{persona.rol}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Preguntas */}
      <section
        className="section services"
        id="preguntas"
        aria-labelledby="cl-faq"
      >
        <div className="wrap">
          <header className="section-head">
            <Antetitulo num="05">Preguntas</Antetitulo>
            <h2 className="h2" id="cl-faq">
              Lo que preguntan antes de contratar con fondos públicos.
            </h2>
          </header>

          <ul className="faq">
            {preguntas.map((item, indice) => {
              const id = `faq-${indice}`
              const expandida = abierta === id
              return (
                <li className="faq__item" key={item.pregunta}>
                  <button
                    className="faq__btn"
                    type="button"
                    aria-expanded={expandida}
                    aria-controls={`${id}-panel`}
                    onClick={() => setAbierta(expandida ? null : id)}
                  >
                    {item.pregunta}
                    <IconoMas />
                  </button>
                  <div
                    className="faq__panel"
                    id={`${id}-panel`}
                    hidden={!expandida}
                  >
                    {item.respuesta}
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* Contacto */}
      <section
        className="section contact"
        id="contacto"
        aria-labelledby="cl-contacto-startup"
      >
        <div className="contact__horizon" aria-hidden="true" />
        <div className="wrap contact__grid">
          <div className="contact__intro">
            <div>
              <Antetitulo num="06">Solicitar propuesta</Antetitulo>
              <h2 className="h2" id="cl-contacto-startup">
                Cuéntanos qué aprobó tu proyecto.
              </h2>
            </div>
            <p className="lead">
              Con las bases, el presupuesto y tus actividades comprometidas
              podemos preparar una propuesta de implementación.
            </p>
            <ol className="pasos">
              <li>Respondemos en 24 horas hábiles.</li>
              <li>
                Sesión de 45 minutos para revisar tus actividades y plazos.
              </li>
              <li>Propuesta escrita con alcance, hitos y entregables.</li>
            </ol>
          </div>

          <Formulario variante="startup" />
        </div>
      </section>

      <BarraMovil etiqueta="Solicitar por WhatsApp" />
    </>
  )
}
