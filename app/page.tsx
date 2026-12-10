import type { Metadata } from 'next'
import { buildPageMetadata, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage } from '@/lib/hero-images'
import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { TrustBar } from '@/components/trust-bar'
import { AiAuditScanner } from '@/components/ai-audit-scanner'
import { CompetitorIntel } from '@/components/competitor-intel'
import { Shift } from '@/components/shift'
import { Engine } from '@/components/engine'
import { Economics } from '@/components/economics'
import { Process } from '@/components/process'
import { HumanTouch } from '@/components/human-touch'
import { HomeBlogStrip } from '@/components/home-blog-strip'
import { MonmouthEditorial } from '@/components/monmouth-editorial'
import { CTA } from '@/components/cta'
import { SiteFooter } from '@/components/site-footer'

const hero = getHeroImage('hero-home')

export const metadata: Metadata = buildPageMetadata({
  path: '/',
  title: 'Lion Heart Advertising | NJ AI SEO, AEO & Voice Agency',
  description:
    'Atlantic Highlands, NJ & Delray Beach, FL agency for SEO, AEO, GEO, Next.js web design, and 24/7 AI Voice lead capture starting at $499/mo.',
  image: hero.publicPath,
  imageAlt: hero.alt,
})

const homeLocalBusinessSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['AdvertisingAgency', 'LocalBusiness'],
      '@id': `${SITE_URL}/#agency`,
      name: 'Lion Heart Advertising',
      url: SITE_URL,
      image: { '@id': `${SITE_URL}#primaryimage` },
      telephone: '+1-732-757-4841',
      priceRange: '$$',
      geo: { '@type': 'GeoCoordinates', latitude: 40.4079, longitude: -74.0343 },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '09:00',
          closes: '17:00',
        },
      ],
      areaServed: [
        {
          '@type': 'GeoCircle',
          geoMidpoint: { '@type': 'GeoCoordinates', latitude: 40.4079, longitude: -74.0343 },
          geoRadius: '32187',
        },
        {
          '@type': 'GeoCircle',
          geoMidpoint: { '@type': 'GeoCoordinates', latitude: 26.4465, longitude: -80.0956 },
          geoRadius: '32187',
        },
        { '@type': 'AdministrativeArea', name: 'Monmouth County, NJ' },
        { '@type': 'AdministrativeArea', name: 'Palm Beach County, FL' },
        { '@type': 'AdministrativeArea', name: 'Broward County, FL' },
      ],
      department: [
        {
          '@type': 'LocalBusiness',
          name: 'Lion Heart Advertising — Delray Beach Hub',
          telephone: '+1-732-757-4841',
          geo: { '@type': 'GeoCoordinates', latitude: 26.4465, longitude: -80.0956 },
          address: {
            '@type': 'PostalAddress',
            streetAddress: '2235 Spring Harbor Drive',
            addressLocality: 'Delray Beach',
            addressRegion: 'FL',
            postalCode: '33445',
            addressCountry: 'US',
          },
        },
        {
          '@type': 'LocalBusiness',
          name: 'Lion Heart Advertising — Newark Metro Office',
          telephone: '+1-732-757-4841',
          address: {
            '@type': 'PostalAddress',
            streetAddress: '86 Bloomfield Ave',
            addressLocality: 'Newark',
            addressRegion: 'NJ',
            postalCode: '07104',
            addressCountry: 'US',
          },
        },
      ],
      makesOffer: [
        { '@type': 'Offer', name: 'AI Voice & Local Map Pack Rescue Plan', price: '499.00', priceCurrency: 'USD' },
        { '@type': 'Offer', name: 'Autonomous SEO + AEO + GEO Growth Engine', price: '995.00', priceCurrency: 'USD' },
      ],
    },
    buildImageObjectSchema('hero-home', SITE_URL),
  ],
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeLocalBusinessSchema) }}
      />
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <TrustBar />
        <AiAuditScanner />
        <CompetitorIntel />
        <Shift />
        <Engine />
        <Economics />
        <Process />
        <HumanTouch />
        <HomeBlogStrip />
        <MonmouthEditorial />
        <CTA />
      </main>
      <SiteFooter />
    </>
  )
}
