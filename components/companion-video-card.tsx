'use client'

import { useState } from 'react'
import { SITE_URL } from '@/lib/seo'
import type { BlogCompanionVideo } from '@/lib/blog-types'

interface CompanionVideoCardProps {
  slug: string
  video: BlogCompanionVideo
}

function escapeHtmlAttr(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

export function CompanionVideoCard({ slug, video }: CompanionVideoCardProps) {
  const [copiedVideo, setCopiedVideo] = useState(false)
  const articleUrl = `${SITE_URL}/blog/${slug}`

  const videoEmbedSnippet = [
    `<figure style="max-width:380px;margin:24px auto;text-align:center;">`,
    `  <video controls playsinline preload="metadata" poster="${video.posterUrl}" style="width:100%;aspect-ratio:9/16;border-radius:10px;background:#071a2f;object-fit:contain;">`,
    `    <source src="${video.videoUrl}" type="video/mp4" />`,
    `  </video>`,
    `  <figcaption style="margin-top:8px;font-family:system-ui,-apple-system,sans-serif;font-size:13px;color:#33485c;">`,
    `    Video breakdown by <a href="${articleUrl}" style="color:#0504aa;font-weight:600;">Lion Heart Advertising</a> — ${escapeHtmlAttr(video.title)}.`,
    `  </figcaption>`,
    `</figure>`,
  ].join('\n')

  async function handleCopyVideoEmbed() {
    try {
      await navigator.clipboard.writeText(videoEmbedSnippet)
      setCopiedVideo(true)
      setTimeout(() => setCopiedVideo(false), 2600)
    } catch {
      setCopiedVideo(false)
    }
  }

  return (
    <aside
      aria-label="Companion Short-Form Video Breakdown"
      className="my-10 overflow-hidden rounded-lg border-2 border-[#dd9933]/40 bg-[#071a2f] p-5 text-white sm:p-7"
    >
      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="mx-auto max-w-[270px] overflow-hidden rounded-md border border-[#dd9933]/45 bg-[#071a2f] shadow-lg">
            <video
              controls
              playsInline
              preload="metadata"
              poster={video.posterUrl}
              aria-label={video.title}
              className="aspect-[9/16] w-full bg-[#071a2f] object-contain"
            >
              <source src={video.videoUrl} type="video/mp4" />
              Watch the full breakdown at {articleUrl}.
            </video>
          </div>
        </div>

        <div className="md:col-span-7">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#f2ce82]">
            VIDEO BREAKDOWN · {video.durationLabel} · BY LION HEART ADVERTISING
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white">
            {video.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-white/90">
            {video.description}
          </p>

          {video.keyTakeaways && video.keyTakeaways.length > 0 && (
            <ul className="mt-4 space-y-2 text-sm text-white/85">
              {video.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-0.5 font-mono font-bold text-[#f2ce82]">
                    ▸
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a href="#inline-audit" className="lh-btn-primary w-full sm:w-auto">
              Run My Free 60-Sec Site Audit →
            </a>
            <button
              type="button"
              onClick={handleCopyVideoEmbed}
              className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-md border border-white/40 bg-white/10 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8b84b] sm:w-auto"
            >
              {copiedVideo ? 'Copied Video HTML Embed ✓' : 'Copy Video HTML Embed </>'}
            </button>
          </div>

          <p className="mt-4 font-mono text-xs text-white/75">
            VideoObject Schema indexed · Direct MP4 playback with zero heavy third-party tracker bloat.
          </p>
        </div>
      </div>
    </aside>
  )
}
