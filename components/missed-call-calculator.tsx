'use client'

import { useState } from 'react'
import Link from 'next/link'

const NICHE_PRESETS = [
  { label: 'Roofing', missed: 8, job: 14500, close: 25 },
  { label: 'HVAC', missed: 12, job: 2500, close: 35 },
  { label: 'Plumbing', missed: 10, job: 1250, close: 40 },
  { label: 'Dental / Implants', missed: 14, job: 3250, close: 35 },
  { label: 'Med-Spa', missed: 12, job: 1500, close: 40 },
  { label: 'Law Firm', missed: 6, job: 8500, close: 25 },
  { label: 'Senior Care', missed: 5, job: 12000, close: 30 },
]

export function MissedCallCalculator() {
  const [missedPerWeek, setMissedPerWeek] = useState(8)
  const [avgJobValue, setAvgJobValue] = useState(1750)
  const [closeRate, setCloseRate] = useState(30)
  const [activePreset, setActivePreset] = useState<string | null>(null)

  const monthlyMissed = Math.round(missedPerWeek * 4.33)
  const monthlyLostDeals = monthlyMissed * (closeRate / 100)
  const monthlyLostRevenue = Math.round(monthlyLostDeals * avgJobValue)
  const annualLostRevenue = monthlyLostRevenue * 12
  const conservativeRecovery = Math.round(monthlyLostRevenue * 0.65)
  const roiMultiple = Math.max(1, Math.round(conservativeRecovery / 499))

  function applyPreset(p: (typeof NICHE_PRESETS)[number]) {
    setActivePreset(p.label)
    setMissedPerWeek(p.missed)
    setAvgJobValue(p.job)
    setCloseRate(p.close)
  }

  return (
    <div className="rounded-3xl border-2 border-[#0504aa]/20 bg-white p-6 shadow-xl sm:p-8">
      <p className="lh-eyebrow">INTERACTIVE ROI TOOL // MONMOUTH COUNTY &amp; SOUTH FLORIDA BENCHMARK</p>
      <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#071a2f] sm:text-3xl">
        Missed-Call Revenue Leak Calculator
      </h2>
      <p className="mt-2 text-sm text-[#3f5368]">
        Pick your service industry preset or adjust the three sliders to see how much revenue walks to voicemail every month and how fast a $499/mo AI Voice &amp; 60-Second SMS Rescue pays for itself.
      </p>

      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Service industry quick presets">
        {NICHE_PRESETS.map((p) => {
          const isSelected = activePreset === p.label
          return (
            <button
              key={p.label}
              type="button"
              onClick={() => applyPreset(p)}
              className={
                isSelected
                  ? 'min-h-[44px] rounded-full bg-[#071a2f] px-4 py-2 text-xs font-bold text-white'
                  : 'min-h-[44px] rounded-full border border-[#071a2f]/20 bg-[#f5f7fb] px-4 py-2 text-xs font-semibold text-[#071a2f] hover:border-[#0504aa]'
              }
            >
              {p.label}
            </button>
          )
        })}
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        <div>
          <label htmlFor="calc-missed" className="block text-xs font-bold uppercase tracking-wider text-[#071a2f]">
            Missed Calls / Week: <span className="text-[#ec7834]">{missedPerWeek}</span>
          </label>
          <div className="flex min-h-[44px] items-center">
            <input
              id="calc-missed"
              type="range"
              min={2}
              max={40}
              step={1}
              value={missedPerWeek}
              onChange={(e) => {
                setActivePreset(null)
                setMissedPerWeek(Number(e.target.value))
              }}
              className="h-2.5 w-full cursor-pointer accent-[#ec7834]"
            />
          </div>
          <p className="text-[0.75rem] text-[#3f5368]">
            {`(~${monthlyMissed} missed calls/month)`}
          </p>
        </div>

        <div>
          <label htmlFor="calc-job" className="block text-xs font-bold uppercase tracking-wider text-[#071a2f]">
            Avg. Client / Job Value: <span className="text-[#0504aa]">${avgJobValue.toLocaleString()}</span>
          </label>
          <div className="flex min-h-[44px] items-center">
            <input
              id="calc-job"
              type="range"
              min={250}
              max={45000}
              step={250}
              value={avgJobValue}
              onChange={(e) => {
                setActivePreset(null)
                setAvgJobValue(Number(e.target.value))
              }}
              className="h-2.5 w-full cursor-pointer accent-[#0504aa]"
            />
          </div>
          <p className="text-[0.75rem] text-[#3f5368]">
            Home trades, dental, med-spa, legal &amp; senior care
          </p>
        </div>

        <div>
          <label htmlFor="calc-close" className="block text-xs font-bold uppercase tracking-wider text-[#071a2f]">
            Close Rate When Answered: <span className="text-[#8c742b]">{closeRate}%</span>
          </label>
          <div className="flex min-h-[44px] items-center">
            <input
              id="calc-close"
              type="range"
              min={10}
              max={70}
              step={5}
              value={closeRate}
              onChange={(e) => {
                setActivePreset(null)
                setCloseRate(Number(e.target.value))
              }}
              className="h-2.5 w-full cursor-pointer accent-[#8c742b]"
            />
          </div>
          <p className="text-[0.75rem] text-[#3f5368]">
            Typical local inbound call close rate: 25–40%
          </p>
        </div>
      </div>

      <div className="mt-7 grid gap-5 rounded-2xl bg-[#071a2f] p-6 text-white sm:grid-cols-3">
        <div>
          <p className="font-mono text-[0.7rem] uppercase tracking-widest text-white/80">
            Estimated Monthly Leak
          </p>
          <p className="mt-1 text-3xl font-extrabold text-[#ff9254]">
            ${monthlyLostRevenue.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-white/80">
            ${annualLostRevenue.toLocaleString()} / year lost to voicemail
          </p>
        </div>

        <div>
          <p className="font-mono text-[0.7rem] uppercase tracking-widest text-white/80">
            Conservative 65% AI Recovery
          </p>
          <p className="mt-1 text-3xl font-extrabold text-[#f3c15b]">
            +${conservativeRecovery.toLocaleString()}/mo
          </p>
          <p className="mt-1 text-xs text-white/80">
            Via 24/7 AI Voice + &lt;60s SMS Rescue
          </p>
        </div>

        <div className="flex flex-col justify-between gap-4">
          <div>
            <p className="font-mono text-[0.7rem] uppercase tracking-widest text-white/80">
              Projected ROI vs. $499/mo Plan
            </p>
            <p className="mt-1 text-3xl font-extrabold text-white">{roiMultiple}x Return</p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#ec7834] px-5 py-3 text-center text-sm font-bold text-white shadow hover:bg-[#d4621f]"
          >
            {'Plug This Leak in 5 Days\u00A0↗'}
          </Link>
        </div>
      </div>
    </div>
  )
}
