import type { Metadata } from 'next'
import Link from 'next/link'
import { buildPageMetadata, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage } from '@/lib/hero-images'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'

const hero = getHeroImage('hero-trust')
const pageUrl = `${SITE_URL}/terms`

export const metadata: Metadata = buildPageMetadata({
  path: '/terms',
  title: 'Terms of Service | Lion Heart Advertising (NJ & FL)',
  description:
    'Terms of Service for Lion Heart Advertising covering website use, month-to-month service billing, 100% client asset ownership, and AI tool disclaimers.',
  image: hero.publicPath,
  imageAlt: hero.alt,
})

export default function TermsPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      buildImageObjectSchema('hero-trust', pageUrl),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Terms of Service', item: pageUrl },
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
            { label: 'Terms of Service' },
          ]}
          eyebrow="TRANSPARENT TERMS • 100% CLIENT ASSET OWNERSHIP"
          title="Terms of Service"
          lead="Effective Date: December 9, 2026 • Lion Heart Advertising (Atlantic Highlands, NJ & Delray Beach, FL)"
        />

        <section className="lh-section">
          <div className="lh-wrap-narrow">
            <article className="lh-prose">
              <h2>1. Acceptance of Terms</h2>
              <p>
                By accessing or using <strong>lionheartadvertising.com</strong>, our free DIY Outsourcing Guides, or our interactive AI Visibility &amp; AEO Scanner, you agree to these Terms of Service. If you engage Lion Heart Advertising for paid marketing, SEO, AEO, GEO, Next.js web development, or 24/7 AI Voice services, your written service proposal supplements these general website terms.
              </p>

              <h2>2. Month-to-Month Flexibility &amp; 100% Client Ownership</h2>
              <p>
                Standard monthly service tiers: including our $499/month AI Voice &amp; Local Map Pack Rescue plan and $995/month Autonomous SEO + AEO + GEO Growth Engine: operate strictly month-to-month unless an enterprise client explicitly requests a custom multi-quarter Digital PR or software build schedule.
              </p>
              <p>
                Upon payment in full for completed work, clients retain 100% ownership of their registered domain names, Google Business Profiles, analytics accounts, original creative assets, and custom-built website codebases. We never hold client domains or websites hostage.
              </p>

              <h2>3. Free Diagnostic Tools &amp; Educational DIY Guides</h2>
              <p>
                Our interactive homepage AI &amp; AEO Scanner and our <Link href="/diy">DIY Outsourcing Guides</Link> are provided for educational and benchmark estimation purposes. Third-party freelance marketplaces referenced in our DIY guides operate independently under their own terms.
              </p>

              <h2>4. Search Engine &amp; AI Platform Standards</h2>
              <p>
                All SEO, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), and AI Optimization (AIO) work performed by Lion Heart Advertising adheres strictly to Google Search Essentials, Bing Webmaster Guidelines, and legitimate Schema.org structured data standards.
              </p>

              <h2>5. Cancellations, Governing Law &amp; Direct Contact</h2>
              <p>
                Because standard monthly plans carry zero long-term contracts, you may pause or cancel upcoming monthly billing prior to your next cycle simply by calling <a href="tel:7327574841">(732) 757-4841</a> or contacting our office at <strong>66 West Washington Ave, Atlantic Highlands, NJ 07716</strong> with zero exit penalties. These Terms are governed by the laws of the State of New Jersey. See also our <Link href="/privacy-policy">Privacy Policy</Link>.
              </p>

              <h2 id="image-license">6. Image Copyright &amp; Licensing</h2>
              <p>
                All original photographs, brand graphics, hero imagery, and case-study visuals published on <strong>lionheartadvertising.com</strong> are © 2009–2026 Lion Heart Advertising (all rights reserved) unless explicitly credited otherwise. Editorial, press, or commercial image reuse requires written permission and attribution to <strong>Lion Heart Advertising</strong>. To request media usage or licensing rights, submit a request via our <Link href="/contact">Contact page</Link> or call <a href="tel:7327574841">(732) 757-4841</a>.
              </p>

              <h2 id="sms-terms">7. SMS / Text Messaging Terms &amp; Opt-Out Policy</h2>
              <p>
                When you check the optional SMS consent box on any <strong>lionheartadvertising.com</strong> intake form, live audit scanner, or calendar booking page, or text/call a Lion Heart Advertising business line requesting follow-up, you agree to receive conversational SMS messages from <strong>Lion Heart Advertising</strong> regarding your site audit, appointment reminders, or service inquiry.
              </p>
              <ul>
                <li>
                  <strong>Frequency &amp; Rates:</strong> Message frequency varies based on your inquiry and scheduled calls. Standard message and data rates from your wireless carrier may apply.
                </li>
                <li>
                  <strong>Cancel Anytime:</strong> Reply <strong>STOP</strong> at any time to immediately unsubscribe from SMS messages. You will receive a single confirmation text and no further messages unless you opt in again.
                </li>
                <li>
                  <strong>Support &amp; Carrier Notice:</strong> Reply <strong>HELP</strong> for assistance, call <a href="tel:7327574841">(732) 757-4841</a>, or use our <Link href="/contact">Contact page</Link>. Wireless carriers are not liable for delayed or undelivered messages. Mobile opt-in data and consent are never sold or shared with third parties for marketing; see Section 4 of our <Link href="/privacy-policy">Privacy Policy</Link>.
                </li>
              </ul>
            </article>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
