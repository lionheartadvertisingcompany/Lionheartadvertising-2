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

const caseOutcomes = [
  {
    tag: 'SEO & SEM TURNAROUND',
    client: 'AASTRO Roofing · Delray Beach, FL',
    metric: '+300% Organic · -$50+ CPA',
    summary:
      'Expanded local organic search visibility 300% across the target service radius while reducing paid Cost Per Acquisition by more than $50 per conversion.',
  },
  {
    tag: 'CONVERSION LEAK RESCUE',
    client: 'Diversified Roofing · South Florida',
    metric: '100% Direct Lead Recovery',
    summary:
      'Diagnosed legacy form-routing leaks siphoning homeowner inquiries to third-party directories, restored direct lead ownership, and lifted inbound phone volume.',
  },
  {
    tag: 'DUAL-ENGINE PAID SEARCH',
    client: 'The Big Apple Shopping Bazaar · FL',
    metric: 'Lower CPC · Higher Foot Traffic',
    summary:
      'Combined localized Google Ads with lower-CPC Microsoft Advertising (Bing Ads) and directory hygiene to raise seasonal foot traffic and vendor leads.',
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
              5.0 ★ on Google Maps. Verified Turnarounds Across NJ &amp; South Florida.
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <a
              href="https://www.google.com/maps?cid=16598263531711260387"
              target="_blank"
              rel="noopener noreferrer"
              className="lh-text-link"
            >
              Inspect 7 Verified Google Reviews ↗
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

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {caseOutcomes.map((item) => (
            <article
              key={item.client}
              className="rounded-md border border-[#071a2f]/14 border-l-4 border-l-[#7a631f] bg-[#faf8f4] p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs font-bold uppercase">
                <span className="text-[#7a631f]">{item.tag}</span>
                <span className="text-[#0504aa]">{item.metric}</span>
              </div>
              <h3 className="mt-2.5 text-base font-extrabold text-[#071a2f]">{item.client}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#263b50]">{item.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
