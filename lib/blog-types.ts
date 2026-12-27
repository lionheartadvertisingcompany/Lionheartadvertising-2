import type { ImageManifestKey } from './hero-images'

export interface BlogSection {
  heading: string
  paragraphs: string[]
  bullets?: string[]
  callout?: string
  table?: {
    headers: string[]
    rows: string[][]
  }
}

export interface BlogFaq {
  question: string
  answer: string
}

export interface BlogCompanionVideo {
  title: string
  description: string
  videoUrl: string
  posterUrl: string
  durationIso: string
  durationLabel: string
  keyTakeaways?: string[]
}

export interface BlogPost {
  slug: string
  imageKey: ImageManifestKey
  title: string
  metaTitle: string
  metaDesc: string
  category: string
  serviceSlug: string
  serviceLabel: string
  secondaryServiceSlug: string
  secondaryServiceLabel: string
  datePublished: string
  dateModified?: string
  dateDisplay: string
  readingTime: string
  author: string
  excerpt: string
  directAnswer: string
  sections: BlogSection[]
  faqs: BlogFaq[]
  relatedBlogSlugs: string[]
  relatedLocationSlugs: string[]
  relatedDiySlug: string
  industrySlug?: string
  citations?: string[]
  pinterestPinPath?: string
  pinterestPinAlt?: string
  pinterestSummary?: string
  companionVideo?: BlogCompanionVideo
}
