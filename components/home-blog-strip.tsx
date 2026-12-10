import Link from 'next/link'
import { allBlogPosts } from '@/lib/blog-data'
import { getBlogDiyMeta, getDiyTrack } from '@/lib/blog-diy-meta'

const featuredSlugs = [
  'local-seo-google-map-pack-20-mile-radius-monmouth-county',
  'how-to-rank-in-chatgpt-perplexity-google-ai-overviews',
  'why-missed-calls-cost-local-businesses-thousands-ai-voice-fix',
  'high-converting-local-service-landing-page-ux-checklist',
  'measuring-lead-generation-effectiveness-metrics-guide',
  'earned-backlinks-digital-pr-vs-spammy-link-building',
]

export function HomeBlogStrip() {
  const featured = featuredSlugs
    .map((slug) => allBlogPosts.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))

  return (
    <section id="insights" className="lh-section">
      <div className="lh-wrap">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="lh-eyebrow">07 · FREE DIY LEARNING LIBRARY · 20 GUIDES + 9 SOPS</p>
            <h2 className="lh-h2">
              Want to Fix It Yourself First? Start With Our Plain-English Guides.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#263b50]">
              Organized by practical DIY tracks so any owner can improve Google Maps, site speed, AI citations, and missed-call recovery before hiring anyone.
            </p>
          </div>
          <Link href="/blog" className="lh-text-link shrink-0">
            Open Full DIY Learning Library (20 Guides) →
          </Link>
        </div>

        <ol className="mt-10 border-t border-[#071a2f]/18">
          {featured.map((post, idx) => {
            const meta = getBlogDiyMeta(post.slug)
            const track = getDiyTrack(meta.trackId)
            return (
              <li
                key={post.slug}
                className="border-b border-[#071a2f]/14"
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="group grid min-h-12 grid-cols-1 gap-2 py-5 transition-colors hover:bg-[#faf8f4] sm:px-3 lg:grid-cols-12 lg:items-baseline lg:gap-6"
                >
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs lg:col-span-3">
                    <span className="font-bold text-[#ec7834]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-bold uppercase tracking-wider text-[#7a631f]">
                      {track.shortLabel}
                    </span>
                    <span className="text-[#4a6075]">· {meta.diyTime}</span>
                  </div>

                  <div className="lg:col-span-7">
                    <h3 className="text-lg font-extrabold leading-snug text-[#071a2f] group-hover:text-[#0504aa]">
                      {post.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#33485c]">
                      <strong className="text-[#071a2f]">DIY outcome:</strong> {meta.diyOutcome}
                    </p>
                  </div>

                  <div className="pt-1 font-mono text-xs font-bold uppercase tracking-wider text-[#0504aa] group-hover:text-[#ec7834] lg:col-span-2 lg:pt-0 lg:text-right">
                    Read Guide →
                  </div>
                </Link>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
