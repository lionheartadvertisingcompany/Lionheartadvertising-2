import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { buildPageMetadata, SITE_URL } from '@/lib/seo'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { atlanticHighlandsLocations, locationsBySlug } from '@/lib/locations-data'

const siteUrl = SITE_URL

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return atlanticHighlandsLocations.map((loc) => ({ slug: loc.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const loc = locationsBySlug[slug]
  if (!loc) return {}

  return buildPageMetadata({
    path: `/locations/${loc.slug}`,
    title: loc.metaTitle,
    description: loc.metaDesc,
    type: 'article',
    imageAlt: loc.h1,
  })
}

export default async function LocationDetailPage({ params }: PageProps) {
  const { slug } = await params
  const loc = locationsBySlug[slug]
  if (!loc) {
    notFound()
  }

  const nearby = loc.nearbySlugs
    .map((s) => locationsBySlug[s])
    .filter(Boolean)

  const pageUrl = `${siteUrl}/locations/${loc.slug}`

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: loc.h1,
        description: loc.metaDesc,
        isPartOf: { '@id': `${siteUrl}/#website` },
        about: { '@id': `${siteUrl}/#agency` },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
      },
      {
        '@type': 'ImageObject',
        '@id': `${pageUrl}#primaryimage`,
        url: `${siteUrl}/assets/og-share.jpg`,
        contentUrl: `${siteUrl}/assets/og-share.jpg`,
        width: 1200,
        height: 630,
        name: `${loc.name} Local SEO, AEO & GEO — Lion Heart Advertising`,
        caption: `${loc.h1} serving ${loc.name} (${loc.zipCodes.join(', ')}) along ${loc.corridors.join(', ')}.`,
        creator: { '@id': `${siteUrl}/#agency` },
        contentLocation: {
          '@type': 'Place',
          name: `${loc.name} (${loc.zipCodes.join(', ')})`,
          address: {
            '@type': 'PostalAddress',
            addressLocality: loc.shortName,
            addressRegion: loc.state,
            postalCode: loc.zipCodes[0],
            addressCountry: 'US',
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: loc.lat,
            longitude: loc.lng,
          },
        },
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: `Local SEO, AEO, GEO, AIO & 24/7 AI Voice Marketing in ${loc.name}`,
        provider: { '@id': `${siteUrl}/#agency` },
        areaServed: {
          '@type': 'Place',
          name: `${loc.name} (${loc.zipCodes.join(', ')})`,
          geo: {
            '@type': 'GeoCoordinates',
            latitude: loc.lat,
            longitude: loc.lng,
          },
        },
        offers: [
          {
            '@type': 'Offer',
            name: `AI Voice & Local Map Pack Rescue — ${loc.shortName}`,
            price: '499.00',
            priceCurrency: 'USD',
          },
          {
            '@type': 'Offer',
            name: `Autonomous SEO + AEO + GEO Growth Engine — ${loc.shortName}`,
            price: '995.00',
            priceCurrency: 'USD',
          },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'NJ Service Areas', item: `${siteUrl}/locations` },
          { '@type': 'ListItem', position: 3, name: loc.name, item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: loc.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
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
      <main className="min-h-screen bg-background pt-16 text-foreground lg:pt-24">
        {/* Hero Banner */}
        <section className="border-b border-[#8c742b]/30 bg-gradient-to-br from-[#0b132b] via-[#0b3655] to-[#0504aa] py-16 text-white lg:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 font-mono text-xs text-white/75">
              <Link href="/" className="hover:text-[#dd9933]">Home</Link>
              <span>/</span>
              <Link href="/locations" className="hover:text-[#dd9933]">NJ Service Areas</Link>
              <span>/</span>
              <span className="text-[#dd9933]">{loc.name}</span>
            </nav>

            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#dd9933]">
              {loc.eyebrow}
            </p>
            <h1 className="mt-4 text-balance text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              {loc.h1}
            </h1>
            <p className="mt-6 max-w-3xl text-pretty text-lg leading-relaxed text-white/85">
              {loc.heroLead}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/#ai-audit"
                className="inline-flex items-center gap-2 rounded-full bg-[#ec7834] px-6 py-3.5 text-sm font-bold text-white shadow hover:bg-[#d4621f]"
              >
                Run Free {loc.shortName} AI &amp; AEO Scan ↗
              </Link>
              <a
                href="tel:7327574841"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20"
              >
                Call (732) 757-4841
              </a>
            </div>
          </div>
        </section>

        {/* Quick AEO Direct-Answer Summary & Local Entity Fact Sheet */}
        <section className="border-b border-[#0504aa]/15 bg-[#f6f7f9] py-12">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="rounded-2xl border border-[#0504aa]/20 bg-white p-6 shadow-sm lg:col-span-7">
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#0504aa]">
                  DIRECT ANSWER SUMMARY // VERIFIED LOCAL OVERVIEW
                </p>
                <p className="mt-3 text-base leading-relaxed text-[#0b3655]">
                  {loc.directAnswerSummary}
                </p>
                <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#8c742b]">
                  Key Corridors Covered: {loc.corridors.join(' • ')}
                </p>
              </div>

              <div className="rounded-2xl border border-[#8c742b]/30 bg-[#0b3655] p-6 text-white shadow-sm lg:col-span-5">
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#dd9933]">
                  LOCAL TERRITORY SNAPSHOT
                </p>
                <dl className="mt-4 space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                    <dt className="text-white/75">Distance from NJ HQ</dt>
                    <dd className="font-semibold text-white">{loc.distanceFromHQ}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                    <dt className="text-white/75">Primary ZIP Codes</dt>
                    <dd className="font-semibold text-[#dd9933]">{loc.zipCodes.join(', ')}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                    <dt className="text-white/75">Circumference Ring</dt>
                    <dd className="font-semibold text-white">{loc.ring}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-white/75">Starting Investment</dt>
                    <dd className="font-semibold text-[#ec7834]">$499/mo (No Lock-In)</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Main Long-Form Human-Written Content */}
        <section className="bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <article className="lh-prose">
              {loc.sections.map((sec) => (
                <div key={sec.heading}>
                  <h2>{sec.heading}</h2>
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                  {sec.callout && <blockquote>{sec.callout}</blockquote>}
                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul>
                      {sec.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              {/* Real AI Prompts & 4-Surface Execution Deep-Dive */}
              <h2>What {loc.shortName} Buyers Actually Ask Google, ChatGPT &amp; Perplexity</h2>
              <p>
                Most agencies still write websites around stiff 2012 keyword phrases like &ldquo;best contractor {loc.shortName} NJ&rdquo; repeated twenty times on a thin landing page. Real customers living and working around {loc.corridors[0]} and {loc.corridors[1] || loc.name} do not talk like robots anymore—they speak full, specific questions into their phones and AI assistants. Below are real conversational buyer prompts our AEO, GEO, and AIO engineering targets directly across {loc.zipCodes.join(', ')}:
              </p>
              <ul>
                {loc.aiPromptsTargeted.map((prompt) => (
                  <li key={prompt}>
                    <strong>&ldquo;{prompt}&rdquo;</strong>
                  </li>
                ))}
              </ul>
              <p>
                To earn both top-three Google Map Pack placement and consistent named recommendations across ChatGPT Search, Perplexity, Google AI Overviews, and Claude, your business needs four things working in lockstep: a blazing-fast Next.js web foundation with clean text-to-HTML ratios, structured Schema.org entity proof tied to {loc.name} ({loc.zipCodes.join(', ')}), ongoing 5-star customer review momentum, and a 24/7 bilingual AI Voice Receptionist that answers every phone call in under two rings.
              </p>

              <h3>Industries We Scale Across {loc.name}</h3>
              <p>
                From our Monmouth County headquarters at 66 West Washington Ave in Atlantic Highlands, we build high-ROI local acquisition systems across {loc.shortName}&apos;s highest-value categories:
              </p>
              <ul>
                {loc.keyIndustries.map((ind) => (
                  <li key={ind}>{ind}</li>
                ))}
              </ul>

              <h3>Our 30-Day Launch Roadmap for {loc.shortName} Businesses</h3>
              <p>
                We hate bloated four-month &ldquo;discovery phases&rdquo; where agencies collect $15,000 before a single phone call rings. Here is exactly how we roll out your local growth engine across {loc.name}:
              </p>
              <ol>
                <li>
                  <strong>Days 1–5 — Plug Immediate Lead Leaks:</strong> We activate your 24/7 bilingual AI Voice Receptionist and under-60-second missed-call SMS text-back on your existing phone line, audit your Google Business Profile categories and NAP records across {loc.zipCodes.join(', ')}, and launch automated 5-star review capture.
                </li>
                <li>
                  <strong>Days 6–14 — Deploy Your Clean Technical &amp; AI Foundation:</strong> We build or upgrade your Next.js web architecture for 100/100 Core Web Vitals, embed validated LocalBusiness, Service, GeoCoordinates, and FAQPage JSON-LD schema, and publish machine-readable llms.txt entity files so AI crawlers index your brand accurately.
                </li>
                <li>
                  <strong>Days 15–30 — Expand Local Authority &amp; Compound ROI:</strong> We roll out genuine human-written service and local corridor guides, tune Google Local Service Ads or targeted search campaigns where ROI is immediate, and show you live call logs, rescued SMS conversations, and ranking gains—with zero long-term contracts holding you hostage.
                </li>
              </ol>

              <p>
                Explore our full suite of{' '}
                <Link href="/services/digital-marketing">SEO, AEO &amp; Digital Marketing services</Link>,{' '}
                <Link href="/services/web-development">100/100 Core Web Vitals Web Development</Link>, or inspect real client outcomes in our{' '}
                <Link href="/showcase">Monmouth County &amp; Florida Case Studies</Link>.
              </p>
            </article>

            {/* Visible Semantic FAQs (Matches FAQPage JSON-LD 1:1) */}
            <div className="mt-16 border-t border-[#0504aa]/15 pt-14">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#8c742b]">
                FREQUENTLY ASKED QUESTIONS // {loc.shortName.toUpperCase()}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0504aa]">
                Common Questions From {loc.shortName} Business Owners
              </h2>
              <dl className="mt-8 space-y-6">
                {loc.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-2xl border border-[#0504aa]/15 bg-[#f6f7f9] p-6"
                  >
                    <dt className="flex items-start gap-2.5 text-lg font-bold text-[#0b3655]">
                      <span aria-hidden="true" className="text-[#ec7834]">✓</span>
                      <span>{faq.question}</span>
                    </dt>
                    <dd className="mt-3 pl-6 text-sm leading-relaxed text-[#0b3655]/85">
                      {faq.answer}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Nearby Circumference Internal Mesh Links */}
            {nearby.length > 0 && (
              <div className="mt-16 border-t border-[#0504aa]/15 pt-12">
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#8c742b]">
                  NEARBY IN OUR ATLANTIC HIGHLANDS CIRCUMFERENCE
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0504aa]">
                  Neighboring Monmouth County Service Guides
                </h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {nearby.map((n) => (
                    <Link
                      key={n.slug}
                      href={`/locations/${n.slug}`}
                      className="flex items-center justify-between rounded-xl border border-[#0504aa]/15 bg-[#f6f7f9] p-5 transition-all hover:border-[#0504aa] hover:bg-white"
                    >
                      <div>
                        <p className="text-base font-bold text-[#0b3655]">
                          {n.name}
                        </p>
                        <p className="mt-1 font-mono text-xs text-[#8c742b]">
                          {n.distanceFromHQ} • ZIP {n.zipCodes.slice(0, 2).join(', ')}
                        </p>
                      </div>
                      <span aria-hidden="true" className="font-bold text-[#0504aa]">↗</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Local Conversion CTA */}
            <div className="mt-16 rounded-3xl bg-gradient-to-br from-[#0b3655] to-[#0504aa] p-8 text-white shadow-xl sm:p-10">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#dd9933]">
                66 WEST WASHINGTON AVE, ATLANTIC HIGHLANDS, NJ 07716
              </p>
              <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                Ready to Outrank Competitors in {loc.name}?
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
                Get a straight-talking 15-minute audit showing your exact Google Map Pack gaps, ChatGPT &amp; Google AI Overview citations, and missed-call revenue leaks across {loc.zipCodes.join(', ')}. Month-to-month starting at $499/mo.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="rounded-full bg-[#ec7834] px-6 py-3 text-sm font-bold text-white hover:bg-[#d4621f]"
                >
                  Request Your {loc.shortName} Blueprint ↗
                </Link>
                <a
                  href="tel:7327574841"
                  className="rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20"
                >
                  Call (732) 757-4841
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
