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

export const metadata = {
  title: 'Client Marketing Case Studies',
  description: 'Read our digital marketing case studies showing how we achieved a 300% rank increase for clients and optimized cost per acquisition pipelines.',
}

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
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
