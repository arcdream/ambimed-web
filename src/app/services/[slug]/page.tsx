import { notFound, redirect } from 'next/navigation'
import { ServiceLandingPage } from '@/components/service-landing/ServiceLandingPage'
import { config } from '@/data/config'
import {
  getAllServiceSlugs,
  getRegionalServiceRedirectPath,
  getServiceLandingBySlug,
} from '@/data/serviceLandings'
import { buildServiceLandingJsonLd, getServiceLandingCanonicalUrl } from '@/lib/serviceLandingRoute'

export async function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const landing = getServiceLandingBySlug(slug)
  if (!landing) return { title: 'Service Not Found' }

  const url = getServiceLandingCanonicalUrl(landing)

  return {
    title: landing.seo.title,
    description: landing.seo.description,
    keywords: landing.seo.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: landing.seo.title,
      description: landing.seo.description,
      url,
      type: 'website',
      images: [{ url: `${config.siteUrl}${landing.image}`, alt: landing.hero.title }],
    },
  }
}

export default async function ServiceLandingRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  const regionalRedirect = getRegionalServiceRedirectPath(slug)
  if (regionalRedirect) redirect(regionalRedirect)

  const landing = getServiceLandingBySlug(slug)
  if (!landing) notFound()

  const jsonLd = buildServiceLandingJsonLd(landing)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServiceLandingPage landing={landing} />
    </>
  )
}
