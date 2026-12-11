'use client'

import type { GeoServiceMap } from '@/lib/geo-maps'

interface GeoServiceMapEmbedProps {
  map: GeoServiceMap
  compact?: boolean
}

export function GeoServiceMapEmbed({ map, compact = false }: GeoServiceMapEmbedProps) {
  const borderAccent =
    map.accent === 'blue' ? 'border-t-4 border-t-[#0504aa]' : 'border-t-4 border-t-[#c24e10]'

  return (
    <article
      className={`lh-card ${borderAccent} flex h-full flex-col overflow-hidden bg-white`}
    >
      <div className="p-5 sm:p-6">
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a631f]">
          {map.eyebrow}
        </p>
        <h3 className="mt-1.5 text-xl font-bold text-[#071a2f]">{map.heading}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#33485c]">{map.coverageSummary}</p>
      </div>

      <div className="relative w-full overflow-hidden border-y border-[#071a2f]/10 bg-[#eef3f8]">
        <iframe
          src={map.embedUrl}
          title={map.title}
          width={640}
          height={480}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className={`block w-full border-0 ${compact ? 'h-[320px] sm:h-[380px]' : 'h-[360px] sm:h-[440px]'}`}
        />
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 bg-[#faf8f4] px-5 py-4 sm:px-6">
        <p className="text-xs font-semibold text-[#33485c]">{map.address}</p>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={map.viewerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center rounded-lg border border-[#0504aa]/25 bg-white px-3.5 text-xs font-bold text-[#0504aa] transition hover:border-[#0504aa] hover:bg-[#0504aa] hover:text-white"
          >
            Open Full Map ↗
          </a>
          <a
            href={map.gbpUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center rounded-lg bg-[#071a2f] px-3.5 text-xs font-bold text-white transition hover:bg-[#0504aa]"
          >
            Google Business Profile ↗
          </a>
        </div>
      </div>
    </article>
  )
}
