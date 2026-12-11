import Link from 'next/link'

const marketComparison = [
  {
    name: 'Legacy Red Bank / Boca Agencies',
    price: '$5,000–$15,000/mo',
    sub: '+ $20,000+ WordPress build & 12-month lock-in',
    points: [
      'Manual SEO busywork billed at senior retainer rates',
      'Slow Divi/WordPress templates with bolted-on plugins',
      'Zero 24/7 bilingual AI voice or <30s web-lead callback',
      'Opaque monthly PDFs detached from booked phone calls',
    ],
    featured: false,
  },
  {
    name: 'Piecemeal AEO & CRM Vendors',
    price: '$2,500–$7,000/mo',
    sub: '+ $1,500 audit fees & 4 separate tools',
    points: [
      '$497–$750/mo CRM wrappers with zero Next.js or GEO work',
      '$1,500+ standalone audit decks plus $4K–$7K upsells',
      'Separate invoices for ads, SEO, social, and call tracking',
      'Forces owners to manage four disconnected logins',
    ],
    featured: false,
  },
  {
    name: 'Lion Heart Unified AI Engine',
    price: 'From $499/mo',
    sub: 'Month-to-month · Zero lock-in · 100% ownership',
    points: [
      'Sub-second Next.js site + native .md agent endpoints',
      'Automated SEO, AEO, GEO, Speakable schema & llms.txt',
      '24/7 Bilingual AI Voice + <60s missed-call SMS rescue',
      'Free live server audit · 5.0 ★ Google · Founded 2009',
    ],
    featured: true,
  },
]

const tiers = [
  {
    name: 'AI Voice & Local Map Pack Rescue',
    price: '$499',
    period: '/mo',
    tag: 'FASTEST REVENUE WIN',
    desc: 'Stop losing after-hours calls and strengthen your local Google Map Pack presence across Monmouth County or Palm Beach County.',
    features: [
      '24/7 Bilingual AI Voice Receptionist (EN/ES)',
      '<60-Second Missed-Call SMS Text-Back Rescue',
      'Google Business Profile (GBP) Optimization',
      'Automated 5-Star Review Generation Workflow',
      'Month-to-Month · Cancel Anytime',
    ],
    ctaLabel: 'Start $499/mo Plan →',
    ctaHref: '/contact?plan=ai-voice-499',
    featured: false,
  },
  {
    name: 'Autonomous SEO + AEO + GEO Engine',
    price: '$995',
    period: '/mo',
    tag: 'MOST POPULAR · FULL STACK',
    desc: 'Complete technical perfection across Google, ChatGPT, Perplexity, Gemini, and AI Overviews, plus 24/7 AI call capture.',
    features: [
      'Everything in the $499 AI Voice & Local Rescue tier',
      '100/100 Core Web Vitals Next.js Web Architecture',
      'Named ChatGPT, Perplexity & Gemini Citation Schema',
      'Automated On-Page SEO, AEO, GEO & llms.txt Parity',
      '100% Client Code & Domain Ownership · Zero Lock-In',
    ],
    ctaLabel: 'Start $995/mo Engine →',
    ctaHref: '/contact?plan=growth-engine-995',
    featured: true,
  },
  {
    name: 'Enterprise Territory Dominance',
    price: 'Custom',
    period: 'ROI Plan',
    tag: 'MULTI-LOCATION SCALE',
    desc: 'Reinvest saved agency retainer dollars into human-led Digital PR, authority backlinks, paid search, and multi-market expansion.',
    features: [
      'Everything in the $995 Autonomous SEO + AEO Engine',
      'Earned Digital PR & High-Authority Link Building',
      'Google LSA, Google Ads & Microsoft (Bing) Ads',
      'Custom CRM AI Workflows & API Integrations',
      'Dedicated Senior NJ & FL Growth Strategists',
    ],
    ctaLabel: 'Request Custom Plan →',
    ctaHref: '/contact?plan=enterprise',
    featured: false,
  },
]

export function Economics() {
  return (
    <section id="economics" className="lh-section">
      <div className="lh-wrap">
        <div className="max-w-3xl">
          <p className="lh-eyebrow">04 · TRANSPARENT PRICING &amp; MARKET COMPARISON</p>
          <h2 className="lh-h2">
            What Local Competitors Charge, and Why Smart Owners Switch.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#263b50]">
            Benchmarked across <strong className="text-[#071a2f]">Monmouth County, NJ</strong> and{' '}
            <strong className="text-[#071a2f]">Palm Beach County, FL</strong>. Every plan below is strictly month-to-month with zero proprietary lock-in.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 border-t border-[#071a2f]/18 lg:grid-cols-3">
          {marketComparison.map((col) => (
            <div
              key={col.name}
              className={
                col.featured
                  ? 'border-b border-[#071a2f] bg-[#071a2f] p-6 text-white sm:p-7 lg:border-b-0'
                  : 'border-b border-[#071a2f]/14 py-6 lg:border-b-0 lg:border-r lg:px-6 lg:first:pl-0'
              }
            >
              <p
                className={
                  'font-mono text-xs font-bold uppercase tracking-widest ' +
                  (col.featured ? 'text-[#e8b84b]' : 'text-[#7a631f]')
                }
              >
                {col.name}
              </p>
              <p
                className={
                  'mt-3 text-3xl font-extrabold tracking-tight ' +
                  (col.featured ? 'text-white' : 'text-[#071a2f]/75 line-through decoration-[#b92828]/70')
                }
              >
                {col.price}
              </p>
              <p
                className={
                  'mt-1 text-xs font-semibold ' +
                  (col.featured ? 'text-[#e8b84b]' : 'text-[#4a6075]')
                }
              >
                {col.sub}
              </p>
              <ul
                className={
                  'mt-6 space-y-3 border-t pt-5 text-sm ' +
                  (col.featured ? 'border-white/15 text-white/90' : 'border-[#071a2f]/12 text-[#263b50]')
                }
              >
                {col.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className={col.featured ? 'font-bold text-[#e8b84b]' : 'font-bold text-[#b92828]'}
                    >
                      {col.featured ? '✓' : '✕'}
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <p className="lh-eyebrow">MONTH-TO-MONTH GROWTH TIERS</p>
          <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-[#071a2f] sm:text-3xl">
            No Hidden Retainers. Pick the Exact Level You Need.
          </h3>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={
                  'flex flex-col justify-between rounded-md border p-6 sm:p-7 ' +
                  (tier.featured
                    ? 'border-2 border-[#071a2f] bg-[#faf8f4]'
                    : 'border-[#071a2f]/18 bg-white')
                }
              >
                <div>
                  <p
                    className={
                      'font-mono text-xs font-bold uppercase tracking-widest ' +
                      (tier.featured ? 'text-[#b5470d]' : 'text-[#7a631f]')
                    }
                  >
                    {tier.tag}
                  </p>
                  <h4 className="mt-2 text-xl font-extrabold tracking-tight text-[#071a2f]">
                    {tier.name}
                  </h4>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold tracking-tight text-[#071a2f]">
                      {tier.price}
                    </span>
                    <span className="text-sm font-semibold text-[#4a6075]">{tier.period}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#263b50]">{tier.desc}</p>

                  <ul className="mt-5 space-y-2.5 border-t border-[#071a2f]/14 pt-5 text-sm text-[#071a2f]">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="font-bold text-[#0504aa]">
                          ✓
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  <Link
                    href={tier.ctaHref}
                    className={
                      tier.featured ? 'lh-btn-primary w-full' : 'lh-btn-outline w-full'
                    }
                  >
                    {tier.ctaLabel}
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 rounded-md border border-[#071a2f]/18 bg-white p-5 sm:grid-cols-3 sm:p-6">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a631f]">
                01 · TEST BEFORE LAUNCH
              </p>
              <p className="mt-1 text-sm font-semibold text-[#071a2f]">
                Call your custom AI receptionist on a private test line before going live on your main number.
              </p>
            </div>
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a631f]">
                02 · 5-DAY GO-LIVE SPEED
              </p>
              <p className="mt-1 text-sm font-semibold text-[#071a2f]">
                AI call capture, missed-call SMS, and Google Business Profile upgrades launch in 5 business days.
              </p>
            </div>
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a631f]">
                03 · DAY-1 ASSET OWNERSHIP
              </p>
              <p className="mt-1 text-sm font-semibold text-[#071a2f]">
                Domain, Next.js source code, ad accounts, and GBP stay strictly in your name, cancel anytime.
              </p>
            </div>
          </div>

          <div className="mt-8 border-y border-[#071a2f]/18 bg-[#faf8f4] p-6 sm:p-7">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <p className="lh-eyebrow">ONE-TIME BUILD OPTION · 14-DAY LAUNCH SPRINT</p>
                <h4 className="mt-1.5 text-xl font-extrabold tracking-tight text-[#071a2f] sm:text-2xl">
                  14-Day Next.js + AEO/GEO Foundation Sprint: $1,995 One-Time
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#263b50]">
                  Not ready for a monthly plan yet? Launch a custom 100/100 Core Web Vitals Next.js website with full LocalBusiness/FAQPage/Speakable JSON-LD schema, <code>llms.txt</code>, clean NAP alignment, and Google Business Profile overhaul in 14 days flat: with <strong>100% codebase &amp; domain ownership</strong> and zero ongoing obligation.
                </p>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5 lg:shrink-0">
                <Link href="/contact?plan=sprint-1995" className="lh-btn-navy w-full sm:w-auto">
                  Book 14-Day Sprint →
                </Link>
                <Link href="/compare" className="lh-text-link justify-center sm:justify-start">
                  Full Agency Comparison →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
