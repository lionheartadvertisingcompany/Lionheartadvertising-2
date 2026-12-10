'use client'

import { useState } from 'react'
import Link from 'next/link'

export interface DirectoryItem {
  slug: string
  href: string
  title: string
  meta: string
}

interface HomeDirectoryTabsProps {
  njItems: DirectoryItem[]
  flItems: DirectoryItem[]
  industryItems: DirectoryItem[]
}

export function HomeDirectoryTabs({ njItems, flItems, industryItems }: HomeDirectoryTabsProps) {
  const [tab, setTab] = useState<'industries' | 'nj' | 'fl'>('industries')

  const tabs: { id: 'industries' | 'nj' | 'fl'; label: string; viewAllHref: string; viewAllLabel: string; items: DirectoryItem[] }[] = [
    {
      id: 'industries',
      label: `AI Service Niches (${industryItems.length})`,
      viewAllHref: '/industries',
      viewAllLabel: `All ${industryItems.length} Niches →`,
      items: industryItems,
    },
    {
      id: 'nj',
      label: `Atlantic Highlands NJ (${njItems.length})`,
      viewAllHref: '/locations#atlantic-highlands-nj',
      viewAllLabel: `All ${njItems.length} NJ/NY Hubs →`,
      items: njItems,
    },
    {
      id: 'fl',
      label: `Delray Beach FL (${flItems.length})`,
      viewAllHref: '/locations#delray-beach-fl',
      viewAllLabel: `All ${flItems.length} FL Towns →`,
      items: flItems,
    },
  ]

  return (
    <div className="lh-card-tint mt-8 p-5 sm:p-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" aria-label="Explore service niches and geo hubs" className="flex flex-wrap gap-2">
          {tabs.map((t) => {
            const active = tab === t.id
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(t.id)}
                className={
                  active
                    ? 'min-h-[44px] rounded-full bg-[#071a2f] px-4 py-2 text-xs font-bold text-white shadow-sm'
                    : 'min-h-[44px] rounded-full border border-[#071a2f]/18 bg-white px-4 py-2 text-xs font-semibold text-[#071a2f] hover:border-[#0504aa]'
                }
              >
                {t.label}
              </button>
            )
          })}
        </div>
        <Link
          href={tabs.find((t) => t.id === tab)?.viewAllHref || '/industries'}
          className="font-mono text-xs font-bold uppercase tracking-wider text-[#0504aa] hover:underline"
        >
          {tabs.find((t) => t.id === tab)?.viewAllLabel}
        </Link>
      </div>

      {/* Render all 3 panels in SSR HTML for complete crawler internal link equity; toggle visually */}
      {tabs.map((t) => (
        <div
          key={t.id}
          role="tabpanel"
          className={tab === t.id ? 'mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-3' : 'hidden'}
        >
          {t.items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="lh-card lh-card-hover px-4 py-3 text-sm"
            >
              <span className="block font-bold text-[#071a2f]">{item.title}</span>
              <span className="block font-mono text-[0.68rem] text-[#8c742b]">{item.meta}</span>
            </Link>
          ))}
        </div>
      ))}
    </div>
  )
}
