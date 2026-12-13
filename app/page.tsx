import type { Metadata } from 'next'
import { buildPageMetadata, buildSpeakableSchema, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage } from '@/lib/hero-images'
import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { TrustBar } from '@/components/trust-bar'
import { GoogleProofStrip } from '@/components/google-proof-strip'
import { AiAuditScanner } from '@/components/ai-audit-scanner'
import { CompetitorIntel } from '@/components/competitor-intel'
import { Shift } from '@/components/shift'
import { Engine } from '@/components/engine'
import { HomePortfolioStrip } from '@/components/home-portfolio-strip'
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

const homePageSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: 'Lion Heart Advertising | NJ AI SEO, AEO & Voice Agency',
      description:
        'Atlantic Highlands, NJ & Delray Beach, FL agency for SEO, AEO, GEO, Next.js web design, and 24/7 AI Voice lead capture starting at $499/mo.',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#agency` },
      primaryImageOfPage: { '@id': `${SITE_URL}#primaryimage` },
      speakable: buildSpeakableSchema(['h1', '#direct-answer p', '#monmouth-guide blockquote']),
    },
    buildImageObjectSchema('hero-home', SITE_URL),
    {
      '@type': 'OfferCatalog',
      '@id': `${SITE_URL}/#offers`,
      name: 'Lion Heart Advertising Month-to-Month & Sprint Pricing',
      itemListElement: [
        { '@type': 'Offer', name: 'AI Voice & Local Map Pack Rescue Plan', price: '499.00', priceCurrency: 'USD' },
        { '@type': 'Offer', name: 'Autonomous SEO + AEO + GEO Growth Engine', price: '995.00', priceCurrency: 'USD' },
        { '@type': 'Offer', name: '14-Day Next.js + AEO Launch Sprint (One-Time Build)', price: '1995.00', priceCurrency: 'USD' },
      ],
    },
  ],
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homePageSchema) }}
      />
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <TrustBar />
        <GoogleProofStrip />
        <AiAuditScanner />
        <CompetitorIntel />
        <Shift />
        <Engine />
        <HomePortfolioStrip />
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
