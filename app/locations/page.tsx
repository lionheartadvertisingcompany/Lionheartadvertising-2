import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { atlanticHighlandsLocations } from '@/lib/locations-data'

const siteUrl = 'https://lionheartadvertising.com'

export const metadata: Metadata = {
  title: 'Atlantic Highlands, NJ & Monmouth County Service Areas | Geo-Circumference SEO & AI Hub',
  description:
    'Explore Lion Heart Advertising’s 20-mile Monmouth County service circumference centered on 66 West Washington Ave, Atlantic Highlands, NJ 07716—covering Highlands, Middletown, Rumson, Fair Haven, Red Bank, Holmdel, Long Branch, and Asbury Park.',
  alternates: { canonical: `${siteUrl}/locations` },
}

const innerRing = atlanticHighlandsLocations.filter((l) => l.ring === 'Inner Ring (0–6 Miles)')
const outerRing = atlanticHighlandsLocations.filter((l) => l.ring === 'Outer Ring (6–15 Miles)')

const extendedTowns = [
  'Little Silver (07739)',
  'Oceanport (07757)',
  'Locust (07760)',
  'Leonardo (07737)',
  'Belford (07718)',
  'Navesink (07752)',
  'Port Monmouth (07758)',
  'Lincroft (07738)',
  'Keansburg (07734)',
  'Union Beach (07735)',
  'Freehold (07728)',
  'Neptune (07753)',
  'Belmar (07719)',
  'Wall Township (07719)',
  'Spring Lake (07762)',
  'Manasquan (07736)',
]

export default function LocationsPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${siteUrl}/locations#webpage`,
        url: `${siteUrl}/locations`,
        name: 'Atlantic Highlands, NJ 20-Mile Geo-Circumference Service Areas',
        description:
          'Local SEO, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), AI Optimization (AIO), and 24/7 AI Voice marketing across Atlantic Highlands and Monmouth County, NJ.',
        isPartOf: { '@id': `${siteUrl}/#website` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'NJ Service Areas', item: `${siteUrl}/locations` },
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
      <main className="min-h-screen bg-background pt-16 text-foreground lg:pt-24">
        {/* Hero */}
        <section className="border-b border-[#8c742b]/30 bg-gradient-to-br from-[#0b132b] via-[#0b3655] to-[#0504aa] py-16 text-white lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-4xl text-center">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#dd9933]">
                PRIMARY GEO TARGET // 20-MILE MONMOUTH COUNTY CIRCUMFERENCE
              </p>
              <h1 className="mt-4 text-balance text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Atlantic Highlands, NJ &amp; Surrounding Monmouth County Service Areas
              </h1>
              <p className="mt-6 text-pretty text-lg leading-relaxed text-white/85">
                Anchored at <strong>66 West Washington Ave, Atlantic Highlands, NJ 07716</strong>, we engineer local SEO, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), and 24/7 AI Voice call capture radiating outward across the Bayshore, Two River Peninsula, Route 35, Route 36, and the Jersey Shore.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/locations/atlantic-highlands-nj"
                  className="rounded-full bg-[#ec7834] px-6 py-3 text-sm font-bold text-white shadow hover:bg-[#d4621f]"
                >
                  Atlantic Highlands HQ Hub (07716) ↗
                </Link>
                <a
                  href="tel:7327574841"
                  className="rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20"
                >
                  (732) 757-4841
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Inner Ring 0-6 Miles */}
        <section className="border-b border-[#0504aa]/15 bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#8c742b]">
                RING 01 // 0 TO 6 MILES FROM 66 WEST WASHINGTON AVE
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0504aa] sm:text-4xl">
                Immediate Bayshore &amp; Two River Circumference
              </h2>
              <p className="mt-3 text-base text-[#0b3655]/85">
                Our closest neighbors along Route 36, First Avenue, the Navesink River, Oceanic Bridge, and Broad Street—within 12 minutes of our Atlantic Highlands headquarters.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {innerRing.map((loc) => (
                <article
                  key={loc.slug}
                  className="flex flex-col justify-between rounded-2xl border border-[#0504aa]/15 bg-[#f6f7f9] p-6 transition-all hover:border-[#0504aa]/40 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[0.68rem] font-bold uppercase tracking-wider text-[#8c742b]">
                        {loc.distanceFromHQ}
                      </span>
                      <span className="rounded-full bg-[#0504aa]/10 px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold text-[#0504aa]">
                        {loc.zipCodes.slice(0, 2).join(', ')}
                      </span>
                    </div>
                    <h3 className="mt-3 text-xl font-bold text-[#0b3655]">
                      <Link href={`/locations/${loc.slug}`} className="hover:text-[#0504aa]">
                        {loc.name}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#0b3655]/80">
                      {loc.heroLead}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-[#0504aa]/10 pt-4">
                    <Link
                      href={`/locations/${loc.slug}`}
                      className="text-sm font-bold text-[#0504aa] hover:text-[#ec7834]"
                    >
                      View {loc.shortName} SEO &amp; AI Guide ↗
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Outer Ring 6-15 Miles */}
        <section className="border-b border-[#0504aa]/15 bg-[#f4f4f4] py-16 lg:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#8c742b]">
                RING 02 // 6 TO 15 MILES ACROSS MONMOUTH COUNTY
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0504aa] sm:text-4xl">
                Core Monmouth County Commercial Corridors
              </h2>
              <p className="mt-3 text-base text-[#0b3655]/85">
                Expanding outward along Bell Works in Holmdel, Route 35, Fort Monmouth &amp; Exit 105, Pier Village in Long Branch, Bayshore Exit 117, Route 9/18/34, and Cookman Avenue in Asbury Park.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {outerRing.map((loc) => (
                <article
                  key={loc.slug}
                  className="flex flex-col justify-between rounded-2xl border border-[#0504aa]/15 bg-white p-6 transition-all hover:border-[#0504aa]/40 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[0.68rem] font-bold uppercase tracking-wider text-[#8c742b]">
                        {loc.distanceFromHQ}
                      </span>
                      <span className="rounded-full bg-[#ec7834]/12 px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold text-[#d4621f]">
                        {loc.zipCodes.slice(0, 2).join(', ')}
                      </span>
                    </div>
                    <h3 className="mt-3 text-xl font-bold text-[#0b3655]">
                      <Link href={`/locations/${loc.slug}`} className="hover:text-[#0504aa]">
                        {loc.name}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#0b3655]/80">
                      {loc.heroLead}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-[#0504aa]/10 pt-4">
                    <Link
                      href={`/locations/${loc.slug}`}
                      className="text-sm font-bold text-[#0504aa] hover:text-[#ec7834]"
                    >
                      View {loc.shortName} SEO &amp; AI Guide ↗
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {/* Extended 15-20 Mile Communities */}
            <div className="mt-12 rounded-2xl border border-[#0504aa]/15 bg-white p-8">
              <h3 className="text-lg font-bold text-[#0504aa]">
                Additional Communities Inside Our 20-Mile Atlantic Highlands Circumference
              </h3>
              <p className="mt-2 text-sm text-[#0b3655]/80">
                We also build hyper-local Google Map Pack, AEO, GEO, and 24/7 AI Voice campaigns for businesses across these neighboring Monmouth County and Jersey Shore zip codes—plus our regional Florida hub in <strong>Delray Beach, FL (33445)</strong> and metro office in <strong>Newark, NJ (07104)</strong>.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {extendedTowns.map((town) => (
                  <span
                    key={town}
                    className="rounded-full border border-[#0504aa]/15 bg-[#f6f7f9] px-3 py-1 text-xs font-semibold text-[#0b3655]"
                  >
                    {town}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Long-Form Human-Written Editorial Guide (Boosts Text/HTML Ratio & AEO/GEO Authority) */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <article className="lh-prose">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#8c742b]">
                MONMOUTH COUNTY GEO-CIRCUMFERENCE PLAYBOOK
              </p>
              <h2>How Geo-Circumference SEO, AEO, GEO, and AIO Actually Work Around Atlantic Highlands, NJ</h2>
              <p>
                If you run a service business, medical clinic, restaurant, or B2B firm anywhere within twenty miles of Atlantic Highlands, you already know how bizarrely local Monmouth County geography feels. Two towns separated by a three-minute bridge crossing—like Atlantic Highlands and Rumson, or Highlands and Sea Bright, or Middletown and Red Bank—have totally different customer habits, price sensitivities, and search patterns. Yet most digital marketing agencies treat the entire county like one generic spreadsheet, slapping a handful of city names into a footer and calling it &ldquo;local SEO.&rdquo;
              </p>
              <p>
                That shortcut stopped working years ago on Google, and it fails even harder on modern AI Answer Engines like ChatGPT Search, Perplexity, Google AI Overviews, Gemini, and Claude. When a homeowner in Navesink, a commuter waiting at the Atlantic Highlands Seastreak Ferry, or an office director inside Bell Works asks an AI assistant who to hire nearby, the model does not reward keyword stuffing. It cross-checks verifiable geographic entities, real street and corridor context, consistent Google Business Profile data, customer review depth, fast technical architecture, and genuinely helpful long-form explanations written by real people who know the territory.
              </p>
              <blockquote>
                <strong>The Honest Benchmark:</strong> Legacy agencies in Red Bank and northern Monmouth County routinely ask local businesses for $5,000 to $15,000 a month on 12-month contracts plus $20,000+ for a WordPress redesign. Lion Heart Advertising automates the technical SEO, AEO, GEO, and AIO stack inside a fast Next.js foundation—paired with a 24/7 bilingual AI Voice Receptionist—starting at $499 to $995/month with zero lock-in.
              </blockquote>

              <h3>Why We Anchor Every Campaign on Four Search &amp; Conversion Layers</h3>
              <p>
                Search discovery in Monmouth County no longer lives inside a single box. To dominate your service radius around Atlantic Highlands without overpaying for Google Ads clicks, all four layers have to reinforce one another:
              </p>
              <ul>
                <li>
                  <strong>Local &amp; Technical SEO:</strong> Clean semantic HTML5, high text-to-HTML ratios, sub-second mobile Core Web Vitals, accurate Google Business Profile categories, and hyper-local internal link architecture tying your core services to real Monmouth County towns and zip codes.
                </li>
                <li>
                  <strong>Answer Engine Optimization (AEO):</strong> Clear, direct, zero-fluff answers to the exact pricing, timeline, licensing, and local service questions Monmouth County residents ask Google AI Overviews and voice search—backed by validated FAQPage, Service, and Offer JSON-LD schema.
                </li>
                <li>
                  <strong>Generative Engine Optimization (GEO):</strong> Distinct local authority pages, original case study proof (like our 300% organic rank increase and $50+ CPA drop for roofing clients), and consistent third-party reputation signals so ChatGPT, Perplexity, and Gemini recommend your company by name instead of a national franchise.
                </li>
                <li>
                  <strong>AI Optimization (AIO) &amp; 24/7 Call Capture:</strong> Open AI crawler directives in robots.txt, structured llms.txt documentation, and a live 24/7 bilingual English &amp; Spanish AI Voice Receptionist with under-60-second missed-call text-back. Because ranking #1 on Google Maps or getting recommended by ChatGPT means nothing if the customer dials your number at 6:15 PM and hits a voicemail inbox.
                </li>
              </ul>

              <h3>Stop Paying Retainers for Maintenance—Reinvest Where Humans Still Win</h3>
              <p>
                Once your website architecture, geo-circumference entity graph, and 24/7 AI call capture are engineered properly, you stop bleeding thousands of dollars a month on repetitive technical busywork. You keep that margin in your business—or redirect a slice of it into the human-led channels that compound authority for years: earned Digital PR, local Monmouth County sponsorships, genuine community storytelling, and authoritative backlinks that no algorithm update can wipe out.
              </p>
              <p>
                Want to see how your business currently shows up across Google Maps, ChatGPT, and after-hours call handling in Atlantic Highlands and your surrounding towns? Run our{' '}
                <Link href="/#ai-audit">Free Instant AI &amp; AEO Visibility Scanner</Link>, browse your exact town guide above, or call our Atlantic Highlands office directly at{' '}
                <a href="tel:7327574841">(732) 757-4841</a>.
              </p>
            </article>

            <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#0b3655] p-8 text-white sm:flex-row">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#dd9933]">
                  MONTH-TO-MONTH • ZERO LOCK-IN • 100% ROI FOCUS
                </p>
                <p className="mt-1 text-xl font-bold">
                  Ready to own your 20-mile Monmouth County radius?
                </p>
              </div>
              <Link
                href="/contact"
                className="shrink-0 rounded-full bg-[#ec7834] px-6 py-3.5 text-sm font-bold text-white shadow hover:bg-[#d4621f]"
              >
                Book Your Local Audit ↗
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
