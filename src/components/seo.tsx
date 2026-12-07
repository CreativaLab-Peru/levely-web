import { Helmet } from "react-helmet-async"

export interface Miga {
  nombre: string
  path: string
}

interface PreguntaFaq {
  pregunta: string
  respuesta: string
}

interface SeoProps {
  title: string
  description: string
  path: string // ej: "/pro"
  image?: string // URL absoluta, default og-image.png
  type?: "website" | "article"
  /** Para páginas transaccionales (/gracias, /confirmacion): no deben
   *  aparecer en Google ni competir con la home por la misma intención. */
  noIndex?: boolean
  /** Ruta de migas para el schema BreadcrumbList, de raíz a la página actual.
   *  No hace falta incluir Inicio: se antepone solo. */
  breadcrumbs?: Miga[]
  /** Preguntas de la página para el schema FAQPage (rich snippet en Google). */
  faq?: PreguntaFaq[]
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
  breadcrumbs,
  faq,
}: SeoProps) {
  const url = `${SITE_URL}${path}`
  const ogImage = image ?? DEFAULT_IMAGE
  const fullTitle = `${title} | Levely`

  const schemaBreadcrumbs = breadcrumbs && {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ nombre: "Inicio", path: "/" }, ...breadcrumbs].map(
      ({ nombre, path: miga }, indice) => ({
        "@type": "ListItem",
        position: indice + 1,
        name: nombre,
        item: `${SITE_URL}${miga}`,
      })
    ),
  }

  const schemaFaq = faq && {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(({ pregunta, respuesta }) => ({
      "@type": "Question",
      name: pregunta,
      acceptedAnswer: { "@type": "Answer", text: respuesta },
    })),
  }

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
      <meta property="og:locale" content="es_PE" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {schemaBreadcrumbs && (
        <script type="application/ld+json">
          {JSON.stringify(schemaBreadcrumbs)}
        </script>
      )}
      {schemaFaq && (
        <script type="application/ld+json">{JSON.stringify(schemaFaq)}</script>
      )}
    </Helmet>
  )
}
