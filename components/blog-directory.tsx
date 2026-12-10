'use client'

import { useState } from 'react'
import Link from 'next/link'

export interface BlogCardItem {
  slug: string
  title: string
  excerpt: string
  category: string
  serviceSlug: string
  serviceLabel: string
  dateDisplay: string
  readingTime: string
  imgSrc: string
  imgAlt: string
}

interface BlogDirectoryProps {
  posts: BlogCardItem[]
  categories: string[]
}

export function BlogDirectory({ posts, categories }: BlogDirectoryProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All')

  const visiblePosts =
    activeCategory === 'All'
      ? posts
      : posts.filter((p) => p.category === activeCategory)

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter articles by topic"
        className="lh-tab-scroll flex gap-2 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible"
      >
        {['All', ...categories].map((cat) => {
          const active = activeCategory === cat
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveCategory(cat)}
              className={
                active
                  ? 'min-h-[44px] shrink-0 rounded-full bg-[#071a2f] px-4 py-2 text-xs font-bold text-white md:min-h-[38px]'
                  : 'min-h-[44px] shrink-0 rounded-full border border-[#071a2f]/18 bg-white px-4 py-2 text-xs font-semibold text-[#071a2f] hover:border-[#0504aa] md:min-h-[38px]'
              }
            >
              {cat === 'All' ? `All (${posts.length})` : cat}
            </button>
          )
        })}
      </div>

      <div className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {visiblePosts.map((post, idx) => (
          <article
            key={post.slug}
            className="lh-card lh-card-hover flex flex-col overflow-hidden"
          >
            <Link
              href={`/blog/${post.slug}`}
              className="block aspect-[16/9] w-full overflow-hidden bg-[#061526]"
            >
              <img
                src={post.imgSrc}
                alt={post.imgAlt}
                width={640}
                height={360}
                loading={idx < 6 ? 'eager' : 'lazy'}
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </Link>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[0.68rem] font-bold uppercase tracking-wider">
                  <span className="text-[#8c742b]">{post.category}</span>
                  <span className="text-[#3f5368]">{post.readingTime}</span>
                </div>

                <h2 className="mt-3 text-xl font-bold leading-snug text-[#071a2f]">
                  <Link href={`/blog/${post.slug}`} className="hover:text-[#0504aa]">
                    {post.title}
                  </Link>
                </h2>

                <p className="mt-2.5 text-sm leading-relaxed text-[#3f5368]">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#071a2f]/10 pt-4 text-xs">
                <Link
                  href={`/services/${post.serviceSlug}`}
                  className="font-semibold text-[#0504aa] hover:underline"
                >
                  {post.serviceLabel}
                </Link>
                <Link
                  href={`/blog/${post.slug}`}
                  className="shrink-0 font-bold text-[#ec7834] hover:underline"
                >
                  Read →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
