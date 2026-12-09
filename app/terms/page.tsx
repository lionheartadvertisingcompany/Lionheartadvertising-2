import type { Metadata } from 'next'
import Link from 'next/link'
import { buildPageMetadata, SITE_URL } from '@/lib/seo'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = buildPageMetadata({
  path: '/terms',
  title: 'Terms of Service | Lion Heart Advertising (NJ & FL)',
  description:
    'Terms of Service for Lion Heart Advertising covering website use, month-to-month service billing, 100% client asset ownership, and AI tool disclaimers.',
})

export default function TermsPage() {
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Terms of Service', item: `${SITE_URL}/terms` },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <SiteHeader />
      <main className="min-h-screen bg-background pt-16 pb-20 text-foreground lg:pt-24">
        <section className="border-b border-[#8c742b]/30 bg-gradient-to-br from-[#0b132b] via-[#0b3655] to-[#0504aa] py-16 text-white">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#dd9933]">
              TRANSPARENT TERMS • ZERO LOCK-IN
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Terms of Service
            </h1>
            <p className="mt-4 text-base text-white/85">
              Effective Date: December 9, 2026 • Lion Heart Advertising (Atlantic Highlands, NJ &amp; Delray Beach, FL)
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <article className="lh-prose">
              <h2>1. Acceptance of Terms</h2>
              <p>
                By accessing or using <strong>lionheartadvertising.com</strong>, our free DIY Outsourcing Guides, or our interactive AI Visibility &amp; AEO Scanner, you agree to these Terms of Service. If you engage Lion Heart Advertising for paid marketing, SEO, AEO, GEO, Next.js web development, or 24/7 AI Voice services, your written service proposal or monthly order form supplements these general website terms.
              </p>

              <h2>2. Month-to-Month Flexibility &amp; Client Ownership</h2>
              <p>
                We built Lion Heart Advertising to eliminate predatory 12-month agency lock-in contracts. Standard monthly service tiers (including our $499/month AI Voice &amp; Local Map Pack Rescue plan and $995/month Autonomous SEO + AEO + GEO Growth Engine) operate strictly month-to-month unless an enterprise client explicitly requests a custom multi-quarter Digital PR or software build schedule.
              </p>
              <p>
                Upon payment in full for completed work, clients retain 100% ownership of their registered domain names, Google Business Profiles, analytics accounts, original creative assets, and bespoke website codebases. We never hold client domains or websites hostage.
              </p>

              <h2>3. Free Diagnostic Tools &amp; Educational DIY Guides</h2>
              <p>
                Our interactive homepage AI &amp; AEO Scanner and our <Link href="/diy">DIY Outsourcing Guides</Link> are provided for educational and benchmark estimation purposes. Estimated annual retainer savings and diagnostic scorecards reflect regional Monmouth County, NJ and Palm Beach County, FL market benchmarks and do not constitute an individualized legal or financial guarantee prior to a direct account audit. Third-party freelance marketplaces mentioned in our DIY guides (such as Legiit) operate independently under their own terms.
              </p>

              <h2>4. Search Engine &amp; AI Platform Guidelines</h2>
              <p>
                All SEO, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), and AI Optimization (AIO) work performed by Lion Heart Advertising adheres strictly to Google Search Essentials, Bing Webmaster Guidelines, and legitimate Schema.org structured data standards. While we engineer every campaign for maximum measurable return on investment, no agency controls third-party search algorithm timing directly.
              </p>

              <h2>5. Intellectual Property &amp; Acceptable Use</h2>
              <p>
                All original copy, visual branding, code, and proprietary methodologies published on lionheartadvertising.com belong to Lion Heart Advertising. You agree not to scrape, misuse, overload, or attempt unauthorized access to any portion of this website or its APIs.
              </p>

              <h2>6. Client Responsibilities &amp; Cancellation Notice</h2>
              <p>
                To deliver fast, accurate local rankings and 24/7 AI call answering, clients agree to supply truthful business credentials, accurate service areas, and lawful licensing details across their Atlantic Highlands, Monmouth County, Delray Beach, or national listings. Because standard monthly plans carry zero long-term contracts, you may pause or cancel upcoming monthly billing before the next billing cycle simply by emailing or calling our team directly at <a href="tel:7327574841">(732) 757-4841</a>—with zero exit penalties and full handoff of all owned assets, including domains, analytics, Google Business Profiles, and custom web repositories. We also maintain transparent written scopes for any optional Digital PR, paid advertising, or custom software projects so you always know exact deliverables and pricing upfront.
              </p>

              <h2>7. Limitation of Liability &amp; Governing Law</h2>
              <p>
                Lion Heart Advertising provides website materials and marketing services on a commercially reasonable, professional basis and is not liable for indirect or consequential damages arising from third-party search engine, carrier, or hosting outages beyond our control. These Terms are governed by the laws of the State of New Jersey. For questions regarding billing, cancellations, or service scopes, contact Lion Heart Advertising at <strong>66 West Washington Ave, Atlantic Highlands, NJ 07716</strong>, call <a href="tel:7327574841">(732) 757-4841</a>, or visit our <Link href="/contact">Contact page</Link>. Please also review our <Link href="/privacy-policy">Privacy Policy</Link>.
              </p>
            </article>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
