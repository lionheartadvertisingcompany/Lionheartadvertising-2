'use client'

import { MICROSOFT_CREDENTIALS, SEMRUSH_CREDENTIALS, VERIFIED_CREDENTIALS } from '@/lib/credentials'

interface VerifiedCredentialsGridProps {
  id?: string
  eyebrow?: string
  heading?: string
  subcopy?: string
  compact?: boolean
}

export function VerifiedCredentialsGrid({
  id = 'verified-credentials',
  eyebrow = `PUBLICLY VERIFIABLE THIRD-PARTY CREDENTIALS · ${VERIFIED_CREDENTIALS.length} ACTIVE CERTIFICATIONS`,
  heading = 'Verified Microsoft Advertising & Semrush Academy Certifications',
  subcopy = 'Every badge below is held directly by founder Peter DiMaira and links straight to its independent public verification record on Credly (Microsoft Advertising) or Skilljar (Semrush Academy).',
  compact = false,
}: VerifiedCredentialsGridProps) {
  return (
    <div id={id} className={compact ? 'mt-10' : 'mt-12'}>
      <div className="max-w-3xl">
        <p className="lh-eyebrow">{eyebrow}</p>
        <h2 className="lh-h2">{heading}</h2>
        <p className="mt-2.5 text-base leading-relaxed text-[#33485c]">{subcopy}</p>
      </div>

      {/* Featured Row: 4 Official Microsoft Advertising Credly Badges */}
      <div className="mt-7">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#7a631f]">
          MICROSOFT ADVERTISING · 4 CREDLY VERIFIED BADGES (CERTIFIED EXPERT · SEARCH · DISPLAY &amp; VIDEO · RETAIL)
        </p>
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MICROSOFT_CREDENTIALS.map((cred, idx) => (
            <article
              key={cred.id}
              className={`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-xs transition hover:border-[#0504aa]/45 ${
                idx === 0
                  ? 'border-[#7a631f]/50 ring-1 ring-[#7a631f]/20'
                  : 'border-[#071a2f]/16'
              }`}
            >
              <div className="flex flex-col items-center text-center">
                {cred.badgeImage && (
                  <a
                    href={cred.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex rounded-xl p-1 transition hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
                    aria-label={`Verify ${cred.title} on Credly`}
                  >
                    <img
                      src={cred.badgeImage}
                      alt={cred.badgeAlt || cred.title}
                      width={120}
                      height={120}
                      loading="lazy"
                      decoding="async"
                      className="size-[120px] object-contain"
                    />
                  </a>
                )}
                <span
                  className={`mt-3 inline-flex items-center gap-1.5 rounded px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider ${
                    idx === 0
                      ? 'bg-[#071a2f] text-[#e8b84b]'
                      : 'border border-[#071a2f]/12 bg-[#faf8f4] text-[#7a631f]'
                  }`}
                >
                  {idx === 0 ? 'Top-Tier Expert · Credly Verified' : 'Microsoft Advertising · Credly'}
                </span>
                <h3 className="mt-3 text-base font-extrabold leading-snug text-[#071a2f]">
                  {cred.title}
                </h3>
                {!compact && (
                  <p className="mt-2 text-xs leading-relaxed text-[#33485c]">{cred.summary}</p>
                )}
              </div>

              <div className="mt-5 border-t border-[#071a2f]/10 pt-4 text-center">
                <p className="font-mono text-[11px] text-[#4b5c6e]">
                  Issued {cred.issuedDisplay} · Verified by Credly
                </p>
                <a
                  href={cred.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex min-h-11 items-center justify-center rounded-lg border border-[#0504aa]/30 bg-[#faf8f4] px-4 py-2 text-xs font-bold text-[#0504aa] transition hover:bg-[#0504aa] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
                >
                  Verify Badge on Credly ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Second Row: Verified Semrush Academy Certifications */}
      <div className="mt-9">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#7a631f]">
          {`SEMRUSH ACADEMY · ${SEMRUSH_CREDENTIALS.length} VERIFIED AI SEARCH, TECHNICAL, ON-PAGE & LOCAL SEO CERTIFICATIONS`}
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SEMRUSH_CREDENTIALS.map((cred) => (
            <article
              key={cred.id}
              className="flex flex-col justify-between rounded-xl border border-[#071a2f]/14 bg-white p-5 shadow-xs transition hover:border-[#0504aa]/45"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#7a631f]">
                    <span
                      aria-hidden="true"
                      className="inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-[#c24e10] text-[10px] font-bold text-white"
                    >
                      ✓
                    </span>
                    {cred.issuer}
                  </span>
                  <span className="rounded border border-[#071a2f]/12 bg-[#faf8f4] px-2 py-0.5 font-mono text-[10px] font-bold text-[#071a2f]">
                    VERIFIED
                  </span>
                </div>

                <h3 className="mt-3 text-base font-extrabold leading-snug text-[#071a2f]">
                  {cred.title}
                </h3>

                {!compact && (
                  <p className="mt-2 text-xs leading-relaxed text-[#33485c]">{cred.summary}</p>
                )}
              </div>

              <div className="mt-4 border-t border-[#071a2f]/10 pt-3">
                <p className="font-mono text-[11px] text-[#4b5c6e]">
                  ID: <span className="font-semibold text-[#071a2f]">{cred.credentialCode}</span> · Valid thru{' '}
                  {cred.expiresDisplay}
                </p>
                <a
                  href={cred.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex min-h-11 items-center text-xs font-bold text-[#0504aa] underline decoration-[#0504aa]/40 underline-offset-4 hover:text-[#c24e10] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
                >
                  Verify Official Certificate ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
