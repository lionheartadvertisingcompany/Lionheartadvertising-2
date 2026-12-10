import Link from 'next/link'

const legacyAgency = [
  '$15,000–$30,000+ upfront WordPress / Divi builds',
  '12-month ironclad retainer lock-in contracts',
  'Plugin-generated llms.txt bolted onto slow 2s+ templates',
  'Manual SEO busywork billed at $5K–$15K/mo rates',
  'Zero 24/7 bilingual AI Voice or <30s outbound speed-to-lead',
  'Opaque monthly PDF decks detached from booked calls',
]

const fragmentedVendors = [
  '$497–$750/mo GoHighLevel CRM wrappers with no Next.js or GEO',
  '$1,500+ standalone AEO audit PDFs + $4K–$7K schema upsells',
  '$1,997–$5,000 one-off websites with zero Map Pack or call rescue',
  'Separate vendors for Paid Ads, Social Media, PR & Reviews',
  'Disconnected tools that never share closed-loop CPA data',
  'Still forces owners to manage 3–4 separate logins & invoices',
]

const lionheartMax = [
  '100/100 Core Web Vitals Next.js + Native .md Agent Endpoints',
  'Automated SEO, AEO, GEO, Speakable Schema & llms.txt Parity',
  '24/7 Bilingual AI Voice, <30s Outbound & <60s SMS Rescue',
  'Free Live Server-Side AI Audit + Multi-Channel Ad Calculator',
  'Month-to-Month Zero Lock-In + 14-Day Sprint Option ($1,995)',
  '100% Client Ownership • 5.0 ★ Google Rated • Est. 2009',
]

const tiers = [
  {
    name: 'AI Voice & Local Map Pack Rescue',
    price: '$499',
    period: '/mo',
    tag: 'FASTEST REVENUE WIN',
    desc: 'Stop losing inbound calls and dominate local Google Maps in Atlantic Highlands, Monmouth County, Delray Beach, or your home zip code.',
    features: [
      '24/7 Bilingual AI Voice Receptionist (EN/ES)',
      '<60-Second Missed-Call SMS Text-Back Rescue',
      'Google Business Profile (GBP) Optimization',
      'Automated 5-Star Review Generation Engine',
      'Month-to-Month • Cancel Anytime',
    ],
  },
  {
    name: 'Autonomous SEO + AEO + GEO Engine',
    price: '$995',
    period: '/mo',
    tag: 'MOST POPULAR // FULL AI STACK',
    featured: true,
    desc: 'Complete technical perfection across Google, ChatGPT, Perplexity, Gemini, and AI Overviews—plus 24/7 AI call capture.',
    features: [
      'Everything in AI Voice & Local Rescue ($499 tier)',
      '100/100 Core Web Vitals Next.js Web Architecture',
      'Named ChatGPT, Perplexity & Gemini Citation Schema',
      'Automated On-Page SEO, AEO, GEO & llms.txt',
      '100% Guaranteed ROI • Zero Lock-In Contract',
    ],
  },
  {
    name: 'Enterprise Territory Dominance',
    price: 'Custom',
    period: 'ROI Plan',
    tag: 'MULTI-LOCATION & HIGH-VELOCITY',
    desc: 'Reinvest your saved retainer into human-led authority link building, Digital PR, paid search, and multi-market scale.',
    features: [
      'Everything in the Autonomous SEO + AEO Engine',
      'High-Authority Digital PR & Earned Link Building',
      'Google LSA, Paid Search & Social Ad Management',
      'Custom CRM AI Employees & API Integrations',
      'Dedicated Senior NJ & FL Account Strategists',
    ],
  },
]

export function Economics() {
  return (
    <section id="economics" className="border-b border-[#0504aa]/15 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#8c742b]">
            03 — THE ECONOMICS // NJ &amp; FL MARKET RECONNAISSANCE
          </p>
          <h2 className="mt-3 text-balance text-4xl font-bold leading-tight tracking-tight text-[#0504aa] sm:text-5xl">
            See What Local Competitors Charge—And Why Smart Owners Switch to Lion Heart.
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-[#0b3655]/85">
            We benchmarked agency pricing across{' '}
            <strong className="text-[#0b3655]">Monmouth County, NJ</strong> and{' '}
            <strong className="text-[#0b3655]">Palm Beach County, FL</strong>. When AI
            automates the repetitive technical heavy lifting, your budget stops
            leaking into bloated retainers.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-[#0b3655]/15 bg-[#f6f7f9] p-7">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#0b3655]/60">
              Legacy Red Bank / Boca Agencies
            </p>
            <p className="mt-4 text-3xl font-bold tracking-tight text-[#0b3655]/70 line-through decoration-red-600/70">
              $5,000–$15,000<span className="text-base font-normal">/mo</span>
            </p>
            <p className="mt-1 text-xs font-medium text-red-600">
              + $20,000 Minimum Web Builds &amp; 12-Mo Lock-In
            </p>
            <ul className="mt-7 space-y-3.5 text-sm text-[#0b3655]/80">
              {legacyAgency.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="font-bold text-red-600">✕</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#0b3655]/15 bg-[#f6f7f9] p-7">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#8c742b]">
              Piecemeal AEO &amp; Tool Vendors
            </p>
            <p className="mt-4 text-3xl font-bold tracking-tight text-[#0b3655]/80 line-through decoration-[#ec7834]">
              $2,500–$7,000<span className="text-base font-normal">/mo</span>
            </p>
            <p className="mt-1 text-xs font-medium text-[#8c742b]">
              + $1,500 Audit Fees &amp; 4 Separate Subscriptions
            </p>
            <ul className="mt-7 space-y-3.5 text-sm text-[#0b3655]/80">
              {fragmentedVendors.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="font-bold text-[#ec7834]">✕</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative rounded-2xl border-2 border-[#0504aa] bg-gradient-to-b from-[#0b3655] to-[#0504aa] p-7 text-white shadow-xl">
            <span className="absolute -top-3.5 right-6 rounded-full bg-[#ec7834] px-3.5 py-1 font-mono text-[0.68rem] font-bold uppercase tracking-wider text-white shadow">
              100% Guaranteed ROI
            </span>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#dd9933]">
              The Lion Heart Max Mode Model
            </p>
            <p className="mt-4 text-3xl font-bold tracking-tight text-white">
              From $499<span className="text-base font-normal text-white/80">/mo</span>
            </p>
            <p className="mt-1 text-xs font-semibold text-[#dd9933]">
              Month-to-Month • Zero Lock-In • All-In-One AI Stack
            </p>
            <ul className="mt-7 space-y-3.5 text-sm font-medium text-white">
              {lionheartMax.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="font-bold text-[#dd9933]">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20">
          <div className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#8c742b]">
              TRANSPARENT MONTH-TO-MONTH TIERS
            </span>
            <h3 className="mt-2 text-3xl font-bold tracking-tight text-[#0504aa] sm:text-4xl">
              No Hidden Retainers. Choose Your Growth Velocity.
            </h3>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={
                  'flex flex-col justify-between rounded-2xl border p-8 ' +
                  (tier.featured
                    ? 'border-2 border-[#ec7834] bg-[#0b3655] text-white shadow-xl'
                    : 'border-[#0504aa]/20 bg-[#f6f7f9] text-[#0b3655]')
                }
              >
                <div>
                  <span
                    className={
                      'inline-block rounded-full px-3 py-1 font-mono text-[0.65rem] font-bold uppercase tracking-wider ' +
                      (tier.featured ? 'bg-[#ec7834] text-white' : 'bg-[#0504aa]/10 text-[#0504aa]')
                    }
                  >
                    {tier.tag}
                  </span>
                  <h4 className="mt-4 text-xl font-bold tracking-tight">{tier.name}</h4>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className={'text-4xl font-bold tracking-tight ' + (tier.featured ? 'text-[#dd9933]' : 'text-[#0504aa]')}>
                      {tier.price}
                    </span>
                    <span className={'text-sm font-medium ' + (tier.featured ? 'text-white/80' : 'text-[#0b3655]/70')}>
                      {tier.period}
                    </span>
                  </div>
                  <p className={'mt-3 text-sm leading-relaxed ' + (tier.featured ? 'text-white/85' : 'text-[#0b3655]/80')}>
                    {tier.desc}
                  </p>
                  <ul className="mt-6 space-y-2.5 border-t border-current/10 pt-5 text-xs font-medium">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span aria-hidden="true" className={tier.featured ? 'font-bold text-[#ec7834]' : 'font-bold text-[#0504aa]'}>✓</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <Link
                    href="/contact"
                    className={
                      'block w-full rounded-full px-5 py-3.5 text-center text-sm font-bold ' +
                      (tier.featured
                        ? 'bg-[#ec7834] text-white shadow-lg hover:bg-[#d4621f]'
                        : 'bg-[#0504aa] text-white hover:bg-[#0b3655]')
                    }
                  >
                    Deploy {tier.name.split(' ')[0]} Plan ↗
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-2xl border border-[#0504aa]/20 bg-[#f5f7fb] p-6 sm:p-7">
            <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
              <div className="max-w-3xl">
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#8c742b]">
                  PREFER A ONE-TIME BUILD FIRST? // PRODUCTIZED 14-DAY LAUNCH SPRINT
                </p>
                <h4 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#071a2f]">
                  14-Day Next.js + AEO/GEO Foundation Sprint — $1,995 One-Time
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#3f5368]">
                  Not ready for a monthly plan yet? Launch a custom, sub-second 100/100 Core Web Vitals Next.js website with full LocalBusiness/FAQPage/Speakable JSON-LD schema, <code>llms.txt</code>, clean NAP alignment, and Google Business Profile overhaul in 14 days flat—with <strong>100% codebase &amp; domain ownership</strong> and zero ongoing obligation.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="rounded-full bg-[#ec7834] px-6 py-3 text-xs font-bold text-white shadow hover:bg-[#d4621f]"
                >
                  Book 14-Day Sprint ↗
                </Link>
                <Link
                  href="/compare"
                  className="rounded-full border border-[#0504aa] px-5 py-3 text-xs font-bold text-[#0504aa] hover:bg-[#0504aa] hover:text-white"
                >
                  See Full Agency Comparison →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
