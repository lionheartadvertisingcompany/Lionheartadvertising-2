import { blogPostsPart1 } from './blog-posts-1'
import { blogPostsPart2 } from './blog-posts-2'
import { blogPostsPart3 } from './blog-posts-3'
import { blogPostsPart4 } from './blog-posts-4'
import { blogPostsPart5 } from './blog-posts-5'
import { blogPostsPart6 } from './blog-posts-6'
import { blogPostsPart7 } from './blog-posts-7'
import { blogPostsPart8 } from './blog-posts-8'
import { blogPostsPart9 } from './blog-posts-9'
import { blogPostsPart10 } from './blog-posts-10'
import { blogPostsPart11 } from './blog-posts-11'
import { blogPostsPart12 } from './blog-posts-12'
import { blogPostsPart13 } from './blog-posts-13'
import { blogPostsPart14 } from './blog-posts-14'
import { blogPostsPart15 } from './blog-posts-15'
import { blogPostsPart16 } from './blog-posts-16'
import { blogPostsPart17 } from './blog-posts-17'
import { blogPostsPart18 } from './blog-posts-18'
import type { BlogPost } from './blog-types'

export type { BlogPost, BlogSection, BlogFaq, BlogCompanionVideo } from './blog-types'

export const allBlogPosts: BlogPost[] = [
  ...blogPostsPart17,
  ...blogPostsPart18,
  ...blogPostsPart15,
  ...blogPostsPart16,
  ...blogPostsPart13,
  ...blogPostsPart14,
  ...blogPostsPart12,
  ...blogPostsPart1,
  ...blogPostsPart2,
  ...blogPostsPart3,
  ...blogPostsPart4,
  ...blogPostsPart5,
  ...blogPostsPart6,
  ...blogPostsPart7,
  ...blogPostsPart8,
  ...blogPostsPart9,
  ...blogPostsPart10,
  ...blogPostsPart11,
]

export const blogPostsBySlug: Record<string, BlogPost> = Object.fromEntries(
  allBlogPosts.map((post) => [post.slug, post]),
)

export const blogCategories: string[] = Array.from(
  new Set(allBlogPosts.map((p) => p.category)),
)

export function getBlogPostsByService(serviceSlug: string): BlogPost[] {
  return allBlogPosts.filter(
    (p) => p.serviceSlug === serviceSlug || p.secondaryServiceSlug === serviceSlug,
  )
}

const FL_PRIORITY_SLUGS = [
  'aeo-geo-local-service-businesses-dual-leak-playbook',
  '2026-nj-south-florida-local-service-ai-readiness-audit',
  'bilingual-ai-receptionist-60-second-missed-call-text-back',
  'how-to-rank-in-chatgpt-perplexity-google-ai-overviews',
  'why-missed-calls-cost-local-businesses-thousands-ai-voice-fix',
  'benefits-of-bing-ads-microsoft-advertising-guide',
  'nextjs-vs-wordpress-core-web-vitals-text-to-html-ratio',
  'high-converting-local-service-landing-page-ux-checklist',
  'what-is-lead-generation-comprehensive-guide',
  'earned-backlinks-digital-pr-vs-spammy-link-building',
  'corporate-brand-identity-trust-signals-higher-conversion',
  'llms-txt-schema-markup-guide-for-local-businesses',
]

export function getBlogPostsByLocation(locationSlug: string): BlogPost[] {
  const direct = allBlogPosts.filter((p) => p.relatedLocationSlugs.includes(locationSlug))
  if (direct.length >= 3) return direct.slice(0, 3)

  if (locationSlug.endsWith('-fl')) {
    const flPool = FL_PRIORITY_SLUGS.map((s) => blogPostsBySlug[s]).filter(Boolean)
    const hash = Array.from(locationSlug).reduce((acc, ch) => acc + ch.charCodeAt(0), 0)
    const start = hash % Math.max(1, flPool.length)
    const rotated = [...flPool.slice(start), ...flPool.slice(0, start)]
    const merged = [...direct, ...rotated.filter((p) => !direct.includes(p))]
    return merged.slice(0, 3)
  }

  const fallback = allBlogPosts.filter((p) => !direct.includes(p))
  return [...direct, ...fallback].slice(0, 3)
}
