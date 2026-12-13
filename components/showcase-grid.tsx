'use client'

import { useState } from 'react'
import Link from 'next/link'

export interface ShowcaseCase {
  id: string
  img: string
  alt: string
  category: string
  filterGroup: 'platform' | 'seo' | 'sem' | 'funnel' | 'branding'
  metric: string
  title: string
  goal: string
  results: string
  ctaLabel: string
  ctaHref: string
  liveUrl?: string
}

export function ShowcaseGrid({ cases }: { cases: ShowcaseCase[] }) {
  const [selected, setSelected] = useState<'all' | ShowcaseCase['filterGroup']>('all')
  const visible = selected === 'all' ? cases : cases.filter((c) => c.filterGroup === selected)

  const filters: { key: 'all' | ShowcaseCase['filterGroup']; label: string }[] = [
    { key: 'all', label: `All Outcomes (${cases.length})` },
    { key: 'platform', label: 'Next.js, AI & SaaS Builds' },
    { key: 'seo', label: 'Local SEO & Map Pack' },
    { key: 'sem', label: 'Paid Search & Bing SEM' },
    { key: 'funnel', label: 'Funnel & CRM Rescue' },
    { key: 'branding', label: 'Branding & Launch' },
  ]

  return (
    <div>
      <div className="lh-tab-scroll-wrap mt-6">
        <div
          className="lh-tab-scroll flex gap-2 overflow-x-auto pb-1 pr-8 sm:flex-wrap sm:overflow-visible sm:pr-0"
          role="tablist"
          aria-label="Filter case studies by channel"
        >
          {filters.map((f) => {
            const active = selected === f.key
            return (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(f.key)}
                className={
                  'min-h-[44px] shrink-0 rounded-md border px-4 py-2 text-xs font-bold transition-colors ' +
                  (active
                    ? 'border-[#0504aa] bg-[#0504aa] text-white shadow-sm'
                    : 'border-[#071a2f]/15 bg-white text-[#071a2f] hover:border-[#0504aa]/50')
                }
              >
                {f.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((c) => (
          <article key={c.id} className="lh-card lh-card-hover flex h-full flex-col overflow-hidden">
            <Link
              href={c.ctaHref}
              className="block aspect-[16/9] w-full overflow-hidden bg-[#061526]"
            >
              <img
                src={c.img}
                alt={c.alt}
                width={640}
                height={360}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </Link>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 font-mono text-[0.66rem] font-bold uppercase">
                  <span className="text-[#7a631f]">{c.category}</span>
                  <span className="shrink-0 whitespace-nowrap rounded bg-[#0504aa]/10 px-2.5 py-0.5 text-[#0504aa]">
                    {c.metric}
                  </span>
                </div>
                <h3 className="mt-1.5 text-xl font-bold leading-snug text-[#071a2f]">
                  <Link
                    href={c.ctaHref}
                    className="inline-flex min-h-[44px] items-center hover:text-[#0504aa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
                  >
                    {c.title}
                  </Link>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#3f5368]">
                  <strong className="text-[#071a2f]">Goal:</strong> {c.goal}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#3f5368]">
                  <strong className="text-[#071a2f]">Results:</strong> {c.results}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#071a2f]/10 pt-3">
                <Link
                  href={c.ctaHref}
                  className="inline-flex min-h-[44px] items-center text-xs font-bold text-[#0504aa] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
                >
                  {c.ctaLabel} →
                </Link>
                {c.liveUrl && (
                  <a
                    href={c.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center font-mono text-[0.7rem] font-semibold text-[#7a631f] hover:text-[#071a2f] hover:underline"
                  >
                    Live Site ↗
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
