'use client'

import { useState } from 'react'

export interface ShowcaseCase {
  id: string
  img: string
  alt: string
  category: string
  filterGroup: 'seo' | 'sem' | 'funnel' | 'branding'
  metric: string
  title: string
  goal: string
  results: string
}

const filters: { key: 'all' | ShowcaseCase['filterGroup']; label: string }[] = [
  { key: 'all', label: 'All Verified Outcomes (6)' },
  { key: 'seo', label: 'Local SEO & Map Pack' },
  { key: 'sem', label: 'Paid Search & Bing SEM' },
  { key: 'funnel', label: 'Funnel & Leak Rescue' },
  { key: 'branding', label: 'Branding & Launch' },
]

export function ShowcaseGrid({ cases }: { cases: ShowcaseCase[] }) {
  const [selected, setSelected] = useState<'all' | ShowcaseCase['filterGroup']>('all')
  const visible = selected === 'all' ? cases : cases.filter((c) => c.filterGroup === selected)

  return (
    <div>
      <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter case studies by channel">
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
                'rounded-full border px-4 py-2 text-xs font-bold transition-colors ' +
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

      <div className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((c) => (
          <article key={c.id} className="lh-card lh-card-hover flex flex-col overflow-hidden">
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#061526]">
              <img
                src={c.img.replace(/\.(png|jpg)$/i, '.webp')}
                alt={c.alt}
                width={960}
                height={600}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[0.68rem] font-bold uppercase">
                  <span className="text-[#8c742b]">{c.category}</span>
                  <span className="rounded-full bg-[#0504aa]/10 px-2.5 py-0.5 text-[#0504aa]">
                    {c.metric}
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-bold text-[#071a2f]">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#3f5368]">
                  <strong className="text-[#071a2f]">Goal:</strong> {c.goal}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#3f5368]">
                  <strong className="text-[#071a2f]">Results:</strong> {c.results}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
