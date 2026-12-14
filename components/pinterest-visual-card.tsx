import { SITE_URL } from '@/lib/seo'

interface PinterestVisualCardProps {
  slug: string
  title: string
  pinPublicPath: string
  pinAlt: string
  summary: string
}

export function PinterestVisualCard({
  slug,
  title,
  pinPublicPath,
  pinAlt,
  summary,
}: PinterestVisualCardProps) {
  const articleUrl = `${SITE_URL}/blog/${slug}`
  const pinJpgUrl = `${SITE_URL}${pinPublicPath}`
  const pinWebpPath = pinPublicPath.replace(/\.jpg$/i, '.webp')
  const pinDescription = `${title} — ${summary} Read the full guide at ${articleUrl}`

  const pinterestCreateUrl =
    `https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(articleUrl)}` +
    `&media=${encodeURIComponent(pinJpgUrl)}` +
    `&description=${encodeURIComponent(pinDescription)}`

  return (
    <aside
      aria-label="Visual Blueprint and Pinterest Pin Card"
      className="my-10 overflow-hidden rounded-lg border-2 border-[#071a2f]/18 bg-[#faf8f4] p-5 sm:p-7"
    >
      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <a
            href={pinPublicPath}
            target="_blank"
            rel="noopener noreferrer"
            className="block overflow-hidden rounded-md border border-[#071a2f]/20 bg-[#071a2f] shadow-sm transition-transform hover:scale-[1.01]"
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
          <p className="lh-eyebrow">VISUAL QUICK-REFERENCE · PINTEREST READY (2:3)</p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#071a2f]">
            Understand the Whole System at a Glance
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#263b50]">{summary}</p>
          <p className="mt-3 text-sm leading-relaxed text-[#33485c]">
            Save this vertical 1000&times;1500 visual blueprint to your marketing or business board so you can hand it straight to your office manager, estimator, or web team anytime.
          </p>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href={pinterestCreateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="lh-btn-primary w-full sm:w-auto"
            >
              Pin This Visual Guide on Pinterest ↗
            </a>
            <a
              href={pinPublicPath}
              target="_blank"
              rel="noopener noreferrer"
              className="lh-text-link justify-center sm:justify-start"
            >
              Open Full-Res Visual (1000&times;1500) ↗
            </a>
          </div>

          <p className="mt-4 font-mono text-xs text-[#4a6075]">
            GEO-EXIF indexed · Links directly back to{' '}
            <span className="font-semibold text-[#071a2f]">lionheartadvertising.com/blog/{slug}</span>
          </p>
        </div>
      </div>
    </aside>
  )
}
