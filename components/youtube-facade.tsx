'use client'

import { useState } from 'react'
import type { PublishedYouTubeVideo } from '@/lib/youtube-videos'

interface YouTubeFacadeProps {
  video: PublishedYouTubeVideo
  headingLevel?: 'h2' | 'h3'
  eyebrow?: string
  className?: string
}

export function YouTubeFacade({
  video,
  headingLevel = 'h2',
  eyebrow,
  className = 'my-10',
}: YouTubeFacadeProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const watchUrl = `https://www.youtube.com/watch?v=${video.youtubeId}`
  const embedUrl = `https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`
  const badgeText =
    eyebrow ||
    `VIDEO WALKTHROUGH · ${video.format === 'widescreen' ? '16:9 FEATURE' : 'QUICK BRIEFING'} (${video.durationLabel})`

  const HeadingTag = headingLevel

  return (
    <aside
      aria-label={`Video walkthrough: ${video.title}`}
      className={`${className} overflow-hidden rounded-xl border-2 border-[#071a2f]/18 bg-[#faf8f4] p-5 sm:p-7`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#7a631f]">
          {badgeText}
        </p>
        <span className="inline-flex items-center rounded-full border border-[#071a2f]/15 bg-white px-3 py-1 font-mono text-xs font-semibold text-[#071a2f]">
          @LionHeartAdvertising · {video.durationLabel}
        </span>
      </div>

      <HeadingTag className="mt-2.5 text-xl font-extrabold tracking-tight text-[#071a2f] sm:text-2xl">
        {video.title}
      </HeadingTag>

      <p className="mt-2.5 text-base leading-relaxed text-[#263b50]">{video.description}</p>

      {/* Core Web Vitals-Safe Click-to-Load Facade (0 YouTube iframe bytes until user clicks) */}
      <div className="relative mt-5 overflow-hidden rounded-lg border border-[#071a2f]/20 bg-[#071a2f] shadow-sm">
        {isPlaying ? (
          <iframe
            src={embedUrl}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="aspect-video w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            aria-label={`Play video: ${video.title} (${video.durationLabel})`}
            className="group relative block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8b84b]"
          >
            <img
              src={video.thumbnailPath}
              alt={video.thumbnailAlt}
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
              className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.015]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071a2f]/70 via-[#071a2f]/20 to-transparent"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <span className="flex size-16 items-center justify-center rounded-full border-2 border-white bg-[#c24e10] text-white shadow-xl transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#a8410b] sm:size-20">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="ml-1 size-7 sm:size-9"
                  aria-hidden="true"
                >
                  <path d="M8 5.14v14l11-7-11-7z" />
                </svg>
              </span>
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-md bg-[#071a2f]/90 px-3 py-1.5 font-mono text-xs font-bold text-white"
            >
              <span>PLAY VIDEO</span>
              <span className="text-[#e8b84b]">{video.durationLabel}</span>
            </span>
          </button>
        )}
      </div>

      {/* Concrete Key Takeaways (reinforces AEO/GEO topical summary & visible text ratio) */}
      {video.takeaways.length > 0 && (
        <ul className="mt-5 space-y-2 border-t border-[#071a2f]/12 pt-4 text-sm leading-relaxed text-[#263b50]">
          {video.takeaways.map((point) => (
            <li key={point} className="flex items-start gap-2.5">
              <span aria-hidden="true" className="mt-1 font-mono text-xs font-bold text-[#7a631f]">
                0{video.takeaways.indexOf(point) + 1}
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
        {!isPlaying && (
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-md bg-[#c24e10] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#a8410b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa] sm:w-auto"
          >
            Play Video Walkthrough ({video.durationLabel})
          </button>
        )}
        <a
          href={watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center gap-1.5 px-2 text-sm font-bold text-[#0504aa] underline decoration-[#0504aa]/40 underline-offset-4 hover:text-[#071a2f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa] sm:justify-start"
        >
          Watch on YouTube (@LionHeartAdvertising) ↗
        </a>
      </div>
    </aside>
  )
}
