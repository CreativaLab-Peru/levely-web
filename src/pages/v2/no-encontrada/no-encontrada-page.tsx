import { Link } from "react-router-dom"
import { Seo } from "@/components/seo"
import { Flecha } from "@/components/v2/flecha"
import { FormCorreo } from "@/components/v2/form-correo"

export default function NoEncontradaPage() {
  return (
    <>
      <Seo
        title="Página no encontrada"
        description="Esta página no existe. Suscríbete al boletín de Levely y recibe cada domingo becas y oportunidades internacionales."
        path="/404"
      />
      <section className="contenedor py-20">
        <p className="antetitulo text-crece">Error 404</p>
        <h1 className="mt-3 text-titulo">
          Esta página no existe, pero tu próxima beca <em>sí</em>
        </h1>
        <p className="mt-4 max-w-xl text-lg text-oscuro/85">
          Quizá el enlace cambió. Suscríbete y recibe cada domingo las
          oportunidades que valen la pena.
        </p>

        <div className="mt-8 max-w-xl">
          <FormCorreo id="404-form" />
        </div>

        <Link
          to="/oportunidades"
          className="group/more mt-4 inline-flex min-h-11 items-center gap-2 font-bold underline-offset-4 hover:underline"
        >
          Ver oportunidades
          <Flecha className="bg-optimiza text-oscuro group-hover/more:translate-x-0.5" />
        </Link>
      </section>
    </>
  )
}
