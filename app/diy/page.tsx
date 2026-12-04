import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const categories = [
  {
    img: '/assets/diy-lead-gen.jpg',
    alt: 'B2B Lead Generation landing pages, appointment setting, and outbound phone hygiene guides',
    title: 'B2B Lead Generation',
    description: 'Bypass list spammers. Learn how to configure domain records, scrape verified corporate prospects, and clean caller ID flag lists.',
    guides: [
      { label: 'How to Outsource B2B Appointment Setting', slug: 'lead-generation' },
      { label: 'How to Clean a Burned Phone Number & Setup Inbound Tracking', slug: 'clean-phone-number' },
    ],
  },
  {
    img: '/assets/service-seo-ranking.jpg',
    alt: 'Search Engine Optimization local map pack rankings, on-page SEO audits, and keyword research guides',
    title: 'Search Engine Optimization',
    description: 'Ditch the monthly contracts. Claim map packs, run audits, optimize content structure, clean assets, and build citation links.',
    guides: [
      { label: 'How to Claim Google Map Listings', slug: 'claim-google-map' },
      { label: 'How to Optimize for Local SEO Gigs', slug: 'local-seo' },
      { label: 'How to Outsource On-Page Optimization', slug: 'on-page' },
      { label: 'How to Outsource Image & Speed Optimization', slug: 'image-optimization' },
      { label: 'How to Conduct Keyword Research Gigs', slug: 'keyword-research' },
    ],
  },
  {
    img: '/assets/diy-local-ads.jpg',
    alt: 'Google Guaranteed Local Service Ads and commercial video spokesperson outsourcing guide',
    title: 'Local Ads & Video Production',
    description: 'Avoid expensive studios and robocalls. Set up high-ROI Google Local Service Ads and buy professional video spokespersons.',
    guides: [
      { label: 'How to Setup LSA & Video Production Gigs', slug: 'local-ads-video' },
    ],
  },
  {
    img: '/assets/service-public-relations.jpg',
    alt: 'Public relations newsroom, AP-style press release formatting, and Google News syndication guides',
    title: 'Public Relations & Press',
    description: 'Bypass wire markups. Write news releases that pass strict media reviews and buy direct syndication on Google News.',
    guides: [
      { label: 'How to Format Press Releases AP Style', slug: 'write-press-release' },
    ],
  },
]

export const metadata = {
  title: 'DIY Marketing Outsourcing Guides',
  description: 'Stop paying agency markups. Discover our step-by-step DIY marketing outsourcing guides to hire and manage vetted freelance experts on Legiit.',
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  'mainEntity': [
    {
      '@type': 'Question',
      'name': 'How can business owners outsource marketing without getting scammed?',
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': 'By utilizing freelance marketplaces like Legiit.com, screening sellers using our vetting checklist (minimum 4.8-star rating, >1 year history, recommended badge), using strict briefing templates, and executing systematic audits using free diagnostics before accepting orders.',
      },
    },
    {
      '@type': 'Question',
      'name': 'What is the 4-step outsourcing framework?',
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': 'Our standardized outsourcing framework consists of: 1) The Strategy & Scope, 2) Finding the Gig on Legiit, 3) Managing the Freelancer, and 4) Measuring Success & QA.',
      },
    },
  ],
}

export default function DiyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <SiteHeader />
      <main className="bg-background text-foreground min-h-screen pt-16 lg:pt-24 pb-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-[#8c742b]/30 bg-gradient-to-br from-[#0b132b] via-[#0b3655] to-[#0504aa] py-16 text-white lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto">
              <span className="font-mono text-xs uppercase tracking-widest text-[#dd9933] font-bold">
                Save on Marketing Markups
              </span>
              <h1 className="mt-4 text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl text-white">
                DIY Outsourcing Guides
              </h1>
              <p className="mt-6 text-pretty text-lg leading-relaxed text-white/85">
                Stop paying bloated agency retainers. Take control of your growth by orchestrating top-vetted freelancers directly on Legiit.
              </p>
            </div>
          </div>
        </section>

        {/* Empathy Intro & Hook */}
        <section className="py-16 border-b border-border/60">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-foreground mb-6">
              The Death of the &quot;Press-1&quot; Scam
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground mb-6">
              You have received the robocalls. An automated script promises exclusive leads if you just &quot;press 1.&quot; Or maybe you have signed a monthly retainer with an agency, only to receive boilerplate dashboards while they outsource your SEO to offshore marketplaces for a fraction of the cost.
            </p>
            <p className="text-lg font-medium text-foreground">
              We are ending the agency middleman arbitrage. Below are our complete, step-by-step blueprints showing you how to bypass markups, buy the exact same services, and manage vetted freelancers directly on Legiit.
            </p>
          </div>
        </section>

        {/* Category Directory Grid */}
        <section className="py-20 bg-muted/40">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-14 max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-widest text-primary font-bold">
                Step-by-Step Blueprints
              </span>
              <h2 className="mt-2 text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl text-foreground">
                How-To Guides Directory
              </h2>
              <p className="mt-4 text-muted-foreground">
                Select a category below to access our direct-response outsourcing SOPs and copy briefs.
              </p>
            </div>

            <div className="grid gap-7 md:grid-cols-2">
              {categories.map((category) => (
                <div
                  key={category.title}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <div>
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0b3655]/5">
                      <img
                        src={category.img}
                        alt={category.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-8">
                      <h3 className="text-2xl font-bold tracking-tight text-[#0b3655]">
                        {category.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {category.description}
                      </p>
                      <ul className="mt-6 space-y-3">
                        {category.guides.map((guide) => (
                          <li key={guide.slug} className="border-t border-border/40 pt-3 first:border-0 first:pt-0">
                            <Link
                              href={`/diy/${guide.slug}`}
                              className="inline-flex items-start gap-2 text-[#0504aa] font-semibold hover:underline text-sm leading-snug"
                            >
                              <span className="text-[#ec7834] mt-0.5">→</span>
                              <span>{guide.label}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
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
