import { Helmet } from 'react-helmet-async'

const SITE = 'https://www.vigilskincare.com'
// Swap for a real 1200×630 og-image.jpg hosted on your own domain before
// launch — hotlinked photos are fine for development but social platforms
// cache OG images aggressively, so host your own for production.
const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1200&q=80'

/**
 * Drop <SEO ... /> at the top of any page/route to set its title, meta
 * description, canonical URL, Open Graph/Twitter tags, and optional
 * JSON-LD structured data (pass a plain object as `jsonLd`).
 */
export default function SEO({
  title,
  description,
  path = '/',
  image = DEFAULT_IMAGE,
  jsonLd,
  noindex = false,
}) {
  const url = `${SITE}${path}`
  const fullTitle = title ? `${title} · Vigil` : 'Vigil — Eye Cream for Eyes That Don\'t Rest'

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:type" content="website" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      )}
    </Helmet>
  )
}
