import Link from 'next/link'
import { allBlogPosts } from '@/lib/blog-data'
import { getHeroImage } from '@/lib/hero-images'

const featuredSlugs = [
  'how-to-rank-in-chatgpt-perplexity-google-ai-overviews',
  'what-is-lead-generation-comprehensive-guide',
  'why-missed-calls-cost-local-businesses-thousands-ai-voice-fix',
  'nextjs-vs-wordpress-core-web-vitals-text-to-html-ratio',
  'local-seo-google-map-pack-20-mile-radius-monmouth-county',
  'earned-backlinks-digital-pr-vs-spammy-link-building',
]

export function HomeBlogStrip() {
  const featured = featuredSlugs
    .map((slug) => allBlogPosts.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))

  return (
    <section id="insights" className="lh-section-tint">
      <div className="lh-wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="lh-eyebrow">06 — FIELD MANUALS // 20 HUMAN-VOICED STRATEGY GUIDES</p>
            <h2 className="lh-h2">Straight-Talking Playbooks Built for 2026 Search &amp; AI</h2>
            <p className="mt-3 text-base text-[#3f5368]">
              Zero generic AI filler. Real CPL/CAC formulas, Next.js Core Web Vitals breakdowns, AEO/GEO checklists, and 20-mile Monmouth County Map Pack tactics.
            </p>
          </div>
          <Link href="/blog" className="lh-btn-outline">
            Browse All 20 Guides →
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((post) => {
            const img = getHeroImage(post.imageKey)
            return (
              <article
                key={post.slug}
                className="lh-card lh-card-hover flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="block aspect-[16/9] w-full overflow-hidden bg-[#061526]"
                  >
                    <img
                      src={img.publicPath}
                      alt={img.alt}
                      width={1280}
                      height={720}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </Link>
                  <div className="p-6 pb-0">
                    <span className="font-mono text-[0.68rem] font-bold uppercase tracking-wider text-[#8c742b]">
                      {post.category} • {post.readingTime}
                    </span>
                    <h3 className="mt-2 text-lg font-bold leading-snug text-[#071a2f]">
                      <Link href={`/blog/${post.slug}`} className="hover:text-[#0504aa]">
                        {post.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#3f5368]">{post.excerpt}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between p-6 pt-5 text-xs">
                  <Link
                    href={`/services/${post.serviceSlug}`}
                    className="font-semibold text-[#0504aa] hover:underline"
                  >
                    {post.serviceLabel}
                  </Link>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="font-bold text-[#ec7834] hover:underline"
                  >
                    Read →
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
