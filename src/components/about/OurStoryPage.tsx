'use client'

import Link from 'next/link'
import { HeartHandshake, IndianRupee, Users, Wallet } from 'lucide-react'
import { Reveal } from '@/components/motion/Reveal'
import { MarketingPageShell } from '@/components/layout/MarketingPageShell'
import { Mission } from '@/components/Mission'
import './OurStoryPage.css'

const STORY_IMAGE = '/assets/about-our-story-hero.png'

const FEATURES = [
  { icon: Users, label: 'Well-trained, well-groomed caregivers' },
  { icon: IndianRupee, label: 'Transparent billing and clear pricing' },
  { icon: Wallet, label: 'Reasonable rates for families' },
  { icon: HeartHandshake, label: 'Committed to serving society' },
]

export function OurStoryPage() {
  return (
    <MarketingPageShell mainClassName="marketing-page-main--flush">
      <section className="section our-story-section" aria-labelledby="our-story-heading">
        <div className="container our-story-grid">
          <Reveal className="our-story-copy" y={16}>
            <h1 id="our-story-heading" className="our-story-heading">
              About Ambimed Healthcare
            </h1>
            <p className="our-story-subheading">Trusted care at your doorstep</p>
            <p className="our-story-text">
              We bring trusted healthcare to your doorstep—elder care, physiotherapy, home nurses,
              and mother &amp; baby care. Our mission is to make quality care accessible and affordable.
            </p>
            <p className="our-story-text">
              We are motivated by serving society. Every caregiver is well trained and well groomed,
              and we keep our pricing very reasonable so more families can benefit.
            </p>
            <ul className="our-story-features">
              {FEATURES.map(({ icon: Icon, label }) => (
                <li key={label}>
                  <span className="our-story-features__icon" aria-hidden>
                    <Icon strokeWidth={1.75} />
                  </span>
                  <span>{label}</span>
                </li>
              ))}
            </ul>
            <div className="our-story-actions">
              <Link href="/about/why-ambimed" className="our-story-btn our-story-btn--primary">
                Why choose Ambimed →
              </Link>
              <Link href="/about/recognition" className="our-story-btn our-story-btn--outline">
                Our recognition →
              </Link>
            </div>
          </Reveal>

          <Reveal className="our-story-visual" delay={0.08} y={20}>
            <div className="our-story-image-wrap">
              <img
                src={STORY_IMAGE}
                alt="Ambimed home healthcare — easy booking, transparent billing, and trusted caregivers at your doorstep"
                width={800}
                height={600}
                loading="eager"
              />
            </div>
          </Reveal>
        </div>
      </section>
      <Mission />
    </MarketingPageShell>
  )
}
