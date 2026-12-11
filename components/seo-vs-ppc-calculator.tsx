'use client'

import { useState } from 'react'
import Link from 'next/link'

interface NichePreset {
  label: string
  cpc: number
  budget: number
  convRate: number
}

const PRESETS: NichePreset[] = [
  { label: 'Roofing', cpc: 85, budget: 4500, convRate: 7 },
  { label: 'Water Restoration', cpc: 135, budget: 6000, convRate: 8 },
  { label: 'HVAC', cpc: 65, budget: 4000, convRate: 8 },
  { label: 'Dental Implants', cpc: 48, budget: 3500, convRate: 7 },
  { label: 'Personal Injury Law', cpc: 145, budget: 7500, convRate: 6 },
  { label: 'Med-Spa', cpc: 32, budget: 3000, convRate: 9 },
]

const SEO_MONTHLY_COST = 995
// Conservative organic + AI search ramp multiplier relative to paid-click baseline over 12 months
const ORGANIC_RAMP = [0.1, 0.22, 0.38, 0.58, 0.78, 0.96, 1.15, 1.32, 1.48, 1.62, 1.74, 1.85]

function fmtUsd(val: number) {
  return '$' + Math.round(val).toLocaleString('en-US')
}

export function SeoVsPpcCalculator() {
  const [activePreset, setActivePreset] = useState('Roofing')
  const [monthlyBudget, setMonthlyBudget] = useState(4500)
  const [cpc, setCpc] = useState(85)
  const [convRate, setConvRate] = useState(7)

  const applyPreset = (p: NichePreset) => {
    setActivePreset(p.label)
    setCpc(p.cpc)
    setMonthlyBudget(p.budget)
    setConvRate(p.convRate)
  }

  const paidClicksPerMonth = monthlyBudget / Math.max(1, cpc)
  const paidLeadsPerMonth = Math.max(1, paidClicksPerMonth * (convRate / 100))
  const paidCpl = monthlyBudget / paidLeadsPerMonth

  // Month-by-month simulation
  const months = ORGANIC_RAMP.map((mult, idx) => {
    const m = idx + 1
    const cumPaidSpend = monthlyBudget * m
    const cumPaidLeads = paidLeadsPerMonth * m
    const monthSeoLeads = paidLeadsPerMonth * mult
    return { m, cumPaidSpend, cumPaidLeads, monthSeoLeads }
  })

  let cumSeoLeadsRunning = 0
  let breakEvenMonth: number | null = null
  const series = months.map((row) => {
    cumSeoLeadsRunning += row.monthSeoLeads
    const cumSeoSpend = SEO_MONTHLY_COST * row.m
    const cumSeoCpl = cumSeoSpend / Math.max(0.5, cumSeoLeadsRunning)
    if (breakEvenMonth === null && cumSeoCpl <= paidCpl) {
      breakEvenMonth = row.m
    }
    return {
      month: row.m,
      cumPaidSpend: row.cumPaidSpend,
      cumPaidLeads: Math.round(row.cumPaidLeads),
      paidCpl: Math.round(paidCpl),
      cumSeoSpend,
      cumSeoLeads: Math.round(cumSeoLeadsRunning),
      seoCpl: Math.round(cumSeoCpl),
    }
  })

  const yr = series[11]
  const annualSavings = Math.max(0, yr.cumPaidSpend - yr.cumSeoSpend)
  const milestones = [series[0], series[2], series[5], series[11]]

  return (
    <div className="rounded-xl border border-[#071a2f]/18 bg-white p-6 shadow-sm sm:p-8">
      <div className="border-b border-[#071a2f]/12 pb-5">
        <p className="lh-eyebrow">INTERACTIVE 12-MONTH MODEL · NJ &amp; FL LOCAL MARKETS</p>
        <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#071a2f]">
          Google Ads CPC vs. $995/mo Autonomous SEO + AEO Break-Even
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#33485c]">
          Select an industry preset or drag the sliders to match your real ad spend and click cost.
        </p>

        {/* 1-Click Niche Presets (>= 44px touch targets) */}
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Industry CPC presets">
          {PRESETS.map((p) => {
            const active = activePreset === p.label
            return (
              <button
                key={p.label}
                type="button"
                onClick={() => applyPreset(p)}
                aria-pressed={active}
                className={
                  active
                    ? 'inline-flex min-h-11 items-center rounded-md border border-[#071a2f] bg-[#071a2f] px-3.5 py-2 text-xs font-bold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]'
                    : 'inline-flex min-h-11 items-center rounded-md border border-[#071a2f]/25 bg-[#faf8f4] px-3.5 py-2 text-xs font-bold text-[#071a2f] transition-colors hover:border-[#0504aa] hover:text-[#0504aa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]'
                }
              >
                {p.label} (${p.cpc} CPC)
              </button>
            )
          })}
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <label htmlFor="calc-budget" className="text-sm font-bold text-[#071a2f]">
              Monthly Google Ads Spend
            </label>
            <span className="font-mono text-sm font-extrabold text-[#0504aa]">
              {fmtUsd(monthlyBudget)}/mo
            </span>
          </div>
          <input
            id="calc-budget"
            type="range"
            min={1500}
            max={15000}
            step={250}
            value={monthlyBudget}
            onChange={(e) => {
              setActivePreset('Custom')
              setMonthlyBudget(Number(e.target.value))
            }}
            className="lh-range mt-1"
          />
          <div className="flex justify-between font-mono text-xs text-[#4a6075]">
            <span>$1,500</span>
            <span>$15,000</span>
          </div>
        </div>

        <div>
          <div className="flex items-baseline justify-between gap-2">
            <label htmlFor="calc-cpc" className="text-sm font-bold text-[#071a2f]">
              Average Cost Per Click
            </label>
            <span className="font-mono text-sm font-extrabold text-[#0504aa]">${cpc}</span>
          </div>
          <input
            id="calc-cpc"
            type="range"
            min={15}
            max={200}
            step={5}
            value={cpc}
            onChange={(e) => {
              setActivePreset('Custom')
              setCpc(Number(e.target.value))
            }}
            className="lh-range mt-1"
          />
          <div className="flex justify-between font-mono text-xs text-[#4a6075]">
            <span>$15</span>
            <span>$200</span>
          </div>
        </div>

        <div>
          <div className="flex items-baseline justify-between gap-2">
            <label htmlFor="calc-conv" className="text-sm font-bold text-[#071a2f]">
              Landing Page Lead Rate
            </label>
            <span className="font-mono text-sm font-extrabold text-[#0504aa]">{convRate}%</span>
          </div>
          <input
            id="calc-conv"
            type="range"
            min={3}
            max={15}
            step={1}
            value={convRate}
            onChange={(e) => {
              setActivePreset('Custom')
              setConvRate(Number(e.target.value))
            }}
            className="lh-range mt-1"
          />
          <div className="flex justify-between font-mono text-xs text-[#4a6075]">
            <span>3%</span>
            <span>15%</span>
          </div>
        </div>
      </div>

      {/* Live Output Strip */}
      <div className="mt-8 grid gap-4 rounded-xl bg-[#071a2f] p-5 text-white sm:grid-cols-2 lg:grid-cols-4 sm:p-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-white/75">
            Estimated CPL Break-Even
          </p>
          <p className="mt-1 font-mono text-2xl font-extrabold text-[#e8b84b]">
            {breakEvenMonth ? `Month ${breakEvenMonth}` : 'Month 12+'}
          </p>
          <p className="mt-1 text-xs text-white/80">When compounding SEO beats paid CPL</p>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-white/75">
            Paid-Only Cost Per Lead
          </p>
          <p className="mt-1 font-mono text-2xl font-extrabold text-white">
            {fmtUsd(yr.paidCpl)}
          </p>
          <p className="mt-1 text-xs text-white/80">
            ~{Math.round(paidLeadsPerMonth)} leads/mo (stops if you pause ads)
          </p>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-white/75">
            Year-1 Blended SEO/AEO CPL
          </p>
          <p className="mt-1 font-mono text-2xl font-extrabold text-[#e8b84b]">
            {fmtUsd(yr.seoCpl)}
          </p>
          <p className="mt-1 text-xs text-white/80">
            ~{yr.cumSeoLeads} cumulative compounding leads at $995/mo
          </p>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-white/75">
            12-Mo Spend Difference
          </p>
          <p className="mt-1 font-mono text-2xl font-extrabold text-white">
            {fmtUsd(annualSavings)}
          </p>
          <p className="mt-1 text-xs text-white/80">
            {fmtUsd(yr.cumPaidSpend)} PPC vs. {fmtUsd(yr.cumSeoSpend)} Engine
          </p>
        </div>
      </div>

      {/* 12-Month Milestone Breakdown Table */}
      <div className="mt-6 overflow-x-auto rounded-lg border border-[#071a2f]/15">
        <table className="w-full min-w-[420px] border-collapse text-left text-sm">
          <thead>
            <tr className="bg-[#faf8f4] border-b border-[#071a2f]/15 text-xs uppercase tracking-wider font-mono text-[#071a2f]">
              <th className="px-4 py-3">Milestone</th>
              <th className="px-4 py-3">PPC Cumulative Spend</th>
              <th className="px-4 py-3">PPC CPL</th>
              <th className="px-4 py-3">SEO/AEO Spend</th>
              <th className="px-4 py-3">Blended SEO CPL</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#071a2f]/10">
            {milestones.map((row) => (
              <tr key={row.month}>
                <td className="px-4 py-3 font-bold text-[#071a2f]">Month {row.month}</td>
                <td className="px-4 py-3 text-[#33485c]">{fmtUsd(row.cumPaidSpend)}</td>
                <td className="px-4 py-3 font-mono text-[#33485c]">{fmtUsd(row.paidCpl)}</td>
                <td className="px-4 py-3 font-semibold text-[#071a2f]">
                  {fmtUsd(row.cumSeoSpend)}
                </td>
                <td className="px-4 py-3 font-mono font-bold text-[#0504aa]">
                  {fmtUsd(row.seoCpl)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl text-xs leading-relaxed text-[#4a6075]">
          Illustrative model using your entered CPC and conversion rate assumptions alongside our $995/mo Autonomous SEO + AEO + GEO Engine. Actual ramp speed depends on market competition, existing domain authority, and Google review velocity.
        </p>
        <Link
          href="/contact?plan=growth-engine"
          className="lh-btn-primary w-full shrink-0 sm:w-auto"
        >
          Get My Break-Even Plan →
        </Link>
      </div>
    </div>
  )
}
