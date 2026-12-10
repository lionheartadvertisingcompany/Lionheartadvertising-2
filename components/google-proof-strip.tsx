import Link from 'next/link'

const proofMetrics = [
  {
    value: '5.0 ★',
    label: 'Verified Google Rating',
    detail: '7 verified 5-star Google reviews • Atlantic Highlands HQ',
    href: 'https://www.google.com/maps?cid=16598263531711260387',
    external: true,
  },
  {
    value: '17+ Yrs',
    label: 'Operating Since 2009',
    detail: '50+ years collective NJ & FL direct-response experience',
    href: '/agency',
    external: false,
  },
  {
    value: '+300%',
    label: 'Organic Rank Lift',
    detail: 'AASTRO Roofing & >$50 paid CPA reduction verified',
    href: '/showcase',
    external: false,
  },
  {
    value: '100%',
    label: 'Client Asset Ownership',
    detail: 'Month-to-month terms • Zero domain or code hostage fees',
    href: '/compare',
    external: false,
  },
]

const trustHighlights = [
  {
    quote:
      'Organic search rankings climbed 300% across our target service radius while paid Cost Per Acquisition dropped by more than $50 per lead.',
    source: 'AASTRO Roofing — Local SEO & Paid Search Turnaround',
    tag: 'SEO & SEM',
  },
  {
    quote:
      'Audited hidden form routing leaks sending homeowner calls to third-party directories, restored 100% direct ownership, and lifted immediate inbound calls.',
    source: 'Diversified Roofing — Conversion Leak Audit & Recovery',
    tag: 'Funnel Rescue',
  },
  {
    quote:
      'Engineered dual Google + Microsoft (Bing) Ads campaigns that lowered CPCs while increasing regional foot traffic and merchant leads.',
    source: 'The Big Apple Shopping Bazaar — Dual-Engine SEM',
    tag: 'Bing & Google SEM',
  },
]

export function GoogleProofStrip() {
  return (
    <section
      aria-label="Verified ratings and client outcomes"
      className="border-b border-[#0504aa]/15 bg-white py-12 lg:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#8c742b]">
              VERIFIED REPUTATION &amp; TRACK RECORD // EST. JULY 18, 2009
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#071a2f] sm:text-3xl">
              5.0 ★ on Google Maps. Real Turnarounds Across NJ &amp; South Florida.
            </h2>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href="https://www.google.com/maps?cid=16598263531711260387"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0504aa]/25 bg-[#f5f7fb] px-4 py-2 text-xs font-bold text-[#0504aa] hover:border-[#0504aa] hover:bg-[#0504aa] hover:text-white"
            >
              Read Verified Google Reviews ↗
            </a>
            <Link
              href="/compare"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#071a2f] px-4 py-2 text-xs font-bold text-[#dd9933] hover:bg-[#0504aa] hover:text-white"
            >
              Compare Us vs. Local Agencies →
            </Link>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {proofMetrics.map((m) =>
            m.external ? (
              <a
                key={m.label}
                href={m.href}
                target="_blank"
                rel="noopener noreferrer"
                className="lh-card lh-card-hover block p-5"
              >
                <p className="text-2xl font-extrabold tracking-tight text-[#0504aa]">{m.value}</p>
                <p className="mt-1 text-sm font-bold text-[#071a2f]">{m.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#3f5368]">{m.detail}</p>
              </a>
            ) : (
              <Link key={m.label} href={m.href} className="lh-card lh-card-hover block p-5">
                <p className="text-2xl font-extrabold tracking-tight text-[#0504aa]">{m.value}</p>
                <p className="mt-1 text-sm font-bold text-[#071a2f]">{m.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#3f5368]">{m.detail}</p>
              </Link>
            ),
          )}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {trustHighlights.map((item) => (
            <blockquote
              key={item.source}
              className="rounded-2xl border border-[#071a2f]/10 bg-[#f6f7f9] p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[0.68rem] font-bold uppercase tracking-wider text-[#8c742b]">
                  {item.tag}
                </span>
                <span aria-label="Verified outcome" className="font-mono text-xs font-bold text-[#ec7834]">
                  ★★★★★
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#071a2f]">&ldquo;{item.quote}&rdquo;</p>
              <footer className="mt-3 border-t border-[#071a2f]/10 pt-2.5 text-xs font-semibold text-[#3f5368]">
                {item.source}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
