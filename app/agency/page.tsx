import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

const steps = [
  {
    num: '1',
    title: 'Situation Analysis',
    desc: 'We audit your business model, catalog your competitors, analyze historical search trends, and audit current traffic pathways to discover immediate conversion opportunities.',
  },
  {
    num: '2',
    title: 'Target Market Selection',
    desc: 'We define your ideal client profiles, determine their primary intent (informational vs. commercial transactional), and segment them to maximize the efficiency of paid campaigns.',
  },
  {
    num: '3',
    title: 'Objectives and Goals',
    desc: 'We define key performance indicators (KPIs) like CPA (Cost per Acquisition), CPL (Cost per Lead), and conversion ratios to serve as benchmarks for all optimization efforts.',
  },
  {
    num: '4',
    title: 'Marketing Strategy',
    desc: 'We structure your marketing mix (the 4 Ps: Product, Price, Promotion, and Place) to fit modern search engine demands, establishing cohesive landing pages and search engine authority.',
  },
  {
    num: '5',
    title: 'Tactical Implementation',
    desc: 'We implement the strategies: launch custom lead generation pages, run localized SEO campaigns, execute paid advertising keywords, and launch social community marketing.',
  },
  {
    num: '6',
    title: 'Evaluation and Control',
    desc: 'We analyze analytics data weekly. We refine keywords, adjust bidding strategies, update web copy, and perform split-tests to continually drive down acquisition costs.',
  },
]

export const metadata = {
  title: 'Digital Marketing Agency NJ',
  description: 'Learn about Lion Heart Advertising, an enterprise-level digital marketing agency in NJ & FL. Discover our 6-step ROI-driven marketing workflow.',
}

export default function AgencyPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-background text-foreground min-h-screen pt-16 lg:pt-24 pb-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-[#8c742b]/30 bg-gradient-to-br from-[#0b132b] via-[#0b3655] to-[#0504aa] py-16 text-white lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto">
              <span className="font-mono text-xs uppercase tracking-widest text-[#dd9933] font-bold">
                Who We Are
              </span>
              <h1 className="mt-4 text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl text-white">
                About Our Agency
              </h1>
              <p className="mt-6 text-pretty text-lg leading-relaxed text-white/85">
                A marketing and AI automation company focused on delivering guaranteed return on investment for 15+ years.
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 border-b border-border/60">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-12 md:grid-cols-12 items-start">
              <div className="md:col-span-7">
                <span className="font-mono text-xs uppercase tracking-widest text-primary font-bold">
                  Our Mission
                </span>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  A Proven Track Record of ROI
                </h2>
                <div className="mt-6 space-y-6 text-muted-foreground leading-relaxed text-base">
                  <p>
                    At Lion Heart Advertising, we’re passionate about helping businesses like yours succeed. With 15 years of experience in the advertising industry, we’ve developed a proven track record of delivering results-driven campaigns that drive growth, boost brand awareness, and build lasting relationships.
                  </p>
                  <p>
                    Our philosophy is simple: marketing should be a revenue generator, not an expense. Every layout we design, keyword we optimize, and ad campaign we manage is geared towards minimizing your customer acquisition cost and maximizing your conversion value.
                  </p>
                </div>
              </div>

              <div className="md:col-span-5 rounded-2xl border border-border bg-card p-8 shadow-sm">
                <h3 className="text-xl font-semibold tracking-tight text-foreground mb-6 text-center">
                  By the Numbers
                </h3>
                <div className="space-y-4">
                  {[
                    { label: 'Years of Performance', val: '15+' },
                    { label: 'Average Organic Keyword Increase', val: '300%' },
                    { label: 'Key Focus Area', val: 'ROI & Profitability', highlight: true },
                    { label: 'Primary Office Locations', val: 'NJ & FL' },
                  ].map((stat, i) => (
                    <div
                      key={i}
                      className="flex justify-between items-center border-b border-border/60 pb-4 last:border-0 last:pb-0"
                    >
                      <span className="text-sm text-muted-foreground">{stat.label}</span>
                      <strong className={stat.highlight ? 'text-primary text-base font-semibold' : 'text-foreground text-base font-semibold'}>
                        {stat.val}
                      </strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {[
                {
                  src: '/assets/agency-office-1.jpg',
                  alt: 'Lion Heart Advertising creative workspace and digital strategy studio',
                },
                {
                  src: '/assets/agency-office-2.jpg',
                  alt: 'Lion Heart Advertising agency collaboration and SEO engineering hub',
                },
                {
                  src: '/assets/agency-office-3.jpg',
                  alt: 'Lion Heart Advertising client strategy and campaign analytics team environment',
                },
              ].map((photo) => (
                <div
                  key={photo.src}
                  className="overflow-hidden rounded-2xl border border-[#0504aa]/15 bg-card shadow-sm"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Locations Section */}
        <section className="py-20 bg-muted/30 border-b border-border/60">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-12 text-center max-w-2xl mx-auto">
              <span className="font-mono text-xs uppercase tracking-widest text-primary font-bold">
                Locations
              </span>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Where to Find Us
              </h2>
              <p className="mt-4 text-muted-foreground">
                We serve clients nationwide from our key regional offices in New Jersey and Florida.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
                <h3 className="text-xl font-semibold tracking-tight text-foreground">
                  Atlantic Highlands, New Jersey
                </h3>
                <p className="mt-4 text-muted-foreground text-sm leading-relaxed">
                  Serving the Northeast and metropolitan New York area with digital marketing consulting, web design, and localized SEO strategies.
                </p>
                <div className="mt-6 pt-6 border-t border-border/60 space-y-2 text-sm text-foreground/80">
                  <div>📍 <strong>Address:</strong> 66 West Washington Ave, Atlantic Highlands, N.J. 07716</div>
                  <div>📞 <strong>Phone:</strong> (732) 757-4841</div>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
                <h3 className="text-xl font-semibold tracking-tight text-foreground">
                  Delray Beach, Florida
                </h3>
                <p className="mt-4 text-muted-foreground text-sm leading-relaxed">
                  Our southern hub, providing paid advertising, search engine marketing, brand management, and local lead generation services.
                </p>
                <div className="mt-6 pt-6 border-t border-border/60 space-y-2 text-sm text-foreground/80">
                  <div>📍 <strong>Address:</strong> 2235 Spring Harbor Drive, Delray Beach, FL 33445</div>
                  <div>📞 <strong>Phone:</strong> (732) 757-4841</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-14 text-center max-w-2xl mx-auto">
              <span className="font-mono text-xs uppercase tracking-widest text-primary font-bold">
                Structured Execution
              </span>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Our 6-Step Marketing Process
              </h2>
              <p className="mt-4 text-muted-foreground">
                We follow a methodical process to eliminate guesswork, focus resources, and optimize results.
              </p>
            </div>

            <div className="max-w-3xl mx-auto space-y-8">
              {steps.map((s, i) => (
                <div
                  key={i}
                  className="flex gap-6 items-start border-b border-border/40 pb-8 last:border-0 last:pb-0"
                >
                  <div className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg flex-shrink-0 shadow-sm">
                    {s.num}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground tracking-tight">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
                      {s.desc}
                    </p>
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
