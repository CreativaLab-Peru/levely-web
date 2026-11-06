/** "01 / El estudio": numeración en serif + separador + nombre de sección. */
export function Antetitulo({
  num,
  children,
}: {
  num: string
  children: React.ReactNode
}) {
  return (
    <p className="eyebrow">
      <span className="eyebrow__n">{num}</span>
      <span className="eyebrow__sep" aria-hidden="true">
        /
      </span>
      {children}
    </p>
  )
}
