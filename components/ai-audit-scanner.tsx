'use client'

import { useState } from 'react'
import Link from 'next/link'
import { CALENDAR_BOOKING_URL } from '@/lib/booking'
import { trackAiAuditScan, trackLeadConversion } from '@/lib/analytics'

type MarketRegion = 'atlantic-highlands-nj' | 'delray-fl' | 'national'
type SpendTier = 'starter' | 'growth' | 'legacy'

interface AuditFinding {
  status: 'critical' | 'warning' | 'pass'
  title: string
  detail: string
  fix: string
}

interface LiveTelemetry {
  httpStatus: number
  responseTimeMs: number
  https: boolean
  hasLlmsTxt?: boolean
  hasSitemap?: boolean
  blocksGptBot?: boolean
  wordCount?: number
  textHtmlRatio?: number
  titleLength?: number
  descLength?: number
  h1Count?: number
  schemaTypes?: string[]
}

interface AuditResult {
  mode: 'live' | 'benchmark' | 'unreachable'
  domain: string
  regionLabel: string
  aeoScore: number
  schemaScore: number
  voiceScore: number
  estimatedAnnualSavings: string
  telemetry: LiveTelemetry | null
  findings: AuditFinding[]
}

const regionNotes: Record<MarketRegion, string> = {
  'atlantic-highlands-nj':
    'Across Atlantic Highlands, Middletown, Rumson & Red Bank, legacy agencies bill $5,000+/mo while neglecting llms.txt, ChatGPT/Perplexity entity schema, and 24/7 AI voice reception.',
  'delray-fl':
    'Across Delray Beach & Boca Raton, 78% of local service businesses lack llms.txt and bilingual 60-second missed-call text-back: losing 30–40% of after-hours inbound calls to competitors.',
  national:
    'Across competitive U.S. markets, answer engines (ChatGPT, Perplexity, Gemini, Google AI Overviews) intercept over 42% of commercial searches before buyers ever click a traditional link.',
}

export function AiAuditScanner() {
  const [url, setUrl] = useState('')
  const [region, setRegion] = useState<MarketRegion>('atlantic-highlands-nj')
  const [spend, setSpend] = useState<SpendTier>('growth')
  const [scanning, setScanning] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [result, setResult] = useState<AuditResult | null>(null)

  const [leadEmail, setLeadEmail] = useState('')
  const [leadPhone, setLeadPhone] = useState('')
  const [smsConsent, setSmsConsent] = useState(false)
  const [leadSaving, setLeadSaving] = useState(false)
  const [leadSent, setLeadSent] = useState(false)

  async function handleRunScan(e: React.FormEvent) {
    e.preventDefault()
    if (!url.trim()) {
      setErrorMsg('Please enter your website domain (e.g., yourcompany.com) to run the live crawl.')
      return
    }
    setScanning(true)
    setErrorMsg(null)
    setResult(null)
    setLeadSent(false)

    try {
      const res = await fetch('/api/live-audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: url.trim(), region, spend }),
      })
      const data = await res.json()
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not complete scan. Please try again.')
      } else {
        trackAiAuditScan({
          domain: data.domain,
          region: data.regionLabel,
          aeoScore: data.aeoScore,
          schemaScore: data.schemaScore,
        })
        setResult(data)
      }
    } catch {
      setErrorMsg('Network error running live scan. Call (732) 757-4841 for an instant live review.')
    } finally {
      setScanning(false)
    }
  }

  async function handleEmailReport(e: React.FormEvent) {
    e.preventDefault()
    if (!leadEmail || !result) return
    setLeadSaving(true)
    try {
      const summary = [
        `Live AI Scanner Audit (${result.mode}) for ${result.domain}`,
        `Market: ${result.regionLabel} | Est. Savings: ${result.estimatedAnnualSavings}`,
        `Scores: AEO=${result.aeoScore}/100, Schema/SEO=${result.schemaScore}/100, Voice=${result.voiceScore}/100`,
        result.telemetry
          ? `Live Telemetry: HTTP ${result.telemetry.httpStatus}, ${result.telemetry.responseTimeMs}ms, llms.txt=${result.telemetry.hasLlmsTxt}, words=${result.telemetry.wordCount}, ratio=${result.telemetry.textHtmlRatio}%`
          : 'Benchmark Mode',
      ].join('\n')

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `AI Scanner Lead (${result.domain})`,
          email: leadEmail,
          phone: leadPhone,
          town: result.regionLabel,
          website: result.domain,
          plan: 'Live AI & AEO Audit Follow-Up',
          bottleneck: `AEO ${result.aeoScore}/100 · Schema ${result.schemaScore}/100 · Voice ${result.voiceScore}/100`,
          smsConsent,
          auditTelemetry: {
            mode: result.mode,
            aeoScore: result.aeoScore,
            schemaScore: result.schemaScore,
            voiceScore: result.voiceScore,
            estimatedAnnualSavings: result.estimatedAnnualSavings,
            hasLlmsTxt: result.telemetry?.hasLlmsTxt,
            hasSitemap: result.telemetry?.hasSitemap,
            textHtmlRatio: result.telemetry?.textHtmlRatio,
          },
          message: summary,
          source: 'homepage-live-scanner',
        }),
      })
      if (res.ok) {
        trackLeadConversion({
          source: 'homepage-live-scanner',
          plan: 'Live AI & AEO Audit Follow-Up',
          town: result.regionLabel,
        })
        setLeadSent(true)
      }
    } finally {
      setLeadSaving(false)
    }
  }

  return (
    <section id="ai-audit" className="lh-section-navy">
      <div className="lh-wrap">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <p className="lh-eyebrow-gold">
              FREE LIVE CRAWL DIAGNOSTIC · SAVE $1,500 AUDIT FEE
            </p>

            <h2 className="lh-h2-light">
              See What Google, ChatGPT &amp; Callers Actually Experience on Your Site.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-white/85">
              Most agencies charge up to <strong className="text-[#e8b84b]">$1,500</strong> for an AI visibility audit. Enter your domain to inspect your live HTML, <code className="text-[#e8b84b]">llms.txt</code>, Schema.org JSON-LD, Text-to-HTML ratio, and missed-call readiness in seconds, with zero login required.
            </p>

            <div className="mt-7 border-t border-white/20 pt-5">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#e8b84b]">
                Regional Intelligence Note
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/85">
                {regionNotes[region]}
              </p>
              <p className="mt-4 font-mono text-xs text-white/75">
                Zero lock-in contracts · 100% transparent scores
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-md border border-white/15 bg-white p-6 text-[#071a2f] sm:p-8">
              <div className="border-b border-[#071a2f]/14 pb-4">
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#0504aa]">
                  Live Server Telemetry Scanner
                </p>
                <h3 className="mt-1 text-xl font-extrabold tracking-tight text-[#071a2f]">
                  Instant AI Visibility &amp; Revenue Leak Audit
                </h3>
              </div>

              <form onSubmit={handleRunScan} noValidate className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="audit-url"
                    className="block text-sm font-bold text-[#071a2f]"
                  >
                    1. Your website domain
                  </label>
                  <input
                    id="audit-url"
                    type="url"
                    inputMode="url"
                    autoComplete="url"
                    value={url}
                    onChange={(e) => {
                      setUrl(e.target.value)
                      if (errorMsg) setErrorMsg(null)
                    }}
                    placeholder="e.g., jerseyshoreroofing.com"
                    className="mt-2 h-12 w-full rounded-md border border-[#071a2f]/25 bg-[#faf8f4] px-4 text-base font-medium text-[#071a2f] placeholder:text-[#4a6075] focus:border-[#0504aa] focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="audit-region"
                      className="block text-sm font-bold text-[#071a2f]"
                    >
                      2. Market corridor
                    </label>
                    <select
                      id="audit-region"
                      value={region}
                      onChange={(e) => setRegion(e.target.value as MarketRegion)}
                      className="mt-2 h-12 w-full rounded-md border border-[#071a2f]/25 bg-[#faf8f4] px-3.5 text-base font-medium text-[#071a2f] focus:border-[#0504aa] focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
                    >
                      <option value="atlantic-highlands-nj">Monmouth County / NJ</option>
                      <option value="delray-fl">Delray Beach / South FL</option>
                      <option value="national">National / Multi-State</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="audit-spend"
                      className="block text-sm font-bold text-[#071a2f]"
                    >
                      3. Current monthly spend
                    </label>
                    <select
                      id="audit-spend"
                      value={spend}
                      onChange={(e) => setSpend(e.target.value as SpendTier)}
                      className="mt-2 h-12 w-full rounded-md border border-[#071a2f]/25 bg-[#faf8f4] px-3.5 text-base font-medium text-[#071a2f] focus:border-[#0504aa] focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
                    >
                      <option value="starter">Under $1,500 / month</option>
                      <option value="growth">$1,500 – $5,000 / month</option>
                      <option value="legacy">$5,000 – $15,000+ / month</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <button
                    type="submit"
                    disabled={scanning}
                    className="lh-btn-primary w-full disabled:opacity-60"
                  >
                    {scanning
                      ? 'Crawling Live HTML, llms.txt & Schema...'
                      : 'Get My Free Live Site & AI Audit\u00A0→'}
                  </button>
                  <p className="text-center font-mono text-xs text-[#33485c]">
                    60-second live crawl · No credit card · Zero spam follow-ups
                  </p>
                </div>
              </form>

              {errorMsg && (
                <p className="mt-4 rounded-md border border-red-300 bg-red-50 p-3.5 text-sm font-semibold text-red-800">
                  {errorMsg}
                </p>
              )}

              {result && !scanning && (
                <div className="mt-8 space-y-6 border-t border-[#071a2f]/18 pt-6">
                  <div className="flex flex-col justify-between gap-2 border-l-4 border-[#ec7834] bg-[#faf8f4] p-4 sm:flex-row sm:items-center">
                    <div>
                      <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#7a631f]">
                        {result.mode === 'live'
                          ? 'Live Server Telemetry Report'
                          : 'Regional Benchmark Report'}
                      </span>
                      <p className="text-lg font-extrabold text-[#071a2f]">{result.domain}</p>
                    </div>
                    <div className="sm:text-right">
                      <span className="font-mono text-xs uppercase tracking-widest text-[#33485c]">
                        Est. Retainer Savings
                      </span>
                      <p className="text-xl font-extrabold text-[#b5470d]">
                        {result.estimatedAnnualSavings}
                      </p>
                    </div>
                  </div>

                  {result.telemetry && result.mode === 'live' && (
                    <div className="flex flex-wrap gap-x-4 gap-y-1 border-y border-[#071a2f]/14 py-3 font-mono text-xs text-[#071a2f]">
                      <span>HTTP {result.telemetry.httpStatus} ({result.telemetry.responseTimeMs}ms)</span>
                      <span>llms.txt: {result.telemetry.hasLlmsTxt ? 'FOUND' : 'MISSING'}</span>
                      <span>sitemap.xml: {result.telemetry.hasSitemap ? 'FOUND' : 'MISSING'}</span>
                      <span>Text/HTML: {result.telemetry.textHtmlRatio}% ({result.telemetry.wordCount}w)</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 border-b border-[#071a2f]/14 pb-5 sm:grid-cols-3">
                    <div>
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#33485c]">
                        AEO / ChatGPT
                      </p>
                      <p className="mt-1 text-3xl font-extrabold text-[#b5470d]">
                        {result.aeoScore}/100
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#33485c]">
                        SEO &amp; Schema
                      </p>
                      <p className="mt-1 text-3xl font-extrabold text-[#7a631f]">
                        {result.schemaScore}/100
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#33485c]">
                        24/7 Call Capture
                      </p>
                      <p className="mt-1 text-3xl font-extrabold text-[#0504aa]">
                        {result.voiceScore}/100
                      </p>
                    </div>
                  </div>

                  <div className="divide-y divide-[#071a2f]/14">
                    {result.findings.map((f) => (
                      <div key={f.title} className="py-4 first:pt-0">
                        <h4 className="text-base font-bold text-[#071a2f]">
                          <span
                            className={
                              f.status === 'pass'
                                ? 'mr-2 text-emerald-700'
                                : f.status === 'warning'
                                  ? 'mr-2 text-[#7a631f]'
                                  : 'mr-2 text-[#c24e10]'
                            }
                          >
                            {f.status === 'pass' ? '✓' : '▲'}
                          </span>
                          {f.title}
                        </h4>
                        <p className="mt-1 text-sm leading-relaxed text-[#33485c]">
                          {f.detail}
                        </p>
                        <p className="mt-2 text-sm font-semibold text-[#0504aa]">
                          Fix: {f.fix}
                        </p>
                      </div>
                    ))}
                  </div>

                  {leadSent ? (
                    <div className="space-y-3 rounded-md border border-emerald-700/30 bg-emerald-50 p-4 text-sm font-semibold text-emerald-900">
                      <p>
                        ✓ Sent. Our Atlantic Highlands / Delray Beach team received your live audit for{' '}
                        <strong>{result.domain}</strong> and will follow up with your written fix plan.
                      </p>
                      {CALENDAR_BOOKING_URL && (
                        <div>
                          <a
                            href={CALENDAR_BOOKING_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="lh-btn-primary"
                          >
                            Book Your 15-Min Walkthrough Slot ↗
                          </a>
                        </div>
                      )}
                    </div>
                  ) : (
                    <form
                      onSubmit={handleEmailReport}
                      className="border-t border-[#071a2f]/18 pt-5"
                    >
                      <p className="text-sm font-bold text-[#071a2f]">
                        Email me the written fix checklist &amp; 15-minute walkthrough
                      </p>
                      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <input
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          required
                          value={leadEmail}
                          onChange={(e) => setLeadEmail(e.target.value)}
                          placeholder="Work email"
                          className="h-12 rounded-md border border-[#071a2f]/25 bg-[#faf8f4] px-3.5 text-base text-[#071a2f] focus:border-[#0504aa] focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
                        />
                        <input
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          value={leadPhone}
                          onChange={(e) => setLeadPhone(e.target.value)}
                          placeholder="Phone (optional)"
                          className="h-12 rounded-md border border-[#071a2f]/25 bg-[#faf8f4] px-3.5 text-base text-[#071a2f] focus:border-[#0504aa] focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
                        />
                        <button
                          type="submit"
                          disabled={leadSaving}
                          className="lh-btn-navy w-full disabled:opacity-60"
                        >
                          {leadSaving ? 'Sending...' : 'Send My Fix Plan\u00A0→'}
                        </button>
                      </div>
                      <label
                        htmlFor="scanner-sms-consent"
                        className="mt-3 flex min-h-[44px] cursor-pointer items-start gap-3 py-1 text-xs leading-relaxed text-[#33485c]"
                      >
                        <input
                          id="scanner-sms-consent"
                          type="checkbox"
                          checked={smsConsent}
                          onChange={(e) => setSmsConsent(e.target.checked)}
                          className="mt-0.5 size-5 shrink-0 cursor-pointer rounded border-[#071a2f]/30 accent-[#0504aa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
                        />
                        <span>
                          Optional: I consent to conversational SMS follow-up on this audit from Lion Heart Advertising. Msg frequency varies. Msg &amp; data rates may apply. Reply STOP to opt out, HELP for help.
                        </span>
                      </label>
                      <p className="flex flex-wrap items-center gap-x-4 pl-8 text-xs text-[#33485c]">
                        <Link
                          href="/privacy-policy"
                          className="inline-flex min-h-[44px] items-center font-semibold text-[#0504aa] underline"
                        >
                          Privacy Policy →
                        </Link>
                        <Link
                          href="/terms#sms-terms"
                          className="inline-flex min-h-[44px] items-center font-semibold text-[#0504aa] underline"
                        >
                          SMS Terms →
                        </Link>
                      </p>
                    </form>
                  )}

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:gap-6">
                    <Link href="/services/aeo-geo-ai-search" className="lh-text-link">
                      Explore AEO &amp; GEO Engine →
                    </Link>
                    <a href="tel:7327574841" className="lh-text-link">
                      Call (732) 757-4841
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
