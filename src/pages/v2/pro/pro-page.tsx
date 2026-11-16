import { Seo } from "@/components/seo"
import { HeroPro } from "./secciones/hero"
import { Problema } from "./secciones/problema"
import { ComoFuncionaPro } from "./secciones/como"
import { Usos } from "./secciones/usos"
import { Canales } from "./secciones/canales"
import { Ejemplos } from "./secciones/ejemplos"
import { Planes } from "./secciones/planes"
import { Personas } from "./secciones/personas"
import { FormularioPro } from "./secciones/formulario"
import { FaqPro } from "./secciones/faq"

export default function ProPage() {
  return (
    <>
      <Seo
        title="Levely Pro: un radar con IA para las oportunidades que te importan"
        description="Un radar con inteligencia artificial que vigila las fuentes que te importan, filtra lo que de verdad aplica y te avisa por correo, WhatsApp, Google Sheets o Notion."
        path="/pro"
      />
      <HeroPro />
      <Problema />
      <ComoFuncionaPro />
      <Usos />
      <Canales />
      <Ejemplos />
      <Planes />
      <Personas />
      <FormularioPro />
      <FaqPro />
    </>
  )
}
