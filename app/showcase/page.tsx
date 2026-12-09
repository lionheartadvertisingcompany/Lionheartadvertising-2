import { buildPageMetadata } from '@/lib/seo'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

const cases = [
  {
    id: 'aastro',
    img: '/assets/case-aastro.png',
    alt: 'AASTRO Roofing Company Delray Beach SEO & SEM local search marketing case study',
    category: 'SEO & SEM',
    title: 'AASTRO Roofing',
    goal: 'Scale local lead calls for a residential roofing company while optimizing high ad spend.',
    results: 'Organic rankings increased by 300%. The paid advertising cost per conversion decreased by over $50.00, significantly increasing overall profitability.',
  },
  {
    id: 'dragon',
    img: '/assets/case-dragon.jpg',
    alt: 'Dragon Drops Coffee Bruce Lee branding visual package design case study',
    category: 'Graphic Design & Consulting',
    title: 'Dragon Drops Coffee',
    goal: 'Establish a premium visual package design and positioning strategy for a startup beverage venture.',
    results: 'Designed package mockups, branding logo, and visual assets pitched to Shannon Lee featuring martial arts icon Bruce Lee.',
  },
  {
    id: 'panchos',
    img: '/assets/case-panchos.jpg',
    alt: 'Local Restaurant Grand Opening SEO maps and social launch case study',
    category: 'Local SEO & Social Launch',
    title: 'Restaurant Launch',
    goal: 'Build local buzz, design digital assets, and drive foot traffic for a local restaurant opening.',
    results: 'Designed custom logo featuring the Pancho Villa mascot. Built and launched local SEO maps, landing page, and social campaigns driving a packed opening week.',
  },
  {
    id: 'diversified',
    img: '/assets/case-diversified.jpg',
    alt: 'Diversified Roofing lead capture funnel audit and local organic keyword optimization case study',
    category: 'Lead Funnel Audit & SEO',
    title: 'Diversified Roofing',
    goal: 'Reclaim leads for a roofing business that had conversion pathways built to funnel to competitors.',
    results: 'Audited original website setup, identified routing leaks, rebuilt contact forms to go directly to client, and launched localized organic keyword optimization to boost calls.',
  },
  {
    id: 'fred',
    img: '/assets/case-fred.png',
    alt: 'Real Estate Auctioneer local directory optimization and search engine visibility case study',
    category: 'Local Visibility Setup',
    title: 'Auctioneer Local SEO',
    goal: 'Establish local search engine visibility for an independent real estate auctioneer (Fred).',
    results: 'Built clean digital profile, set up search indexings, structured schema codes, and optimized directories. Realized prominent rankings in local geographical queries from zero starting presence.',
  },
  {
    id: 'bigapple',
    img: '/assets/case-bigapple.png',
    alt: 'The Big Apple Shopping Bazaar regional paid ads and Bing local marketing case study',
    category: 'Search Marketing & Directory',
    title: 'Shopping Bazaar',
    goal: 'Drive regional foot traffic to a large Delray Beach jewelry exchange and flea market venue.',
    results: 'Structured high-CTR Bing/Google localized ads, optimized local directories, and ran graphic promotions that increased seasonal visitors and merchant lead volumes.',
  },
]

export const metadata = buildPageMetadata({
  path: '/showcase',
  title: 'Client Marketing Case Studies & ROI Results | Lion Heart',
  description:
    'Verified NJ & FL case studies: 300% organic rank increases, $50+ paid CPA drops, lead funnel leak rescues, and local Google Map Pack turnarounds.',
})

export default function ShowcasePage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-background text-foreground min-h-screen pt-16 lg:pt-24 pb-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-[#8c742b]/30 bg-gradient-to-br from-[#0b132b] via-[#0b3655] to-[#0504aa] py-16 text-white lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto">
              <span className="font-mono text-xs uppercase tracking-widest text-[#dd9933] font-bold">
                Our Portfolio
              </span>
              <h1 className="mt-4 text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl text-white">
                Client Success Stories
              </h1>
              <p className="mt-6 text-pretty text-lg leading-relaxed text-white/85">
                Real results, optimized campaigns, and measurable growth across New Jersey and Florida.
              </p>
            </div>
          </div>
        </section>

        {/* Case Studies Grid */}
        <section className="py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-12 max-w-2xl">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#8c742b]">
                VERIFIED CLIENT PORTFOLIO
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0504aa] sm:text-4xl">
                Featured NJ &amp; FL Client Turnarounds
              </h2>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {cases.map((c) => (
                <div
                  key={c.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0b3655]/5">
                    <img
                      src={c.img}
                      alt={c.alt}
                      width={960}
                      height={600}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <span className="font-mono text-[0.7rem] uppercase tracking-widest text-primary font-bold">
                        {c.category}
                      </span>
                      <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
                        {c.title}
                      </h3>
                      <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
                        <p>
                          <strong>Goal:</strong> {c.goal}
                        </p>
                        <p>
                          <strong>Results:</strong> {c.results}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-20 border-t border-[#0504aa]/15 pt-16">
              <article className="lh-prose mx-auto max-w-4xl">
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#8c742b]">
                  INSIDE THE NUMBERS // WHAT ACTUALLY CREATED THESE TURNAROUNDS
                </p>
                <h2>Why Real Local Proof Matters More Than Vanity Traffic Charts</h2>
                <p>
                  Anyone can buy cheap clicks or inflate a monthly report with irrelevant blog traffic from three states away. Every single case study on this page shares a common thread: we started by auditing where real revenue was leaking, fixed the technical and local search foundation first, and measured success strictly by qualified inbound calls, lower Cost Per Acquisition, and profitable local customers.
                </p>
                <h3>1. Expanding a 20-Mile Service Radius Without Doubling Ad Spend (AASTRO Roofing)</h3>
                <p>
                  Home service companies—whether roofing contractors in Boca Raton and Delray Beach or HVAC, plumbing, and remodeling crews radiating out from{' '}
                  <a href="/locations/atlantic-highlands-nj">Atlantic Highlands</a> and{' '}
                  <a href="/locations/middletown-nj">Middletown, NJ</a>—often get trapped ranking only within two miles of their street address. By engineering structured local geo-radius signals, clean service landing pages, and tight search-intent alignment across Google Maps and paid search, we lifted organic rankings by 300% while cutting paid cost per conversion by more than $50 per lead.
                </p>
                <h3>2. Catching Silent Conversion Leaks (Diversified Roofing)</h3>
                <p>
                  Before touching ad budgets, we inspect every form, phone routing rule, and tracking script. In Diversified Roofing’s case, legacy web routing was quietly syphoning warm homeowner inquiries straight out of the client’s inbox toward third-party competitors. Reclaiming direct form ownership and aligning local organic keywords turned existing web visitors into immediate exclusive phone calls. Today, we take that exact discipline even further by pairing direct web routing with our 24/7 bilingual AI Voice Receptionist and under-60-second missed-call SMS text-back.
                </p>
                <h3>3. Applying These Exact Frameworks Across Monmouth County’s 20-Mile Circumference</h3>
                <p>
                  Those same battle-tested fundamentals—clean semantic code, verified local entities, conversion-first landing architecture, and disciplined Cost Per Lead math—now power our SEO, AEO, GEO, and AIO campaigns across{' '}
                  <a href="/locations">Atlantic Highlands, Highlands, Middletown, Rumson, Fair Haven, Red Bank, Holmdel, Long Branch, and Asbury Park</a>.
                </p>
                <h3>4. How We Measure Every Modern Client Engagement</h3>
                <p>
                  When a local service firm, medical practice, or B2B brand launches with Lion Heart Advertising today, we track four hard numbers from week one: Google Map Pack grid positions across every target zip code, verified brand citations across ChatGPT, Perplexity, and Google AI Overviews, live answered and rescued phone calls captured by our 24/7 bilingual AI Voice Receptionist, and net Cost Per Acquisition.
                </p>
                <p>
                  Because we refuse to hide behind 12-month agency contracts, every case study starts with clear baseline benchmarks before day one and transparent monthly ROI scorecards thereafter. Whether you are a contractor serving{' '}
                  <a href="/locations/atlantic-highlands-nj">Atlantic Highlands</a>,{' '}
                  <a href="/locations/middletown-nj">Middletown</a>, and{' '}
                  <a href="/locations/colts-neck-marlboro-nj">Colts Neck</a>, a hospitality venue in{' '}
                  <a href="/locations/highlands-nj">Highlands</a> or{' '}
                  <a href="/locations/asbury-park-ocean-township-nj">Asbury Park</a>, or a growing B2B brand in Red Bank or Delray Beach, our goal is simple: turn your digital footprint into your highest-margin sales channel—owned outright by you, optimized for both human buyers and AI Answer Engines, and answering every single call twenty-four hours a day. Every single win shown here grew out of relentless technical hygiene, honest messaging, and tracking real closed revenue instead of empty clicks. We bring that exact same discipline—fast Next.js builds, structured local entity graphs, and 24/7 AI call capture—to every new client across Atlantic Highlands, Monmouth County, and South Florida without trapping you in an annual contract. If you want to see how these exact strategies map onto your local competitors, zip codes, and current phone conversion rates, run our{' '}
                  <a href="/#ai-audit">Free Instant AI &amp; AEO Visibility Scanner</a> or call{' '}
                  <a href="tel:7327574841">(732) 757-4841</a>.
                </p>
              </article>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
