'use client'

import { useState } from 'react'
import Link from 'next/link'

export function MissedCallCalculator() {
  const [missedPerWeek, setMissedPerWeek] = useState(8)
  const [avgJobValue, setAvgJobValue] = useState(1800)
  const [closeRate, setCloseRate] = useState(30)

  const monthlyMissed = Math.round(missedPerWeek * 4.33)
  const monthlyLostDeals = monthlyMissed * (closeRate / 100)
  const monthlyLostRevenue = Math.round(monthlyLostDeals * avgJobValue)
  const annualLostRevenue = monthlyLostRevenue * 12
  const conservativeRecovery = Math.round(monthlyLostRevenue * 0.65)
  const roiMultiple = Math.max(1, Math.round(conservativeRecovery / 499))

  return (
    <div className="rounded-3xl border-2 border-[#0504aa]/25 bg-white p-6 shadow-xl sm:p-8">
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#8c742b]">
        INTERACTIVE ROI TOOL // MONMOUTH COUNTY &amp; SOUTH FLORIDA BENCHMARK
      </p>
      <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0504aa] sm:text-3xl">
        Missed-Call Revenue Leak Calculator
      </h2>
      <p className="mt-2 text-sm text-[#0b3655]/80">
        Adjust the three sliders below to see how much revenue walks to voicemail every month—and how quickly a $499/month AI Voice &amp; 60-Second SMS Rescue pays for itself.
      </p>

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        <div>
          <label htmlFor="calc-missed" className="block text-xs font-bold uppercase tracking-wider text-[#0b3655]">
            Missed Calls / Week: <span className="text-[#ec7834]">{missedPerWeek}</span>
          </label>
          <input
            id="calc-missed"
            type="range"
            min={2}
            max={40}
            value={missedPerWeek}
            onChange={(e) => setMissedPerWeek(Number(e.target.value))}
            className="mt-2 w-full accent-[#ec7834]"
          />
          <p className="mt-1 text-[0.72rem] text-[#0b3655]/70">
            (~{monthlyMissed} missed calls/month)
          </p>
        </div>

        <div>
          <label htmlFor="calc-job" className="block text-xs font-bold uppercase tracking-wider text-[#0b3655]">
            Avg. Client / Job Value: <span className="text-[#0504aa]">${avgJobValue.toLocaleString()}</span>
          </label>
          <input
            id="calc-job"
            type="range"
            min={250}
            max={15000}
            step={250}
            value={avgJobValue}
            onChange={(e) => setAvgJobValue(Number(e.target.value))}
            className="mt-2 w-full accent-[#0504aa]"
          />
          <p className="mt-1 text-[0.72rem] text-[#0b3655]/70">
            Roofing, HVAC, legal, medical, hospitality
          </p>
        </div>

        <div>
          <label htmlFor="calc-close" className="block text-xs font-bold uppercase tracking-wider text-[#0b3655]">
            Close Rate When Answered: <span className="text-[#8c742b]">{closeRate}%</span>
          </label>
          <input
            id="calc-close"
            type="range"
            min={10}
            max={70}
            step={5}
            value={closeRate}
            onChange={(e) => setCloseRate(Number(e.target.value))}
            className="mt-2 w-full accent-[#8c742b]"
          />
          <p className="mt-1 text-[0.72rem] text-[#0b3655]/70">
            Typical local inbound call close rate: 25–40%
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-4 rounded-2xl bg-[#0b3655] p-6 text-white sm:grid-cols-3">
        <div>
          <p className="font-mono text-[0.68rem] uppercase tracking-widest text-white/70">
            Estimated Monthly Leak
          </p>
          <p className="mt-1 text-3xl font-bold text-[#ec7834]">
            ${monthlyLostRevenue.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-white/75">
            ${annualLostRevenue.toLocaleString()} / year lost to voicemail
          </p>
        </div>

        <div>
          <p className="font-mono text-[0.68rem] uppercase tracking-widest text-white/70">
            Conservative 65% AI Recovery
          </p>
          <p className="mt-1 text-3xl font-bold text-[#dd9933]">
            +${conservativeRecovery.toLocaleString()}/mo
          </p>
          <p className="mt-1 text-xs text-white/75">
            Via 24/7 AI Voice + &lt;60s SMS Rescue
          </p>
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <p className="font-mono text-[0.68rem] uppercase tracking-widest text-white/70">
              Projected ROI vs. $499/mo Plan
            </p>
            <p className="mt-1 text-3xl font-bold text-white">{roiMultiple}x Return</p>
          </div>
          <Link
            href="/contact"
            className="mt-3 block rounded-full bg-[#ec7834] px-4 py-2 text-center text-xs font-bold text-white hover:bg-[#d4621f]"
          >
            Plug This Leak in 5 Days ↗
          </Link>
        </div>
      </div>
    </div>
  )
}
