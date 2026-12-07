import { Suspense, lazy } from "react"
import { Seo } from "@/components/seo"
import { BarraMovil } from "@/components/layout/v2/barra-movil"
import { Hero } from "./hero"
import { Aliados } from "./aliados"
import { Boletin } from "./boletin"
import { Explorador } from "./explorador"
import { ComoFunciona } from "./como-funciona"
import { Cinta } from "./cinta"
import { Pro } from "./pro"
import { Faq } from "./faq"
import { Cierre } from "./cierre"

// El planisferio son ~170 KB de trazos: va en su propio chunk.
const Mapa = lazy(() =>
  import("./mapa").then((modulo) => ({ default: modulo.Mapa }))
)

export default function HomeV2() {
  return (
    <>
      <Seo
        title="Becas, intercambios y maestrías en el extranjero, cada domingo"
        description="Becas full funded, intercambios, fellowships y maestrías en el extranjero: verificadas y explicadas en español. Cada domingo en tu correo."
        path="/"
      />
      <Hero />
      <Aliados />
      <Boletin />
      <Explorador />
      <ComoFunciona />
      <Suspense fallback={<div className="aspect-[2/1] w-full" />}>
        <Mapa />
      </Suspense>
      <Cinta />
      <Pro />
      <Faq />
      <Cierre />
      <BarraMovil />
    </>
  )
}
