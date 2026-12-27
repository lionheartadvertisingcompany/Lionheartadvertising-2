'use client'

import { useState } from 'react'
import { SITE_URL } from '@/lib/seo'

interface PinterestVisualCardProps {
  slug: string
  title: string
  pinPublicPath: string
  pinAlt: string
  summary: string
}

function escapeHtmlAttr(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

export function PinterestVisualCard({
  slug,
  title,
  pinPublicPath,
  pinAlt,
  summary,
}: PinterestVisualCardProps) {
  const [showEmbed, setShowEmbed] = useState(false)
  const [copied, setCopied] = useState(false)

  const articleUrl = `${SITE_URL}/blog/${slug}`
  const pinJpgUrl = `${SITE_URL}${pinPublicPath}`
  const pinWebpPath = pinPublicPath.replace(/\.jpg$/i, '.webp')
  const pinDescription = `${title} — ${summary} Read the full guide at ${articleUrl}`

  const pinterestCreateUrl =
    `https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(articleUrl)}` +
    `&media=${encodeURIComponent(pinJpgUrl)}` +
    `&description=${encodeURIComponent(pinDescription)}`

  const embedCode = [
    `<figure style="max-width:600px;margin:24px auto;text-align:center;">`,
    `  <a href="${articleUrl}" target="_blank" rel="noopener">`,
    `    <img src="${pinJpgUrl}" alt="${escapeHtmlAttr(pinAlt)}" width="1000" height="1500" loading="lazy" style="width:100%;height:auto;border-radius:8px;border:1px solid #d6d4cd;" />`,
    `  </a>`,
    `  <figcaption style="margin-top:8px;font-family:system-ui,-apple-system,sans-serif;font-size:13px;color:#33485c;">`,
    `    Visual explainer by <a href="${articleUrl}" style="color:#0504aa;font-weight:600;">Lion Heart Advertising</a> — ${escapeHtmlAttr(title)}.`,
    `  </figcaption>`,
    `</figure>`,
  ].join('\n')

  async function handleCopyEmbed() {
    try {
      await navigator.clipboard.writeText(embedCode)
      setCopied(true)
      setTimeout(() => setCopied(false), 2600)
    } catch {
      setShowEmbed(true)
    }
  }

  return (
    <aside
      aria-label="Visual Explainer, Pinterest Pin, and HTML Embed"
      className="my-10 overflow-hidden rounded-lg border-2 border-[#071a2f]/18 bg-[#faf8f4] p-5 sm:p-7"
    >
      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <a
            href={pinPublicPath}
            target="_blank"
            rel="noopener noreferrer"
            className="block overflow-hidden rounded-md border border-[#071a2f]/20 bg-[#071a2f] shadow-sm transition-transform hover:scale-[1.01] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
          >
            <picture>
              <source srcSet={pinWebpPath} type="image/webp" />
              <img
                src={pinPublicPath}
                alt={pinAlt}
                width={500}
                height={750}
                loading="lazy"
                decoding="async"
                className="aspect-[2/3] w-full object-cover"
              />
            </picture>
          </a>
        </div>

        <div className="md:col-span-7">
          <p className="lh-eyebrow">VISUAL EXPLAINER · PINTEREST &amp; FREE HTML EMBED (2:3)</p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#071a2f]">
            Save, Pin, or Embed This Visual Breakdown
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#263b50]">{summary}</p>
          <p className="mt-3 text-sm leading-relaxed text-[#33485c]">
            Pin this 1000&times;1500 visual reference to Pinterest for your marketing team, or paste the free HTML embed snippet directly into your own blog, SOP, or client newsletter with built-in attribution.
          </p>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={pinterestCreateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="lh-btn-primary w-full sm:w-auto"
            >
              Pin on Pinterest ↗
            </a>
            <button
              type="button"
              onClick={() => setShowEmbed((prev) => !prev)}
              aria-expanded={showEmbed}
              className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-md border-2 border-[#071a2f] bg-white px-4 py-2.5 text-sm font-bold text-[#071a2f] transition-colors hover:bg-[#071a2f] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa] sm:w-auto"
            >
              {showEmbed ? 'Hide HTML Embed Code' : 'Get Free HTML Embed </>'}
            </button>
            <a
              href={pinPublicPath}
              target="_blank"
              rel="noopener noreferrer"
              className="lh-text-link min-h-11 justify-center sm:justify-start"
            >
              Full-Res Visual (1000&times;1500) ↗
            </a>
          </div>

          {showEmbed && (
            <div className="mt-4 rounded-md border border-[#071a2f]/20 bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor={`embed-code-${slug}`}
                  className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a631f]"
                >
                  Copy &amp; Paste HTML Embed (Includes Attribution Link)
                </label>
                <button
                  type="button"
                  onClick={handleCopyEmbed}
                  className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-md bg-[#0504aa] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#071a2f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
                >
                  {copied ? 'Copied HTML Embed ✓' : 'Copy HTML Embed'}
                </button>
              </div>
              <textarea
                id={`embed-code-${slug}`}
                readOnly
                rows={5}
                value={embedCode}
                onFocus={(e) => e.currentTarget.select()}
                className="mt-3 w-full rounded-md border border-[#071a2f]/20 bg-[#faf8f4] p-3 font-mono text-base leading-snug text-[#071a2f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
              />
            </div>
          )}

          <p className="mt-4 font-mono text-xs text-[#33485c]">
            GEO-EXIF indexed · Free to pin or embed with link to{' '}
            <span className="font-semibold text-[#071a2f]">lionheartadvertising.com/blog/{slug}</span>
          </p>
        </div>
      </div>
    </aside>
  )
}
