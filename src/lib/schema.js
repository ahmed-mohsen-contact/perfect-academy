import site from '../config/site'

const baseUrl = site.domain.replace(/\/$/, '')

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: site.name,
    alternateName: site.latinName,
    url: baseUrl,
    logo: `${baseUrl}/logo.svg`,
    description: site.description,
    areaServed: {
      '@type': 'Country',
      name: site.country,
    },
    knowsLanguage: ['ar', 'en'],
    sameAs: Object.values(site.social).filter(Boolean),
  }
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    url: baseUrl,
    inLanguage: 'ar',
  }
}

export function homeSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [organizationSchema(), websiteSchema()],
  }
}

export function faqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

export function articleSchema(post) {
  const url = `${baseUrl}${post.url}`
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: 'ar',
    articleSection: post.category,
    author: {
      '@type': 'Organization',
      name: site.name,
      url: baseUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: site.name,
      url: baseUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${baseUrl}/logo.svg`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    ...(site.ogImage ? { image: `${baseUrl}${site.ogImage}` } : {}),
  }
}

export function blogSchema(posts) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: `مدونة ${site.name}`,
    url: `${baseUrl}/blog`,
    inLanguage: 'ar',
    blogPost: posts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      url: `${baseUrl}${post.url}`,
    })),
  }
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${baseUrl}${item.path}`,
    })),
  }
}
