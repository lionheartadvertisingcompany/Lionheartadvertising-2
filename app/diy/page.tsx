import { buildPageMetadata } from '@/lib/seo'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import Link from 'next/link'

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

export const metadata = buildPageMetadata({
  path: '/diy',
  title: 'DIY Marketing Outsourcing Guides | Lion Heart',
  description:
    'Stop paying agency markups. Free step-by-step DIY guides for Local SEO, Google Maps, on-page audits, B2B lead gen, LSA ads, and press releases.',
})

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
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <article className="lh-prose">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#8c742b]">
                END THE MIDDLEMAN ARBITRAGE
              </p>
              <h2>The Death of the &ldquo;Press-1&rdquo; Scam and the $3,000 White-Label Retainer</h2>
              <p>
                Every local business owner in Monmouth County, New Jersey and Palm Beach County, Florida knows the routine by heart. Your phone rings twice a day with a robocall promising exclusive local leads if you just &ldquo;press 1.&rdquo; Or worse, you sign a twelve-month retainer with a polished marketing agency for $3,500 a month—only to receive boilerplate traffic PDFs while that agency quietly buys $75 freelance gigs overseas and pockets a 2,000% markup.
              </p>
              <p>
                We published this entire DIY Outsourcing library to blow the roof off agency middleman games. If you are a hands-on owner bootstrapping in Atlantic Highlands, Middletown, Red Bank, Keyport, or Delray Beach and you have a few hours a week to manage execution yourself, these nine step-by-step SOPs give you the exact vetting checklists, freelancer brief templates, and QA audits our own specialists use.
              </p>
              <blockquote>
                <strong>When DIY Makes Sense vs. When Automation Wins:</strong> DIY outsourcing is unbeatable for one-off cleanup jobs—like claiming a neglected Google Map listing, cleaning a spam-flagged outbound caller ID, or syndicating an AP-style press release. Once you want continuous 24/7 bilingual AI Voice call answering, under-60-second missed-call text-back, and a 100/100 Core Web Vitals Next.js website running automated SEO, AEO, GEO, and AIO without eating your evenings, our month-to-month plans start at $499 to $995/month.
              </blockquote>
              <h3>How to Use These Nine Blueprints Without Getting Burned</h3>
              <p>
                Every guide in the directory below follows our battle-tested four-stage outsourcing framework built over 15+ years of managing contractors across New Jersey and Florida: define the exact scope before spending a dollar, screen sellers ruthlessly for verified history and communication, issue a tight copy-and-paste brief that leaves zero room for shortcuts, and audit the finished deliverable with free diagnostic checks before marking the order complete.
              </p>
              <p>
                Whether you run a roofing or plumbing company out of{' '}
                <Link href="/locations/middletown-nj">Middletown</Link> or{' '}
                <Link href="/locations/keyport-aberdeen-matawan-nj">Keyport</Link>, an independent brokerage near{' '}
                <Link href="/locations/red-bank-nj">Red Bank</Link>, or a growing service firm in Delray Beach, mastering these fundamentals permanently protects your marketing budget from agency middleman markups.
              </p>
              <h3>Why Transparency Is Our Best Sales Pitch</h3>
              <p>
                Colleagues in the advertising industry sometimes ask why Lion Heart gives away our exact internal SOPs, freelancer vetting criteria, AP press release formatting checklists, and local SEO audit instructions for free. The answer is simple: informed business owners make our favorite clients. Once you see behind the curtain—how little time a basic Google Map claim or image compression gig actually takes—you will never fall for a $4,000/month smoke-and-mirrors retainer again.
              </p>
              <p>
                Use these playbooks freely for one-off cleanup jobs, or compare what you spend managing freelancers against our done-for-you autonomous ecosystem. Starting at $499/month for 24/7 bilingual AI Voice call answering, under-60-second missed-call SMS rescue, and Google Business Profile dominance (or $995/month for full SEO, AEO, GEO, AIO, and Next.js engineering), we handle the ongoing execution month-to-month while you stay focused on running your business across Atlantic Highlands, Monmouth County, and South Florida.
              </p>
              <h3>What You Should Never Outsource Cheaply</h3>
              <p>
                While freelance marketplaces are fantastic for well-scoped tactical tasks like image compression, directory citations, keyword spreadsheets, and Google Business Profile hygiene, three pillars deserve senior accountability: your core brand positioning, your technical site architecture (Core Web Vitals, clean semantic HTML, JSON-LD entity graphs, and llms.txt), and your live inbound phone response. Cutting corners on site architecture or letting cheap templates break mobile conversion rates will cost far more in lost leads than you ever save on the upfront build. Use the nine guides below to eliminate wasted middleman fees on tactical gigs, verify every single deliverable before releasing payment, and keep clean records of your rankings and call counts month by month. That way, whether you stay 100% DIY or eventually transition to our done-for-you AI growth engine, you own clean accounts, verified data, and total leverage over every vendor you ever hire. We update these SOPs regularly to match current Google Search Console, Bing Webmaster Tools, and AI Answer Engine standards so small businesses never waste another dollar on outdated link schemes or bloated monthly retainers. Whenever you are ready to hand off technical SEO, Answer Engine Optimization, Generative Engine Optimization, and 24/7 bilingual AI Voice call answering to senior engineers, reach out to our Atlantic Highlands team at{' '}
                <a href="tel:7327574841">(732) 757-4841</a>.
              </p>
            </article>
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
                        width={1000}
                        height={700}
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
