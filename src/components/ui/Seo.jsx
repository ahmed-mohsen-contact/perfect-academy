import { Head } from 'vite-react-ssg'
import site from '../../config/site'

const baseUrl = site.domain.replace(/\/$/, '')

function absoluteUrl(path) {
  if (!path) return baseUrl
  if (/^https?:\/\//.test(path)) return path
  return `${baseUrl}${path}`
}

export function Seo({
  title,
  description = site.description,
  path = '/',
  type = 'website',
  image,
  noindex = false,
  jsonLd,
  article,
}) {
  const fullTitle =
    path === '/'
      ? `${site.name} | ${site.tagline}`
      : `${title} | ${site.name}`
  const canonical = path === '/' ? `${baseUrl}/` : `${baseUrl}${path}`
  const ogImage = image || site.ogImage
  const ogImageUrl = ogImage ? absoluteUrl(ogImage) : null
  const json = jsonLd
    ? JSON.stringify(jsonLd).replace(/</g, '\\u003c')
    : null

  return (
    <>
      <Head>
        <title>{fullTitle}</title>
        <meta name="description" content={description} />
        {noindex ? null : <link rel="canonical" href={canonical} />}
        <meta
          name="robots"
          content={noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'}
        />

        <meta property="og:type" content={type} />
        <meta property="og:locale" content={site.locale} />
        <meta property="og:site_name" content={site.name} />
        <meta property="og:title" content={fullTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
        {ogImageUrl ? <meta property="og:image" content={ogImageUrl} /> : null}

        <meta name="twitter:card" content={ogImageUrl ? 'summary_large_image' : 'summary'} />
        <meta name="twitter:title" content={fullTitle} />
        <meta name="twitter:description" content={description} />
        {ogImageUrl ? <meta name="twitter:image" content={ogImageUrl} /> : null}

        {article ? (
          <>
            <meta property="article:published_time" content={article.date} />
            <meta property="article:section" content={article.category} />
            <meta property="article:author" content={site.name} />
          </>
        ) : null}
      </Head>

      {/* JSON-LD داخل body: مدعوم من محركات البحث ويُضمن في HTML الثابت */}
      {json ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
      ) : null}
    </>
  )
}

export default Seo
