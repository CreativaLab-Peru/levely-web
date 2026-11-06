import { Seo } from "@/components/seo"
import { BarraMovil } from "@/pages/creativalab/componentes/barra-movil"
import { Hero } from "./secciones/hero"
import { Tesis } from "./secciones/tesis"
import { Clientes } from "./secciones/clientes"
import { Estudio } from "./secciones/estudio"
import { Servicios } from "./secciones/servicios"
import { Portafolio } from "./secciones/portafolio"
import { Metodologia } from "./secciones/metodologia"
import { Producto } from "./secciones/producto"
import { Equipo } from "./secciones/equipo"
import { Contacto } from "./secciones/contacto"

/** Home del estudio. Audiencia: empresas, instituciones y ONG.
 *
 * Nada de startups ni del Pack Impulso Digital: eso vive en
 * /consultoria-startup, que se comparte directo con los beneficiarios de
 * ProInnóvate. */
export default function EstudioPage() {
  return (
    <>
      <Seo
        title="CreativaLab · Estudio de diseño y tecnología"
        description="Diseño web, contenido y edición con IA, automatización y programas de innovación para empresas e instituciones. Desde Cusco, construimos contigo."
        path="/consultoria"
      />
      <Hero />
      <Tesis />
      <Clientes />
      <Estudio />
      <Servicios />
      <Portafolio />
      <Metodologia />
      <Producto />
      <Equipo />
      <Contacto />
      <BarraMovil />
    </>
  )
}
