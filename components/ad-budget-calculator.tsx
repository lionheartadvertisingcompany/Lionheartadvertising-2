'use client'

import { useState } from 'react'
import Link from 'next/link'

type AdChannel = 'google-search' | 'google-lsa' | 'bing-ads' | 'meta-social'

interface ChannelBenchmark {
  label: string
  shortLabel: string
  avgCpc: number
  convRatePct: number
  closeRatePct: number
  note: string
}

const CHANNEL_BENCHMARKS: Record<AdChannel, ChannelBenchmark> = {
  'google-search': {
    label: 'Google Search Ads (High-Intent)',
    shortLabel: 'Google Search',
    avgCpc: 11.5,
    convRatePct: 11,
    closeRatePct: 28,
    note: 'Monmouth County NJ & South FL commercial service benchmarks with negative keyword sculpting & Next.js landing pages.',
  },
  'google-lsa': {
    label: 'Google Local Services Ads (Pay-Per-Lead)',
    shortLabel: 'Google LSA',
    avgCpc: 18, // effective blended cost per engagement/click proxy
    convRatePct: 26,
    closeRatePct: 35,
    note: 'Google Guaranteed top-of-page pay-per-lead placement: paired with 24/7 AI call answering to protect LSA responsiveness score.',
  },
  'bing-ads': {
    label: 'Microsoft (Bing) Ads & Copilot Search',
    shortLabel: 'Microsoft / Bing',
    avgCpc: 6.75,
    convRatePct: 12,
    closeRatePct: 30,
    note: 'Typically 30–45% lower CPC than Google with affluent desktop homeowners & B2B buyers: directly feeding ChatGPT Search index signals.',
  },
  'meta-social': {
    label: 'Meta (Facebook & Instagram) Lead Ads',
    shortLabel: 'Meta Paid Social',
    avgCpc: 3.1,
    convRatePct: 7.5,
    closeRatePct: 18,
    note: 'High-volume local awareness, retargeting & short-form Reels offers across Monmouth County and Palm Beach County zip codes.',
  },
}

export function AdBudgetCalculator() {
  const [channel, setChannel] = useState<AdChannel>('google-search')
  const [monthlySpend, setMonthlySpend] = useState(3000)
  const [avgTicket, setAvgTicket] = useState(2800)

  const bench = CHANNEL_BENCHMARKS[channel]
  const estClicks = Math.max(1, Math.round(monthlySpend / bench.avgCpc))
  const estLeads = Math.max(1, Math.round(estClicks * (bench.convRatePct / 100)))
  const estCpl = Math.round(monthlySpend / estLeads)
  const estJobs = Math.max(1, Math.round(estLeads * (bench.closeRatePct / 100)))
  const estCac = Math.round(monthlySpend / estJobs)
  const estRevenue = estJobs * avgTicket
  const roas = (estRevenue / Math.max(1, monthlySpend)).toFixed(1)

  // Compare Google Search vs Bing Ads CPC savings at the same budget
  const bingBench = CHANNEL_BENCHMARKS['bing-ads']
  const bingLeads = Math.max(
    1,
    Math.round((monthlySpend / bingBench.avgCpc) * (bingBench.convRatePct / 100)),
  )

  return (
    <div className="rounded-3xl border border-[#0504aa]/20 bg-white p-6 shadow-md sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#071a2f]/10 pb-4">
        <div>
          <p className="font-mono text-[0.7rem] font-bold uppercase tracking-widest text-[#7a631f]">
            MULTI-CHANNEL PAID MEDIA MODELER // NJ &amp; FL BENCHMARKS
          </p>
          <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-[#071a2f]">
            Google Ads, LSA, Bing Ads &amp; Meta Budget Calculator
          </h3>
        </div>
        <span className="rounded-full bg-[#0504aa]/10 px-3 py-1 font-mono text-xs font-bold text-[#0504aa]">
          LIVE ROI PROJECTION
        </span>
      </div>

      {/* Channel Tabs */}
      <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4" role="tablist" aria-label="Advertising channel">
        {(Object.keys(CHANNEL_BENCHMARKS) as AdChannel[]).map((key) => {
          const active = channel === key
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setChannel(key)}
              className={
                'min-h-[44px] rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa] ' +
                (active
                  ? 'border-[#0504aa] bg-[#0504aa] text-white shadow-sm'
                  : 'border-[#071a2f]/15 bg-[#f6f7f9] text-[#071a2f] hover:border-[#0504aa]/50')
              }
            >
              {CHANNEL_BENCHMARKS[key].shortLabel}
            </button>
          )
        })}
      </div>

      <p className="mt-3 text-xs leading-relaxed text-[#3f5368]">
        <strong className="text-[#071a2f]">{bench.label}:</strong> {bench.note}
      </p>

      {/* Sliders */}
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div>
          <div className="flex items-center justify-between text-xs font-bold text-[#071a2f]">
            <label htmlFor="ad-spend-slider">Monthly Ad Spend</label>
            <span className="font-mono text-sm text-[#0504aa]">
              ${monthlySpend.toLocaleString()}/mo
            </span>
          </div>
          <input
            id="ad-spend-slider"
            type="range"
            min={1000}
            max={20000}
            step={500}
            value={monthlySpend}
            onChange={(e) => setMonthlySpend(Number(e.target.value))}
            className="lh-range accent-[#c24e10]"
          />
          <div className="mt-1 flex justify-between font-mono text-[0.65rem] text-[#3f5368]">
            <span>$1,000</span>
            <span>$10,000</span>
            <span>$20,000</span>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-xs font-bold text-[#071a2f]">
            <label htmlFor="avg-ticket-slider">Average Customer / Job Value</label>
            <span className="font-mono text-sm text-[#0504aa]">
              ${avgTicket.toLocaleString()}
            </span>
          </div>
          <input
            id="avg-ticket-slider"
            type="range"
            min={300}
            max={25000}
            step={100}
            value={avgTicket}
            onChange={(e) => setAvgTicket(Number(e.target.value))}
            className="lh-range accent-[#0504aa]"
          />
          <div className="mt-1 flex justify-between font-mono text-[0.65rem] text-[#3f5368]">
            <span>$300</span>
            <span>$12,500</span>
            <span>$25,000</span>
          </div>
        </div>
      </div>

      {/* Results Grid */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-[#071a2f]/10 bg-[#f6f7f9] p-4 text-center">
          <p className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-[#3f5368]">
            Est. Monthly Leads
          </p>
          <p className="mt-1 text-2xl font-extrabold text-[#0504aa]">{estLeads}</p>
          <p className="mt-0.5 font-mono text-[0.65rem] text-[#8c742b]">~${estCpl} CPL</p>
        </div>
        <div className="rounded-2xl border border-[#071a2f]/10 bg-[#f6f7f9] p-4 text-center">
          <p className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-[#3f5368]">
            Est. Booked Jobs
          </p>
          <p className="mt-1 text-2xl font-extrabold text-[#071a2f]">{estJobs}</p>
          <p className="mt-0.5 font-mono text-[0.65rem] text-[#8c742b]">~${estCac} CAC</p>
        </div>
        <div className="rounded-2xl border border-[#ec7834]/30 bg-[#ec7834]/10 p-4 text-center">
          <p className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-[#071a2f]">
            Projected Revenue
          </p>
          <p className="mt-1 text-2xl font-extrabold text-[#d4621f]">
            ${estRevenue.toLocaleString()}
          </p>
          <p className="mt-0.5 font-mono text-[0.65rem] text-[#071a2f]">/month est.</p>
        </div>
        <div className="rounded-2xl border border-[#0504aa]/25 bg-[#071a2f] p-4 text-center text-white">
          <p className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-[#dd9933]">
            Est. Ad ROAS
          </p>
          <p className="mt-1 text-2xl font-extrabold text-white">{roas}x</p>
          <p className="mt-0.5 font-mono text-[0.65rem] text-white/75">{estClicks} est. clicks</p>
        </div>
      </div>

      <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#f5f7fb] p-4 sm:flex-row sm:items-center">
        <p className="text-xs leading-relaxed text-[#3f5368]">
          <strong className="text-[#071a2f]">Dual-Engine Edge:</strong> Splitting part of this{' '}
          <strong>${monthlySpend.toLocaleString()}</strong> budget into Microsoft (Bing) Ads typically yields up to{' '}
          <strong className="text-[#0504aa]">{bingLeads} leads/mo</strong> at lower desktop CPCs: plus pairing fast Next.js landing pages with under-60s missed-call follow-up prevents 30%+ ad waste.
        </p>
        <Link
          href="/contact"
          className="shrink-0 rounded-full bg-[#ec7834] px-5 py-2.5 text-xs font-bold text-white shadow hover:bg-[#d4621f]"
        >
          Get Custom Media Plan ↗
        </Link>
      </div>
    </div>
  )
}
