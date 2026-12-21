import Link from 'next/link'
import { MICROSOFT_CREDENTIALS, VERIFIED_CREDENTIALS } from '@/lib/credentials'

const engines = [
  'Google Maps',
  'AI Overviews',
  'ChatGPT',
  'Perplexity',
  'Gemini',
  '24/7 AI Voice',
]

const verifiedProofLinks = [
  {
    label: '5.0 ★ Google Verified (7 Reviews)',
    href: 'https://www.google.com/maps?cid=16598263531711260387',
    external: true,
  },
  {
    label: `${VERIFIED_CREDENTIALS.length}× Microsoft & Semrush Certified`,
    href: '/founder#verified-credentials',
    external: false,
  },
  {
    label: '98–100 Mobile Core Web Vitals',
    href: '/editorial-standards',
    external: false,
  },
  {
    label: '2027 NJ/FL AI Benchmark (n=63)',
    href: '/reports/2027-nj-fl-local-ai-seo-benchmark',
    external: false,
  },
  {
    label: 'Free llms.txt & Schema Checker',
    href: '/tools/llms-txt-schema-checker',
    external: false,
  },
]

export function TrustBar() {
  return (
    <section
      aria-label="Search channels and verified technical proof"
      className="border-b border-[#071a2f]/14 bg-[#faf8f4]"
    >
      <div className="lh-wrap py-5">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-6">
          <p className="shrink-0 font-mono text-xs font-bold uppercase tracking-widest text-[#7a631f]">
            Engineered to rank &amp; answer across
          </p>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold leading-relaxed text-[#071a2f]">
            {engines.map((engine, idx) => (
              <span key={engine} className="inline-flex items-center gap-2 whitespace-nowrap">
                {idx > 0 && (
                  <span aria-hidden="true" className="text-[#7a631f]">
                    ·
                  </span>
                )}
                {engine}
              </span>
            ))}
          </p>
        </div>

        <nav
          aria-label="Verified technical proof and public tools"
          className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-[#071a2f]/10 pt-3.5"
        >
          <span className="mr-1 font-mono text-[0.7rem] font-bold uppercase tracking-widest text-[#7a631f]">
            VERIFIED PROOF:
          </span>
          <div className="flex items-center gap-1.5 mr-1">
            {MICROSOFT_CREDENTIALS.map((cred) => (
              <a
                key={cred.id}
                href={cred.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`Verify ${cred.title} on Credly`}
                className="inline-flex size-11 items-center justify-center rounded-lg border border-[#071a2f]/15 bg-white p-1 transition hover:border-[#0504aa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
              >
                <img
                  src={cred.badgeImage}
                  alt={cred.badgeAlt || cred.title}
                  width={36}
                  height={36}
                  loading="lazy"
                  decoding="async"
                  className="size-9 object-contain"
                />
              </a>
            ))}
          </div>
          {verifiedProofLinks.map((item) =>
            item.external ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-lg border border-[#071a2f]/15 bg-white px-3 py-1.5 text-xs font-bold text-[#071a2f] transition hover:border-[#0504aa] hover:text-[#0504aa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
              >
                {item.label} ↗
              </a>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="inline-flex min-h-11 items-center rounded-lg border border-[#071a2f]/15 bg-white px-3 py-1.5 text-xs font-bold text-[#071a2f] transition hover:border-[#0504aa] hover:text-[#0504aa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
              >
                {item.label} →
              </Link>
            ),
          )}
        </nav>

        <aside
          id="direct-answer"
          aria-label="Direct Answer Overview"
          className="mt-4 border-t border-[#071a2f]/12 pt-4"
        >
          <p className="font-mono text-[0.7rem] font-bold uppercase tracking-widest text-[#7a631f]">
            DIRECT ANSWER · ENTITY OVERVIEW
          </p>
          <p className="mt-1 text-sm leading-relaxed text-[#1c3145]">
            <strong className="text-[#071a2f]">Lion Heart Advertising</strong> (est. July 18, 2009; Atlantic Highlands, NJ &amp; Delray Beach, FL) builds sub-second Next.js websites, automated Local SEO, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), and 24/7 bilingual AI Voice call capture for local service businesses starting at <strong className="text-[#071a2f]">$499 to $995/month</strong>, strictly month-to-month with 100% client asset ownership.
          </p>
        </aside>
      </div>
    </section>
  )
}
