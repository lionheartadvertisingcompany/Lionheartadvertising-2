'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { DIY_TRACKS, type DiyTrackId } from '@/lib/blog-diy-meta'

export interface BlogDiyItem {
  slug: string
  title: string
  excerpt: string
  category: string
  serviceSlug: string
  serviceLabel: string
  dateDisplay: string
  readingTime: string
  trackId: DiyTrackId
  diyOutcome: string
  diyLevel: 'Beginner DIY' | 'Intermediate DIY' | 'Technical DIY'
  diyTime: string
  startHere?: boolean
  relatedDiySlug: string
  relatedDiyTitle?: string
}

export interface DiySopSummary {
  slug: string
  h1: string
}

interface BlogDirectoryProps {
  posts: BlogDiyItem[]
  diySopsBySlug: Record<string, DiySopSummary>
}

export function BlogDirectory({ posts, diySopsBySlug }: BlogDirectoryProps) {
  const [activeTrack, setActiveTrack] = useState<'all' | DiyTrackId>('all')
  const [query, setQuery] = useState('')

  const normalizedQuery = query.trim().toLowerCase()

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesTrack = activeTrack === 'all' || post.trackId === activeTrack
      if (!matchesTrack) return false
      if (!normalizedQuery) return true
      return (
        post.title.toLowerCase().includes(normalizedQuery) ||
        post.diyOutcome.toLowerCase().includes(normalizedQuery) ||
        post.excerpt.toLowerCase().includes(normalizedQuery) ||
        post.category.toLowerCase().includes(normalizedQuery)
      )
    })
  }, [posts, activeTrack, normalizedQuery])

  const startHerePosts = useMemo(
    () => posts.filter((p) => p.startHere),
    [posts],
  )

  const visibleTracks = useMemo(() => {
    const tracksToCheck =
      activeTrack === 'all'
        ? DIY_TRACKS
        : DIY_TRACKS.filter((t) => t.id === activeTrack)
    return tracksToCheck
      .map((track) => ({
        track,
        items: filteredPosts.filter((p) => p.trackId === track.id),
      }))
      .filter((group) => group.items.length > 0)
  }, [activeTrack, filteredPosts])

  return (
    <div>
      {/* Search + Clean Underlined DIY Track Bar (Zero Pill Soup, Zero Awkward Wrapping) */}
      <div className="flex flex-col gap-5 border-b border-[#071a2f]/18 pb-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full max-w-md">
            <label htmlFor="diy-library-search" className="sr-only">
              Search DIY guides by topic
            </label>
            <input
              id="diy-library-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search guides (Roofing, HVAC, Dental, Maps, ChatGPT)..."
              className="min-h-12 w-full rounded-md border border-[#071a2f]/25 bg-[#faf8f4] px-4 py-2.5 text-base text-[#071a2f] placeholder:text-[#4a6075] focus:border-[#0504aa] focus:bg-white focus:outline-none"
            />
          </div>
          <p className="font-mono text-xs font-semibold text-[#33485c]">
            Showing <strong className="text-[#071a2f]">{filteredPosts.length}</strong> of{' '}
            {posts.length} free guides · 9 hands-on SOPs
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter DIY guides by learning track"
          className="lh-tab-scroll -mb-5 flex items-center gap-x-5 gap-y-1 overflow-x-auto pb-0.5 md:flex-wrap md:overflow-visible sm:gap-x-6"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTrack === 'all'}
            onClick={() => setActiveTrack('all')}
            className="lh-track-tab"
          >
            All Tracks ({posts.length})
          </button>
          {DIY_TRACKS.map((track) => {
            const count = posts.filter((p) => p.trackId === track.id).length
            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={activeTrack === track.id}
                onClick={() => setActiveTrack(track.id)}
                className="lh-track-tab"
              >
                <span className="font-mono text-xs text-[#7a631f]">{track.number}</span>
                <span>{track.shortLabel}</span>
                <span className="font-mono text-xs text-[#4a6075]">({count})</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Start Here Fast-Track (Visible When Viewing All Guides Without Search) */}
      {activeTrack === 'all' && !normalizedQuery && startHerePosts.length > 0 && (
        <div className="mt-10 border-l-4 border-[#ec7834] bg-[#faf8f4] p-5 sm:p-7">
          <p className="lh-eyebrow">NEW HERE? START WITH THESE 4 HIGHEST-IMPACT DIY FIXES</p>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#263b50]">
            If you only have an hour this week, work through these four guides first. They fix the leaks that cost local businesses the most phone calls.
          </p>
          <ol className="mt-5 divide-y divide-[#071a2f]/12 border-t border-[#071a2f]/14">
            {startHerePosts.map((post, idx) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex min-h-12 flex-col justify-between gap-1.5 py-3.5 sm:flex-row sm:items-baseline sm:gap-6"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-bold text-[#c24e10]">
                      0{idx + 1}
                    </span>
                    <span className="text-base font-extrabold text-[#071a2f] group-hover:text-[#0504aa]">
                      {post.title}
                    </span>
                  </div>
                  <span className="shrink-0 pl-7 font-mono text-xs font-semibold text-[#7a631f] sm:pl-0">
                    {post.diyTime} · Read →
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Empty Search State */}
      {visibleTracks.length === 0 && (
        <div className="mt-10 border-y border-[#071a2f]/14 py-10 text-center">
          <p className="text-lg font-bold text-[#071a2f]">
            No guides matched &ldquo;{query}&rdquo;.
          </p>
          <p className="mt-2 text-sm text-[#33485c]">
            Try searching for &ldquo;Google Maps&rdquo;, &ldquo;ChatGPT&rdquo;, &ldquo;missed calls&rdquo;, or &ldquo;WordPress&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('')
              setActiveTrack('all')
            }}
            className="lh-btn-outline mt-5"
          >
            Show All {posts.length} Guides
          </button>
        </div>
      )}

      {/* Categorized DIY Learning Tracks — Editorial Single-Column Reading Index */}
      <div className="mt-12 space-y-14">
        {visibleTracks.map(({ track, items }) => {
          const companionSops = track.companionDiySlugs
            .map((slug) => diySopsBySlug[slug])
            .filter(Boolean)

          return (
            <section key={track.id} aria-labelledby={`track-${track.id}`}>
              <div className="border-b-2 border-[#071a2f] pb-4">
                <p className="lh-eyebrow">
                  DIY TRACK {track.number} · {items.length}{' '}
                  {items.length === 1 ? 'GUIDE' : 'GUIDES'}
                </p>
                <h2
                  id={`track-${track.id}`}
                  className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#071a2f] sm:text-3xl"
                >
                  {track.title}
                </h2>
                <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#263b50]">
                  <strong className="text-[#071a2f]">Best for:</strong> {track.whoItsFor}{' '}
                  {track.whyItMatters}
                </p>
              </div>

              <ol className="divide-y divide-[#071a2f]/14 border-b border-[#071a2f]/14">
                {items.map((post) => (
                  <li key={post.slug} className="py-6">
                    <article className="grid grid-cols-1 gap-3 lg:grid-cols-12 lg:gap-8">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs lg:col-span-3 lg:flex-col lg:items-start lg:gap-1 lg:pt-1">
                        <span className="font-bold uppercase tracking-wider text-[#7a631f]">
                          {post.diyLevel}
                        </span>
                        <span className="text-[#33485c]">
                          {post.diyTime} · {post.readingTime}
                        </span>
                        {post.startHere && (
                          <span className="font-bold uppercase tracking-wider text-[#c24e10]">
                            ★ Recommended First Step
                          </span>
                        )}
                      </div>

                      <div className="lg:col-span-9">
                        <h3 className="text-xl font-extrabold leading-snug text-[#071a2f]">
                          <Link
                            href={`/blog/${post.slug}`}
                            className="inline-block py-1 hover:text-[#0504aa] hover:underline decoration-[#8c742b] underline-offset-4"
                          >
                            {post.title}
                          </Link>
                        </h3>

                        <p className="mt-2 text-base leading-relaxed text-[#071a2f]">
                          <strong className="font-bold text-[#0504aa]">Do it yourself:</strong>{' '}
                          {post.diyOutcome}
                        </p>

                        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#33485c]">
                          {post.excerpt}
                        </p>

                        <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1">
                          <Link href={`/blog/${post.slug}`} className="lh-text-link">
                            Read Step-by-Step Guide →
                          </Link>
                          {post.relatedDiySlug && diySopsBySlug[post.relatedDiySlug] && (
                            <Link
                              href={`/diy/${post.relatedDiySlug}`}
                              className="inline-flex min-h-11 items-center font-mono text-xs font-semibold text-[#33485c] underline decoration-[#071a2f]/30 underline-offset-4 hover:text-[#071a2f]"
                            >
                              Companion Checklist: {diySopsBySlug[post.relatedDiySlug].h1}
                            </Link>
                          )}
                        </div>
                      </div>
                    </article>
                  </li>
                ))}
              </ol>

              {companionSops.length > 0 && (
                <div className="mt-4 flex flex-col gap-2 bg-[#faf8f4] px-4 py-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-1">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a631f]">
                    Free Hands-On SOPs for Track {track.number}:
                  </span>
                  {companionSops.map((sop) => (
                    <Link
                      key={sop.slug}
                      href={`/diy/${sop.slug}`}
                      className="inline-flex min-h-11 items-center text-sm font-bold text-[#0504aa] underline decoration-[#8c742b]/60 underline-offset-4 hover:text-[#c24e10]"
                    >
                      {sop.h1} →
                    </Link>
                  ))}
                </div>
              )}
            </section>
          )
        })}
      </div>
    </div>
  )
}
