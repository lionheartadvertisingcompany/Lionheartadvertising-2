import { Check, X, ShieldCheck, ArrowUpRight, Sparkles } from 'lucide-react'
import Link from 'next/link'

const legacyAgency = [
  '$20,000+ upfront website build minimums',
  '12-month ironclad retainer lock-in contracts',
  'Manual, slow On-Page SEO billed at senior rates',
  'Zero ChatGPT / Perplexity (AEO/GEO) entity engineering',
  'No 24/7 AI Voice or <60s missed-call SMS rescue',
  'Opaque monthly PDF reports with vanity metrics',
]

const fragmentedVendors = [
  '$1,500+ standalone fee just for an AEO audit',
  '$4,000–$7,000 extra for AEO schema foundation',
  'Separate $495/mo vendor for Google Business Profile',
  'Separate subscription for AI Voice & CRM chatbots',
  'Disconnected tools that never share attribution data',
  'Still requires you to manage 3–4 separate vendors',
]

const lionheartMax = [
  '100% Automated On-Page SEO, AEO, GEO & AIO baked in',
  'Free Instant AI & AEO Audit (Save $1,500 upfront)',
  '24/7 Bilingual AI Voice Receptionist & <60s SMS Rescue',
  '100/100 Core Web Vitals Next.js high-conversion build',
  'Month-to-Month transparency — Zero lock-in contracts',
  '100% Guaranteed ROI backed by 15+ years in NJ & FL',
]

const tiers = [
  {
    name: 'AI Voice & Local Map Pack Rescue',
    price: '$499',
    period: '/mo',
    tag: 'FASTEST REVENUE WIN',
    desc: 'Stop losing inbound calls and dominate local Google Maps in Delray Beach, Atlantic Highlands, or your home zip code.',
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
            03 — THE ECONOMICS // FL &amp; NJ MARKET RECONNAISSANCE
          </p>
          <h2 className="mt-3 text-balance text-4xl font-bold leading-tight tracking-tight text-[#0504aa] sm:text-5xl">
            See What Local Competitors Charge—And Why Smart Owners Switch to Lion Heart.
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-[#0b3655]/85">
            We benchmarked agency pricing across{' '}
            <strong className="text-[#0b3655]">Palm Beach County, FL</strong> and{' '}
            <strong className="text-[#0b3655]">Monmouth County, NJ</strong>. When AI
            automates the repetitive technical heavy lifting, your budget stops
            leaking into bloated retainers.
          </p>
        </div>

        {/* 3-Column Market Showdown */}
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {/* Column 1: Legacy Agencies */}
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
            <ul className="mt-7 space-y-3.5">
              {legacyAgency.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#0b3655]/75">
                  <X className="mt-0.5 size-4 shrink-0 text-red-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Piecemeal AI / AEO Vendors */}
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
            <ul className="mt-7 space-y-3.5">
              {fragmentedVendors.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#0b3655]/80">
                  <X className="mt-0.5 size-4 shrink-0 text-[#ec7834]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Lion Heart Max Mode */}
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
            <ul className="mt-7 space-y-3.5">
              {lionheartMax.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-white">
                  <Check className="mt-0.5 size-4 shrink-0 text-[#dd9933]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Transparent Productized Packages */}
        <div className="mt-20">
          <div className="text-center max-w-2xl mx-auto">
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
                  'flex flex-col justify-between rounded-2xl border p-8 transition-all ' +
                  (tier.featured
                    ? 'border-2 border-[#ec7834] bg-[#0b3655] text-white shadow-xl'
                    : 'border-[#0504aa]/20 bg-[#f6f7f9] text-[#0b3655]')
                }
              >
                <div>
                  <span
                    className={
                      'inline-block rounded-full px-3 py-1 font-mono text-[0.65rem] font-bold uppercase tracking-wider ' +
                      (tier.featured
                        ? 'bg-[#ec7834] text-white'
                        : 'bg-[#0504aa]/10 text-[#0504aa]')
                    }
                  >
                    {tier.tag}
                  </span>
                  <h4
                    className={
                      'mt-4 text-xl font-bold tracking-tight ' +
                      (tier.featured ? 'text-white' : 'text-[#0b3655]')
                    }
                  >
                    {tier.name}
                  </h4>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span
                      className={
                        'text-4xl font-bold tracking-tight ' +
                        (tier.featured ? 'text-[#dd9933]' : 'text-[#0504aa]')
                      }
                    >
                      {tier.price}
                    </span>
                    <span
                      className={
                        'text-sm font-medium ' +
                        (tier.featured ? 'text-white/80' : 'text-[#0b3655]/70')
                      }
                    >
                      {tier.period}
                    </span>
                  </div>
                  <p
                    className={
                      'mt-3 text-sm leading-relaxed ' +
                      (tier.featured ? 'text-white/85' : 'text-[#0b3655]/80')
                    }
                  >
                    {tier.desc}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-current/10 pt-5">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-xs font-medium">
                        < ShieldCheck
                          className={
                            'mt-0.5 size-4 shrink-0 ' +
                            (tier.featured ? 'text-[#ec7834]' : 'text-[#0504aa]')
                          }
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <Link
                    href="/contact"
                    className={
                      'inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-bold transition-all ' +
                      (tier.featured
                        ? 'bg-[#ec7834] text-white shadow-lg hover:bg-[#d4621f]'
                        : 'bg-[#0504aa] text-white hover:bg-[#0b3655]')
                    }
                  >
                    <Sparkles className="size-4" />
                    Deploy {tier.name.split(' ')[0]} Plan
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
