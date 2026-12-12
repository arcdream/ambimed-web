import type { Service, ServiceSubtype } from '@/client-app/types/models'
import { serviceLandings } from '@/data/serviceLandings'

/** Card accent classes — visual only, not business data */
const PRICING_ACCENTS = ['teal', 'rose', 'violet', 'amber'] as const
const PRICING_ALL_ACCENTS = [...PRICING_ACCENTS, 'blue'] as const

/** Booking service types hidden from the public site (e.g. discontinued offerings) */
export const EXCLUDED_BOOKING_SERVICE_TYPE_IDS = new Set(['2'])

const PRICING_ACCENT_BY_SERVICE_ID: Record<string, PricingAccent> = {
  '1': 'blue',
  '3': 'rose',
  '5': 'teal',
  '6': 'amber',
}

function getPricingAccent(serviceId: string, index: number): PricingAccent {
  if (PRICING_ACCENT_BY_SERVICE_ID[serviceId]) {
    return PRICING_ACCENT_BY_SERVICE_ID[serviceId]
  }
  return PRICING_ACCENTS[index % PRICING_ACCENTS.length]
}

/** Stable URL paths for existing service landing pages */
const LEGACY_PATH_BY_SERVICE_ID: Record<string, string> = {
  '1': 'home-nurse/delhi-ncr',
  '3': 'mother-baby-care/delhi-ncr',
  '5': 'caregiver-assistant/delhi-ncr',
  '6': 'geriatric-care/delhi-ncr',
}

function isPublicService(service: Pick<Service, 'id'>): boolean {
  return !EXCLUDED_BOOKING_SERVICE_TYPE_IDS.has(service.id)
}

const PREVIEW_IMAGE_BY_SERVICE_ID = Object.fromEntries(
  serviceLandings.map((landing) => [landing.bookingServiceTypeId, landing.image]),
) as Record<string, string>

export type PricingAccent = (typeof PRICING_ALL_ACCENTS)[number]

export type PricingTier = {
  id: string
  name: string
  shiftLabel: string
  listPrice: number
  dealPrice: number
  savings: number
}

export type PricingPlan = {
  id: string
  bookingServiceTypeId: string
  title: string
  shortTitle: string
  description: string
  icon: string
  accent: PricingAccent
  tiers: PricingTier[]
  daily: number
  discountedDaily: number
  monthly: number
  discountedMonthly: number
  maxSavings: number
  bookHref: string
  serviceHref: string
}

export type ServiceNavLink = {
  id: string
  name: string
  slug: string
  href: string
}

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function getServiceSlug(service: Pick<Service, 'id' | 'name'>): string {
  const path = LEGACY_PATH_BY_SERVICE_ID[service.id]
  if (path) return path.split('/')[0]
  return slugify(service.name)
}

export function getServicePath(service: Pick<Service, 'id' | 'name'>): string {
  return LEGACY_PATH_BY_SERVICE_ID[service.id] ?? getServiceSlug(service)
}

export function getServicePreviewImage(serviceId: string): string | null {
  return PREVIEW_IMAGE_BY_SERVICE_ID[serviceId] ?? null
}

/** Map Supabase `service_types.icon` to ServiceIcon keys */
export function mapDbIconToUi(dbIcon: string): string {
  const key = dbIcon?.trim().toLowerCase()
  const map: Record<string, string> = {
    medical: 'nurse',
    fitness: 'physio',
    'baby-carriage': 'baby',
    elderly: 'elder',
    accessibility: 'accessibility',
    bandage: 'nurse',
  }
  return map[key] ?? 'elder'
}

function shiftLabelFromSubtype(sub: ServiceSubtype): string {
  const name = sub.shiftTypeName?.trim()
  const hours = sub.shiftDurationHours
  if (name && hours) return `${name} · ${hours}H`
  if (name) return name
  if (hours) return `${hours}H session`
  return 'Per visit'
}

function applyDiscount(price: number, discountPct: number): number {
  if (!discountPct || discountPct <= 0) return price
  return Math.round((price * (100 - discountPct)) / 100)
}

function monthlyFromDaily(daily: number): number {
  return Math.round(daily * 30)
}

function buildTiers(subtypes: ServiceSubtype[], discountPct: number): PricingTier[] {
  return subtypes.map((sub) => {
    const listPrice = Number(sub.price)
    const dealPrice = applyDiscount(listPrice, discountPct)
    return {
      id: sub.id,
      name: sub.userFriendlyName || sub.subtypeName,
      shiftLabel: shiftLabelFromSubtype(sub),
      listPrice,
      dealPrice,
      savings: listPrice - dealPrice,
    }
  })
}

export function buildPricingPlans(services: Service[], discountPct: number): PricingPlan[] {
  return services
    .filter(isPublicService)
    .filter((s) => s.subtypes?.length)
    .map((service, index) => {
      const tiers = buildTiers(service.subtypes ?? [], discountPct)
      const lowestDeal = tiers.reduce((min, t) => (t.dealPrice < min ? t.dealPrice : min), tiers[0].dealPrice)
      const lowestList = tiers.reduce((min, t) => (t.listPrice < min ? t.listPrice : min), tiers[0].listPrice)
      const maxSavings = tiers.reduce((max, t) => (t.savings > max ? t.savings : max), 0)
      const path = getServicePath(service)

      return {
        id: path.split('/')[0],
        bookingServiceTypeId: service.id,
        title: service.name,
        shortTitle: service.name,
        description: service.description,
        icon: mapDbIconToUi(service.icon),
        accent: getPricingAccent(service.id, index),
        tiers,
        daily: lowestList,
        discountedDaily: lowestDeal,
        monthly: monthlyFromDaily(lowestList),
        discountedMonthly: monthlyFromDaily(lowestDeal),
        maxSavings,
        bookHref: `/app/book/${service.id}`,
        serviceHref: `/services/${path}`,
      }
    })
}

export function buildServiceNavLinks(services: Service[]): ServiceNavLink[] {
  return services.filter(isPublicService).map((service) => {
    const path = getServicePath(service)
    return {
      id: service.id,
      name: service.name,
      slug: path.split('/')[0],
      href: `/services/${path}`,
    }
  })
}
