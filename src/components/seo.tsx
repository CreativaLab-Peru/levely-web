import { Helmet } from "react-helmet-async"

interface SeoProps {
  title: string
  description: string
  path: string // ej: "/pro"
  image?: string // URL absoluta, default og-image.png
  type?: "website" | "article"
  /** Para páginas transaccionales (/gracias, /confirmacion): no deben
   *  aparecer en Google ni competir con la home por la misma intención. */
  noIndex?: boolean
}

const SITE_URL = "https://joinlevely.com"
const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`

export function Seo({
  title,
  description,
  path,
  image,
  type = "website",
  noIndex = false,
}: SeoProps) {
  const url = `${SITE_URL}${path}`
  const ogImage = image ?? DEFAULT_IMAGE
  const fullTitle = `${title} | Levely`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noIndex && <meta name="robots" content="noindex, follow" />}

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content="Levely" />
      <meta property="og:locale" content="es_ES" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  )
}
