import { config } from '@/data/config'

type ServiceLanding = {
  slug: string
  region?: string
  image: string
  seo: { title: string; description: string; keywords: string }
  hero: { eyebrow: string; title: string }
  faqs: Array<{ q: string; a: string }>
}

export function getServiceLandingUrlPath(landing: Pick<ServiceLanding, 'slug' | 'region'>): string {
  if (landing.region) {
    return `/services/${landing.slug}/${landing.region}`
  }
  return `/services/${landing.slug}`
}

export function getServiceLandingCanonicalUrl(landing: ServiceLanding): string {
  return `${config.siteUrl}${getServiceLandingUrlPath(landing)}`
}

export function buildServiceLandingJsonLd(landing: ServiceLanding) {
  const url = getServiceLandingCanonicalUrl(landing)

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: config.siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${config.siteUrl}/#services` },
          { '@type': 'ListItem', position: 3, name: landing.hero.eyebrow, item: url },
        ],
      },
      {
        '@type': 'MedicalBusiness',
        name: 'Ambimed Healthcare',
        url: config.siteUrl,
        telephone: config.contact.phone,
        email: config.contact.email,
        areaServed: config.citiesOperating,
      },
      {
        '@type': 'Service',
        name: landing.hero.title,
        description: landing.seo.description,
        url,
        provider: { '@type': 'Organization', name: 'Ambimed Healthcare', url: config.siteUrl },
        areaServed: { '@type': 'Country', name: 'India' },
      },
      {
        '@type': 'FAQPage',
        mainEntity: landing.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      },
    ],
  }
}
