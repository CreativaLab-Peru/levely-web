/** La postura del estudio. Es lo que vuelve memorable una página de
 *  consultoría: una afirmación discutible, no una lista de capacidades. */
export function Tesis() {
  return (
    <section className="tesis" aria-labelledby="cl-tesis">
      <div className="wrap tesis__in">
        <p id="cl-tesis">
          La tecnología no falla por falta de herramientas. Falla por falta de
          dirección.
        </p>
        <p className="tesis__nota">
          Por eso trabajamos al revés de lo habitual: primero el criterio,
          después la implementación. Y la IA entra solo donde aporta, siempre
          con revisión humana.
        </p>
      </div>
    </section>
  )
}
