import Link from 'next/link'

const featuredBuilds = [
  {
    slug: 'safebound-realty',
    title: 'Safebound Realty',
    category: 'Next.js Brokerage & CRM',
    metric: '84 Pages · 60 APIs',
    img: '/images/heroes/case-safebound-realty-wpb-fl-sm.webp',
    alt: 'Safebound Realty South Florida waterfront luxury estate brokerage platform and custom CRM case study',
    summary:
      'Custom Next.js 16 luxury brokerage, Agent/Broker CRM, Client Portal, Gemini AI studio, Python CMA engine, and official FL Realtors Form Simplicity partner integration.',
  },
  {
    slug: 'movers-to-trust',
    title: 'Movers To Trust',
    category: 'National SaaS & Directory',
    metric: '22,480 Movers · 512 SSG',
    img: '/images/heroes/case-movers-to-trust-saas-directory-sm.webp',
    alt: 'Movers To Trust national FMCSA verified moving directory and B2B carrier SaaS case study',
    summary:
      'Nationwide consumer-protection moving directory across all 50 states + DC with AI vetting tools, 112 editorial articles, and live PayPal/card carrier billing.',
  },
  {
    slug: 'diversified-roofing',
    title: 'Diversified Roofing Solutions',
    category: 'Next.js, AI Voice & GBP',
    metric: '93-96 PSI · $45.81 CPA',
    img: '/images/heroes/case-diversified-roofing-fl-sm.webp',
    alt: 'Diversified Roofing Solutions Jupiter Florida Next.js rebuild, calculators, and Voice AI case study',
    summary:
      '280-page Next.js rebuild cutting payload 69%, 3 homeowner roof calculators, 1.07s GoHighLevel API v2 Voice AI sync, 385 geo-tagged GBP photos, and $45.81 blended CPA.',
  },
  {
    slug: 'safebound-junk-removal',
    title: 'Safebound Junk Removal',
    category: 'Astro SSG & 38-City SEO',
    metric: '70 Pages · 0 Audit Errors',
    img: '/assets/case-safebound-card.webp',
    alt: 'Safebound Junk Removal West Palm Beach Astro website and 2-step guided quote funnel case study',
    summary:
      'Zero-bloat Astro 7.4 build with 2-step ZIP quote funnel, 18-cu-yd volume estimator, 38 uniquely authored Palm Beach city pages (96%+ unique), and 17 geo-EXIF WebPs.',
  },
]

export function HomePortfolioStrip() {
  return (
    <section aria-labelledby="home-portfolio-heading" className="lh-section-tint">
      <div className="lh-wrap">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="lh-eyebrow">VERIFIED CLIENT PORTFOLIO · NJ, FL &amp; NATIONWIDE</p>
            <h2 id="home-portfolio-heading" className="lh-h2">
              Real Platforms, Local SEO Turnarounds &amp; AI Systems We Shipped
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-[#33485c]">
              Inspect live Next.js builds, custom CRMs, interactive calculators, and verified PageSpeed, CPA, and Map Pack results with zero fabricated claims.
            </p>
          </div>
          <Link href="/showcase" className="lh-text-link shrink-0">
            Explore All 13 Verified Builds →
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {featuredBuilds.map((item) => (
            <article
              key={item.slug}
              className="lh-card lh-card-hover flex h-full flex-col overflow-hidden"
            >
              <Link
                href={`/showcase/${item.slug}`}
                className="block aspect-[16/9] w-full overflow-hidden bg-[#061526]"
              >
                <img
                  src={item.img}
                  alt={item.alt}
                  width={640}
                  height={360}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </Link>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="font-mono text-[0.68rem] font-bold uppercase tracking-wider text-[#7a631f]">
                    {item.category}
                  </p>
                  <p className="mt-1 font-mono text-xs font-bold text-[#0504aa]">{item.metric}</p>
                  <h3 className="mt-1.5 text-lg font-extrabold leading-snug text-[#071a2f]">
                    <Link
                      href={`/showcase/${item.slug}`}
                      className="inline-flex min-h-[44px] items-center hover:text-[#0504aa]"
                    >
                      {item.title}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#33485c]">{item.summary}</p>
                </div>
                <div className="mt-4 border-t border-[#071a2f]/10 pt-2">
                  <Link
                    href={`/showcase/${item.slug}`}
                    className="inline-flex min-h-[44px] items-center text-xs font-bold text-[#0504aa] hover:underline"
                  >
                    Read Full Case Study →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
