'use client'

import { useState } from 'react'
import Link from 'next/link'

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
    'In the Atlantic Highlands, Middletown, Rumson & Red Bank corridor, legacy agencies charge $5,000+/mo retainers while neglecting llms.txt, ChatGPT/Perplexity entity schema, and 24/7 AI voice reception.',
  'delray-fl':
    'In the Delray Beach & Boca Raton corridor, 78% of local service businesses lack llms.txt and bilingual 60-second missed-call text-back—losing 30–40% of after-hours inbound calls to competitors.',
  national:
    'Across competitive U.S. markets, answer engines (ChatGPT, Perplexity, Gemini, Google AI Overviews) now intercept over 42% of commercial searches before buyers ever click a traditional link.',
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
  const [leadSaving, setLeadSaving] = useState(false)
  const [leadSent, setLeadSent] = useState(false)

  async function handleRunScan(e: React.FormEvent) {
    e.preventDefault()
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
          message: summary,
          source: 'homepage-live-scanner',
        }),
      })
      if (res.ok) {
        setLeadSent(true)
      }
    } finally {
      setLeadSaving(false)
    }
  }

  return (
    <section
      id="ai-audit"
      className="relative overflow-hidden border-b border-[#0504aa]/20 bg-gradient-to-br from-[#0b3655] via-[#1c66a0] to-[#0504aa] py-20 text-white lg:py-28"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="inline-block rounded-full border border-[#dd9933]/50 bg-[#0b3655]/80 px-3.5 py-1.5 font-mono text-[0.7rem] font-bold uppercase tracking-widest text-[#dd9933]">
              LIVE CRAWL DIAGNOSTIC // SAVE $1,500 AUDIT FEE
            </p>

            <h2 className="mt-5 text-balance text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Are ChatGPT, Google AI &amp; Missed Calls Sending Your Leads to Competitors?
            </h2>

            <p className="mt-5 text-pretty text-base leading-relaxed text-white/85 sm:text-lg">
              Other agencies in Monmouth County and South Florida charge up to{' '}
              <strong className="text-[#dd9933]">$1,500</strong> just for an Answer
              Engine (AEO) audit. Enter your live domain below—our server inspects your
              real HTML, <code className="text-[#dd9933]">llms.txt</code>, Schema.org
              JSON-LD, Text-to-HTML ratio, and call-capture readiness in seconds.
            </p>

            <div className="mt-8 space-y-4 rounded-2xl border border-white/15 bg-[#0b3655]/75 p-6 backdrop-blur-md">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#dd9933]">
                Live Regional Intelligence Note
              </p>
              <p className="text-sm leading-relaxed text-white/90">
                {regionNotes[region]}
              </p>
              <p className="border-t border-white/15 pt-4 text-xs font-semibold text-[#dd9933]">
                ✓ Zero Lock-In Contracts &nbsp;•&nbsp; ✓ 100% Guaranteed ROI Focus
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/20 bg-white p-6 text-[#0b3655] shadow-2xl sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0504aa]/10 pb-4">
                <div>
                  <span className="font-mono text-[0.7rem] font-bold uppercase tracking-widest text-[#0504aa]">
                    LION HEART LIVE SERVER TELEMETRY
                  </span>
                  <h3 className="text-xl font-bold tracking-tight text-[#0b3655]">
                    Instant AI Visibility &amp; Revenue Leak Scanner
                  </h3>
                </div>
                <span className="rounded-full bg-[#ec7834]/15 px-3 py-1 font-mono text-xs font-bold text-[#ec7834]">
                  LIVE CRAWLER
                </span>
              </div>

              <form onSubmit={handleRunScan} className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="audit-url"
                    className="block text-xs font-bold uppercase tracking-wider text-[#0b3655]"
                  >
                    1. Enter Your Live Website Domain (e.g. yourbusiness.com)
                  </label>
                  <input
                    id="audit-url"
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="e.g., jerseyshoreroofing.com or yourcompany.com"
                    className="mt-2 w-full rounded-xl border border-[#0504aa]/25 bg-[#f6f7f9] px-4 py-3 text-sm font-medium text-[#0b3655] placeholder:text-[#0b3655]/45 focus:border-[#0504aa] focus:bg-white focus:outline-none"
                    required
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="audit-region"
                      className="block text-xs font-bold uppercase tracking-wider text-[#0b3655]"
                    >
                      2. Select Target Market Corridor
                    </label>
                    <select
                      id="audit-region"
                      value={region}
                      onChange={(e) => setRegion(e.target.value as MarketRegion)}
                      className="mt-2 w-full rounded-xl border border-[#0504aa]/25 bg-[#f6f7f9] px-3.5 py-3 text-sm font-medium text-[#0b3655] focus:border-[#0504aa] focus:bg-white focus:outline-none"
                    >
                      <option value="atlantic-highlands-nj">
                        Atlantic Highlands / Monmouth County, NJ
                      </option>
                      <option value="delray-fl">Delray Beach / South FL Corridor</option>
                      <option value="national">National / Multi-State</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="audit-spend"
                      className="block text-xs font-bold uppercase tracking-wider text-[#0b3655]"
                    >
                      3. Current Monthly Marketing Spend
                    </label>
                    <select
                      id="audit-spend"
                      value={spend}
                      onChange={(e) => setSpend(e.target.value as SpendTier)}
                      className="mt-2 w-full rounded-xl border border-[#0504aa]/25 bg-[#f6f7f9] px-3.5 py-3 text-sm font-medium text-[#0b3655] focus:border-[#0504aa] focus:bg-white focus:outline-none"
                    >
                      <option value="starter">Under $1,500 / month</option>
                      <option value="growth">$1,500 – $5,000 / month</option>
                      <option value="legacy">$5,000 – $15,000+ / month (Agency Retainer)</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={scanning}
                  className="w-full rounded-xl bg-[#ec7834] px-6 py-4 text-base font-bold text-white shadow-lg transition-colors hover:bg-[#d4621f] disabled:opacity-60"
                >
                  {scanning
                    ? 'Crawling Live HTML, llms.txt, robots.txt & Schema...'
                    : 'Run Free Live AI & AEO Audit ↗'}
                </button>
              </form>

              {errorMsg && (
                <p className="mt-4 rounded-xl border border-red-300 bg-red-50 p-3 text-xs font-semibold text-red-700">
                  {errorMsg}
                </p>
              )}

              {result && !scanning && (
                <div className="mt-8 space-y-5 border-t border-[#0504aa]/15 pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#0b3655] px-4 py-3 text-white">
                    <div>
                      <span className="font-mono text-[0.68rem] uppercase tracking-widest text-[#dd9933]">
                        {result.mode === 'live'
                          ? 'LIVE SERVER TELEMETRY REPORT:'
                          : 'REGIONAL BENCHMARK REPORT:'}
                      </span>
                      <p className="text-base font-bold text-white">{result.domain}</p>
                    </div>
                    <div className="text-right">
                      <span className="font-mono text-[0.68rem] uppercase tracking-widest text-[#3993d5]">
                        ESTIMATED RETAINER SAVINGS
                      </span>
                      <p className="text-lg font-bold text-[#ec7834]">
                        {result.estimatedAnnualSavings}
                      </p>
                    </div>
                  </div>

                  {result.telemetry && result.mode === 'live' && (
                    <div className="flex flex-wrap gap-2 text-[0.7rem] font-mono">
                      <span className="rounded-md bg-[#f6f7f9] px-2.5 py-1 font-semibold text-[#0b3655]">
                        HTTP {result.telemetry.httpStatus} ({result.telemetry.responseTimeMs}ms)
                      </span>
                      <span className="rounded-md bg-[#f6f7f9] px-2.5 py-1 font-semibold text-[#0b3655]">
                        llms.txt: {result.telemetry.hasLlmsTxt ? 'FOUND ✓' : 'MISSING ✕'}
                      </span>
                      <span className="rounded-md bg-[#f6f7f9] px-2.5 py-1 font-semibold text-[#0b3655]">
                        sitemap.xml: {result.telemetry.hasSitemap ? 'FOUND ✓' : 'MISSING ✕'}
                      </span>
                      <span className="rounded-md bg-[#f6f7f9] px-2.5 py-1 font-semibold text-[#0b3655]">
                        Text/HTML: {result.telemetry.textHtmlRatio}% ({result.telemetry.wordCount}w)
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-3 gap-3">
                    <div className="rounded-xl border border-[#ec7834]/30 bg-[#ec7834]/10 p-3.5 text-center">
                      <p className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-[#0b3655]">
                        AEO / ChatGPT
                      </p>
                      <p className="mt-1 text-2xl font-bold text-[#ec7834]">
                        {result.aeoScore}/100
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#8c742b]/30 bg-[#8c742b]/10 p-3.5 text-center">
                      <p className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-[#0b3655]">
                        SEO &amp; Schema
                      </p>
                      <p className="mt-1 text-2xl font-bold text-[#8c742b]">
                        {result.schemaScore}/100
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#0504aa]/30 bg-[#0504aa]/10 p-3.5 text-center">
                      <p className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-[#0b3655]">
                        24/7 Call Capture
                      </p>
                      <p className="mt-1 text-2xl font-bold text-[#0504aa]">
                        {result.voiceScore}/100
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {result.findings.map((f) => (
                      <div
                        key={f.title}
                        className="rounded-xl border border-[#0504aa]/15 bg-[#f6f7f9] p-4"
                      >
                        <h4 className="text-sm font-bold text-[#0b3655]">
                          <span
                            className={
                              f.status === 'pass'
                                ? 'mr-1.5 text-emerald-700'
                                : f.status === 'warning'
                                  ? 'mr-1.5 text-[#8c742b]'
                                  : 'mr-1.5 text-[#ec7834]'
                            }
                          >
                            {f.status === 'pass' ? '✓' : '▲'}
                          </span>
                          {f.title}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-[#0b3655]/80">
                          {f.detail}
                        </p>
                        <p className="mt-2 text-xs font-semibold text-[#0504aa]">
                          → Lion Heart Fix: {f.fix}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Direct Email Report Capture */}
                  {leadSent ? (
                    <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-center text-xs font-semibold text-emerald-900">
                      ✓ Sent! Our Atlantic Highlands / Delray Beach team received your live audit for{' '}
                      <strong>{result.domain}</strong> and will follow up with your custom fix plan.
                    </div>
                  ) : (
                    <form
                      onSubmit={handleEmailReport}
                      className="rounded-xl border border-[#0504aa]/20 bg-[#0504aa]/5 p-4"
                    >
                      <p className="text-xs font-bold uppercase tracking-wider text-[#0504aa]">
                        Get Your Written Fix Blueprint &amp; 15-Minute Walkthrough
                      </p>
                      <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
                        <input
                          type="email"
                          required
                          value={leadEmail}
                          onChange={(e) => setLeadEmail(e.target.value)}
                          placeholder="Your email"
                          className="rounded-lg border border-[#0504aa]/25 bg-white px-3 py-2 text-xs text-[#0b3655]"
                        />
                        <input
                          type="tel"
                          value={leadPhone}
                          onChange={(e) => setLeadPhone(e.target.value)}
                          placeholder="Phone (optional)"
                          className="rounded-lg border border-[#0504aa]/25 bg-white px-3 py-2 text-xs text-[#0b3655]"
                        />
                        <button
                          type="submit"
                          disabled={leadSaving}
                          className="rounded-lg bg-[#0504aa] px-4 py-2 text-xs font-bold text-white hover:bg-[#0b3655] disabled:opacity-60"
                        >
                          {leadSaving ? 'Sending...' : 'Send My Fix Plan ↗'}
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <Link
                      href="/services/aeo-geo-ai-search"
                      className="flex-1 rounded-xl border border-[#0504aa] px-5 py-3 text-center text-xs font-bold text-[#0504aa] hover:bg-[#0504aa] hover:text-white"
                    >
                      Explore AEO &amp; GEO Engine
                    </Link>
                    <a
                      href="tel:7327574841"
                      className="rounded-xl bg-[#ec7834] px-5 py-3 text-center text-xs font-bold text-white hover:bg-[#d4621f]"
                    >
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
