import Link from 'next/link'

const proofMetrics = [
  {
    value: '5.0 ★',
    label: 'Verified Google Rating',
    detail: '7 verified 5-star Google reviews at our Atlantic Highlands HQ',
    href: 'https://www.google.com/maps?cid=16598263531711260387',
    external: true,
  },
  {
    value: '17+ Yrs',
    label: 'Operating Since 2009',
    detail: '50+ years collective NJ & South Florida direct-response track record',
    href: '/agency',
    external: false,
  },
  {
    value: '+300%',
    label: 'Organic Rank Lift',
    detail: 'AASTRO Roofing search lift with >$50 lower paid CPA verified',
    href: '/showcase',
    external: false,
  },
  {
    value: '100%',
    label: 'Client Asset Ownership',
    detail: 'Month-to-month terms with zero domain or codebase hostage fees',
    href: '/compare',
    external: false,
  },
]

const trustHighlights = [
  {
    tag: 'SEO & SEM',
    source: 'AASTRO Roofing — Local SEO & Paid Search Turnaround',
    quote:
      'Organic search rankings climbed 300% across our target service radius while paid Cost Per Acquisition dropped by more than $50 per lead.',
  },
  {
    tag: 'Funnel Rescue',
    source: 'Diversified Roofing — Conversion Leak Audit & Recovery',
    quote:
      'Audited hidden form routing leaks sending homeowner calls to third-party directories, restored 100% direct ownership, and lifted immediate inbound calls.',
  },
  {
    tag: 'Dual-Engine SEM',
    source: 'The Big Apple Shopping Bazaar — Google & Bing Ads',
    quote:
      'Engineered dual Google + Microsoft (Bing) Ads campaigns that lowered CPCs while increasing regional foot traffic and merchant leads.',
  },
]

export function GoogleProofStrip() {
  return (
    <section aria-label="Verified ratings and client outcomes" className="lh-section">
      <div className="lh-wrap">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="lh-eyebrow">VERIFIED TRACK RECORD · EST. JULY 18, 2009</p>
            <h2 className="lh-h2">
              5.0 ★ on Google Maps. Real Turnarounds Across NJ &amp; South Florida.
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <a
              href="https://www.google.com/maps?cid=16598263531711260387"
              target="_blank"
              rel="noopener noreferrer"
              className="lh-text-link"
            >
              Read Google Reviews ↗
            </a>
            <Link href="/compare" className="lh-text-link">
              Compare Us vs. Local Agencies →
            </Link>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 border-t border-[#071a2f]/18 sm:grid-cols-2 lg:grid-cols-4">
          {proofMetrics.map((m) => {
            const inner = (
              <>
                <p className="text-3xl font-extrabold tracking-tight text-[#071a2f] group-hover:text-[#0504aa]">
                  {m.value}
                </p>
                <p className="mt-1.5 text-base font-bold text-[#071a2f]">{m.label}</p>
                <p className="mt-1 text-sm leading-relaxed text-[#33485c]">{m.detail}</p>
              </>
            )
            const cls =
              'group block border-b border-[#071a2f]/14 py-5 transition-colors sm:pr-6 lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0'
            return m.external ? (
              <a key={m.label} href={m.href} target="_blank" rel="noopener noreferrer" className={cls}>
                {inner}
              </a>
            ) : (
              <Link key={m.label} href={m.href} className={cls}>
                {inner}
              </Link>
            )
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {trustHighlights.map((item) => (
            <blockquote
              key={item.source}
              className="border-l-2 border-[#8c742b] pl-5"
            >
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a631f]">
                {item.tag}
              </p>
              <p className="mt-2 text-base leading-relaxed text-[#071a2f]">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-3 text-xs font-semibold text-[#33485c]">
                {item.source}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
