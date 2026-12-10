import type { Metadata } from 'next'
import Link from 'next/link'
import { buildPageMetadata, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage } from '@/lib/hero-images'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'

const hero = getHeroImage('hero-trust')
const pageUrl = `${SITE_URL}/privacy-policy`

export const metadata: Metadata = buildPageMetadata({
  path: '/privacy-policy',
  title: 'Privacy Policy & SMS Disclosures | Lion Heart Advertising',
  description:
    'Read Lion Heart Advertising’s Privacy Policy covering website analytics, contact forms, A2P 10DLC SMS opt-in/STOP rules, and client data security.',
  image: hero.publicPath,
  imageAlt: hero.alt,
})

export default function PrivacyPolicyPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      buildImageObjectSchema('hero-trust', pageUrl),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: pageUrl },
        ],
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteHeader />
      <main id="main-content">
        <PageHero
          imageKey="hero-trust"
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Privacy Policy' },
          ]}
          eyebrow="TRUST & DATA PROTECTION // ZERO DATA SELLING"
          title="Privacy Policy & SMS Disclosures"
          lead="Effective Date: December 9, 2026 • Lion Heart Advertising (Atlantic Highlands, NJ & Delray Beach, FL)"
        />

        <section className="lh-section">
          <div className="lh-wrap-narrow">
            <article className="lh-prose">
              <h2>1. Who We Are &amp; What This Policy Covers</h2>
              <p>
                Lion Heart Advertising (&ldquo;Lion Heart,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;), headquartered at 66 West Washington Ave, Atlantic Highlands, NJ 07716 with offices in Delray Beach, FL (2235 Spring Harbor Drive) and Newark, NJ (86 Bloomfield Ave), respects your privacy and handles personal and business data with strict transparency. This Privacy Policy explains how we collect, use, protect, and store information when you visit <strong>lionheartadvertising.com</strong>, submit a consultation request, run our AI Visibility Scanner, or communicate with us by phone or SMS.
              </p>

              <h2>2. Information We Collect</h2>
              <p>We only collect information necessary to respond to your inquiry, audit your digital visibility, and deliver contracted marketing services:</p>
              <ul>
                <li>
                  <strong>Contact &amp; Consultation Details:</strong> Your name, business name, email address, phone number, website URL, target town or zip code, and project goals submitted voluntarily through our forms or phone calls.
                </li>
                <li>
                  <strong>Technical &amp; Analytics Data:</strong> Standard, aggregated website performance telemetry (such as page views, device type, browser family, and referring URL) used strictly to keep our site fast, secure, and helpful.
                </li>
                <li>
                  <strong>Inbound Call &amp; Missed-Call SMS Logs:</strong> When you call (732) 757-4841 or interact with our after-hours AI Voice Receptionist or missed-call SMS text-back, we record call timestamps, caller inquiry notes, and scheduling preferences solely to fulfill your request.
                </li>
              </ul>

              <h2>3. How We Use Your Information (Zero Data Selling)</h2>
              <p>
                We never sell, rent, or trade your personal contact details, phone numbers, or business leads to third-party lead brokers or marketing lists. Information collected through our website or phone systems is used exclusively to prepare requested audits, schedule consultations, send requested appointment confirmations, and maintain website security.
              </p>

              <h2>4. SMS / Text Messaging &amp; A2P 10DLC Compliance</h2>
              <p>
                If you provide your phone number via our website forms or call a Lion Heart Advertising phone line and request follow-up or missed-call rescue text assistance, you may receive conversational SMS messages related directly to your inquiry or scheduled appointment. Message frequency varies based on your conversation. Message and data rates may apply.
              </p>
              <p>
                <strong>Opt-Out &amp; Help Rights:</strong> You may opt out of SMS messages at any time by replying <strong>STOP</strong>. For help, reply <strong>HELP</strong> or call <a href="tel:7327574841">(732) 757-4841</a>. Mobile opt-in data and SMS consent will <strong>never</strong> be shared with third parties or affiliates for marketing or promotional purposes.
              </p>

              <h2>5. Security, Data Retention &amp; NJ / FL Privacy Rights</h2>
              <p>
                Our website is served exclusively over HTTPS with strict transport security headers. Residents of New Jersey (including the New Jersey Data Privacy Act) and Florida may request access to, correction of, or deletion of their inquiry records at no cost by reaching out through our <Link href="/contact">Contact page</Link> or calling <a href="tel:7327574841">(732) 757-4841</a>. Please also review our <Link href="/terms">Terms of Service</Link>.
              </p>
            </article>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
