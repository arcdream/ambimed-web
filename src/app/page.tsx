import type { Metadata } from 'next'
import { MarketingSite } from '@/components/MarketingSite'

export const metadata: Metadata = {
  title: 'Hire Nursing, Mother Baby Care, Geriatric Care Services for Home at Delhi NCR | Ambimed Healthcare',
  description:
    'Book professional home nursing, mother baby care services in Delhi NCR at affordable prices. Certified & verified caregivers and nurses, transparent pricing.',
}

export default function HomePage() {
  return <MarketingSite />
}
