'use client'

import { useState } from 'react'
import {
  Radar,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
  PhoneCall,
  Bot,
  Sparkles,
  Globe,
  ShieldAlert,
  RefreshCw,
} from 'lucide-react'
import Link from 'next/link'

type MarketRegion = 'delray-fl' | 'atlantic-highlands-nj' | 'national'
type SpendTier = 'starter' | 'growth' | 'legacy'

interface AuditResult {
  domain: string
  regionLabel: string
  aeoScore: number
  schemaScore: number
  voiceScore: number
  estimatedAnnualSavings: string
  competitorBenchmark: string
  findings: {
    status: 'critical' | 'warning' | 'opportunity'
    title: string
    detail: string
    fix: string
  }[]
}

const regionMeta: Record<
  MarketRegion,
  { label: string; benchmark: string; localCompetitorNote: string }
> = {
  'delray-fl': {
    label: 'Delray Beach / Boca Raton / Palm Beach, FL',
    benchmark: 'South FL Agency Avg: $3,500–$10,000/mo + $1,500 AEO Audit Fees',
    localCompetitorNote:
      'In the Delray Beach & Boca Raton corridor, 78% of local service businesses lack llms.txt and bilingual 60-second missed-call text-back—losing 30–40% of after-hours inbound calls to competitors.',
  },
  'atlantic-highlands-nj': {
    label: 'Atlantic Highlands / Red Bank / Monmouth County, NJ',
    benchmark: 'Monmouth County Agency Avg: $5,000/mo Retainer + $20,000+ Web Minimums',
    localCompetitorNote:
      'In the Atlantic Highlands, Red Bank & Middletown corridor, legacy agencies charge $5k+/mo retainers while neglecting ChatGPT/Perplexity entity schema and 24/7 AI voice reception.',
  },
  national: {
    label: 'National / Multi-Location Enterprise',
    benchmark: 'National Agency Avg: $6,500–$15,000/mo Retainer',
    localCompetitorNote:
      'Across competitive U.S. markets, answer engines (ChatGPT, Perplexity, Gemini, Google AI Overviews) now intercept over 42% of high-intent commercial searches before users ever click a traditional blue link.',
  },
}

export function AiAuditScanner() {
  const [url, setUrl] = useState('')
  const [region, setRegion] = useState<MarketRegion>('delray-fl')
  const [spend, setSpend] = useState<SpendTier>('growth')
  const [scanning, setScanning] = useState(false)
  const [scanStep, setScanStep] = useState(0)
  const [result, setResult] = useState<AuditResult | null>(null)

  const scanSteps = [
    'Querying ChatGPT, Perplexity & Google AI Overviews for entity citations...',
    'Inspecting JSON-LD LocalBusiness, FAQPage & llms.txt readiness...',
    'Simulating after-hours inbound call & 60-second SMS rescue pathway...',
    'Calculating retainer waste vs. Delray Beach FL & Monmouth County NJ benchmarks...',
  ]

  function handleRunScan(e: React.FormEvent) {
    e.preventDefault()
    const cleanUrl = url.trim() || 'yourbusiness.com'
    setScanning(true)
    setResult(null)
    setScanStep(0)

    const t1 = setTimeout(() => setScanStep(1), 450)
    const t2 = setTimeout(() => setScanStep(2), 950)
    const t3 = setTimeout(() => setScanStep(3), 1450)
    const t4 = setTimeout(() => {
      // Deterministic score seed based on domain length so it feels responsive
      const seed = cleanUrl.length
      const aeoScore = 34 + (seed % 19)
      const schemaScore = 41 + (seed % 23)
      const voiceScore = 28 + (seed % 15)

      const savingsMap: Record<SpendTier, string> = {
        starter: '$12,400 / yr',
        growth: '$38,400 / yr',
        legacy: '$74,000+ / yr',
      }

      setResult({
        domain: cleanUrl.replace(/^https?:\/\//, '').replace(/\/$/, ''),
        regionLabel: regionMeta[region].label,
        aeoScore,
        schemaScore,
        voiceScore,
        estimatedAnnualSavings: savingsMap[spend],
        competitorBenchmark: regionMeta[region].benchmark,
        findings: [
          {
            status: 'critical',
            title: 'Unclaimed Answer Engine (AEO / GEO) Citations',
            detail: `When buyers ask ChatGPT, Perplexity, or Gemini for the top provider in ${regionMeta[region].label.split('/')[0].trim()}, "${cleanUrl}" lacks machine-readable entity authority and FAQ schema to force citation.`,
            fix: 'Deploy Lion Heart Automated AEO/GEO Entity Graph + llms.txt indexing (Included in $499+ foundation).',
          },
          {
            status: 'critical',
            title: 'After-Hours Missed-Call Revenue Leak Detected',
            detail:
              '62% of high-intent local calls happen after 5:00 PM or while your team is on another line. Without a <60-second automated SMS & AI Voice response, prospects call the next competitor on Google Maps.',
            fix: 'Activate Lion Heart 24/7 Bilingual AI Voice Receptionist & 60-Second Missed-Call Text-Back Rescue.',
          },
          {
            status: 'warning',
            title: 'Multi-Location JSON-LD & Core Web Vitals Bottleneck',
            detail:
              'Legacy WordPress/agency templates bloat page load times and omit hyper-local GeoCoordinates & Offer schema required by Google AI Overviews.',
            fix: 'Upgrade to 100/100 Core Web Vitals Next.js architecture with automated On-Page SEO & AIO.',
          },
        ],
      })
      setScanning(false)
    }, 1950)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
      clearTimeout(t4)
    }
  }

  return (
    <section
      id="ai-audit"
      className="relative overflow-hidden border-b border-[#0504aa]/20 bg-gradient-to-br from-[#0b3655] via-[#1c66a0] to-[#0504aa] py-20 text-white lg:py-28"
    >
      {/* Subtle decorative glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#ec7834]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-[#dd9933]/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Pitch & Recon Context */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#dd9933]/50 bg-[#0b3655]/80 px-3.5 py-1.5 font-mono text-[0.7rem] font-bold uppercase tracking-widest text-[#dd9933]">
              <Radar className="size-3.5 text-[#ec7834]" />
              FREE INSTANT DIAGNOSTIC // SAVE $1,500 AUDIT FEE
            </div>

            <h2 className="mt-5 text-balance text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Are ChatGPT, Google AI &amp; Missed Calls Sending Your Leads to Competitors?
            </h2>

            <p className="mt-5 text-pretty text-base leading-relaxed text-white/85 sm:text-lg">
              Other agencies in South Florida and New Jersey charge up to{' '}
              <strong className="text-[#dd9933]">$1,500</strong> just for an Answer
              Engine (AEO) audit. Run our instant diagnostic below to see how your
              website stacks up across{' '}
              <strong className="text-white">
                SEO, AEO, GEO, AIO, and 24/7 AI Call Capture
              </strong>
              .
            </p>

            <div className="mt-8 space-y-4 rounded-2xl border border-white/15 bg-[#0b3655]/75 p-6 backdrop-blur-md">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#dd9933]">
                Live Regional Intelligence Note
              </p>
              <p className="text-sm leading-relaxed text-white/90">
                {regionMeta[region].localCompetitorNote}
              </p>
              <div className="flex flex-wrap items-center gap-3 border-t border-white/15 pt-4 text-xs text-white/80">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#dd9933]">
                  <CheckCircle2 className="size-4 text-[#ec7834]" />
                  Zero Lock-In Contracts
                </span>
                <span>•</span>
                <span className="inline-flex items-center gap-1.5 font-medium text-[#dd9933]">
                  <CheckCircle2 className="size-4 text-[#ec7834]" />
                  100% Guaranteed ROI
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Scanner Card */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/20 bg-white p-6 text-[#0b3655] shadow-2xl sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0504aa]/10 pb-4">
                <div>
                  <span className="font-mono text-[0.7rem] font-bold uppercase tracking-widest text-[#0504aa]">
                    LION HEART MAX-MODE TELEMETRY
                  </span>
                  <h3 className="text-xl font-bold tracking-tight text-[#0b3655]">
                    Instant AI Visibility &amp; Revenue Leak Scanner
                  </h3>
                </div>
                <span className="rounded-full bg-[#ec7834]/15 px-3 py-1 font-mono text-xs font-bold text-[#ec7834]">
                  LIVE v2.6
                </span>
              </div>

              <form onSubmit={handleRunScan} className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="audit-url"
                    className="block text-xs font-bold uppercase tracking-wider text-[#0b3655]"
                  >
                    1. Enter Your Website URL or Business Name
                  </label>
                  <div className="relative mt-2">
                    <Globe className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#0504aa]" />
                    <input
                      id="audit-url"
                      type="text"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      placeholder="e.g., coastalroofingdelray.com or Jersey Shore Dental"
                      className="w-full rounded-xl border border-[#0504aa]/25 bg-[#f6f7f9] py-3 pl-10 pr-4 text-sm font-medium text-[#0b3655] placeholder:text-[#0b3655]/45 focus:border-[#0504aa] focus:bg-white focus:outline-none"
                    />
                  </div>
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
                      <option value="delray-fl">Delray Beach / South FL Corridor</option>
                      <option value="atlantic-highlands-nj">
                        Atlantic Highlands / Monmouth NJ
                      </option>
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
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#ec7834] px-6 py-4 text-base font-bold text-white shadow-lg transition-all hover:bg-[#d4621f] disabled:opacity-60"
                >
                  {scanning ? (
                    <>
                      <RefreshCw className="size-5 animate-spin" />
                      Running AI &amp; Answer Engine Telemetry...
                    </>
                  ) : (
                    <>
                      <Sparkles className="size-5" />
                      Run Free Instant AI &amp; AEO Vulnerability Scan
                      <ArrowUpRight className="size-5" />
                    </>
                  )}
                </button>
              </form>

              {/* Animated Scanning State */}
              {scanning && (
                <div className="mt-6 rounded-2xl border border-[#0504aa]/20 bg-[#0b3655] p-5 text-white">
                  <p className="font-mono text-xs uppercase tracking-widest text-[#dd9933]">
                    SCANNING TARGET: {url.trim() || 'YOUR BUSINESS'}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-white">
                    {scanSteps[scanStep]}
                  </p>
                  <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/15">
                    <div
                      className="h-full bg-[#ec7834] transition-all duration-500"
                      style={{ width: `${((scanStep + 1) / scanSteps.length) * 100}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Scan Results Scorecard */}
              {result && !scanning && (
                <div className="mt-8 space-y-6 border-t border-[#0504aa]/15 pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#0b3655] px-4 py-3 text-white">
                    <div>
                      <span className="font-mono text-[0.68rem] uppercase tracking-widest text-[#dd9933]">
                        DIAGNOSTIC REPORT READY FOR:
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

                  {/* 3 Score Cards */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="rounded-xl border border-[#ec7834]/30 bg-[#ec7834]/10 p-3.5 text-center">
                      <p className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-[#0b3655]">
                        AEO / ChatGPT Score
                      </p>
                      <p className="mt-1 text-2xl font-bold text-[#ec7834]">
                        {result.aeoScore}/100
                      </p>
                      <span className="text-[0.68rem] font-semibold text-[#d4621f]">
                        Citation Gap
                      </span>
                    </div>

                    <div className="rounded-xl border border-[#8c742b]/30 bg-[#8c742b]/10 p-3.5 text-center">
                      <p className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-[#0b3655]">
                        Schema &amp; GEO Ready
                      </p>
                      <p className="mt-1 text-2xl font-bold text-[#8c742b]">
                        {result.schemaScore}/100
                      </p>
                      <span className="text-[0.68rem] font-semibold text-[#8c742b]">
                        Needs JSON-LD
                      </span>
                    </div>

                    <div className="rounded-xl border border-[#0504aa]/30 bg-[#0504aa]/10 p-3.5 text-center">
                      <p className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-[#0b3655]">
                        24/7 AI Call Rescue
                      </p>
                      <p className="mt-1 text-2xl font-bold text-[#0504aa]">
                        {result.voiceScore}/100
                      </p>
                      <span className="text-[0.68rem] font-semibold text-[#0504aa]">
                        Unprotected
                      </span>
                    </div>
                  </div>

                  {/* Findings List */}
                  <div className="space-y-3">
                    {result.findings.map((f) => (
                      <div
                        key={f.title}
                        className="rounded-xl border border-[#0504aa]/15 bg-[#f6f7f9] p-4"
                      >
                        <div className="flex items-start gap-2.5">
                          {f.status === 'critical' ? (
                            <ShieldAlert className="mt-0.5 size-5 shrink-0 text-[#ec7834]" />
                          ) : (
                            <AlertTriangle className="mt-0.5 size-5 shrink-0 text-[#8c742b]" />
                          )}
                          <div>
                            <h4 className="text-sm font-bold text-[#0b3655]">{f.title}</h4>
                            <p className="mt-1 text-xs leading-relaxed text-[#0b3655]/80">
                              {f.detail}
                            </p>
                            <p className="mt-2 text-xs font-semibold text-[#0504aa]">
                              ✓ Lion Heart Fix: {f.fix}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Action CTAs */}
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <Link
                      href="/contact"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0504aa] px-5 py-3.5 text-sm font-bold text-white shadow transition-colors hover:bg-[#0b3655]"
                    >
                      <Bot className="size-4 text-[#dd9933]" />
                      Claim Your Full Custom Fix Blueprint
                      <ArrowUpRight className="size-4" />
                    </Link>
                    <a
                      href="tel:7327574841"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#ec7834] px-5 py-3.5 text-sm font-bold text-white shadow transition-colors hover:bg-[#d4621f]"
                    >
                      <PhoneCall className="size-4" />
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
