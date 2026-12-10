import type { ImageManifestKey } from './hero-images'

export interface IndustryFaq {
  question: string
  answer: string
}

export interface IndustrySection {
  heading: string
  paragraphs: string[]
  bullets?: string[]
  callout?: string
}

export interface IndustryData {
  slug: string
  name: string
  shortName: string
  tier: string
  badge: string
  heroImageKey: ImageManifestKey
  avgTicketRange: string
  missedCallCostNote: string
  metaTitle: string
  metaDesc: string
  h1: string
  eyebrow: string
  heroLead: string
  directAnswerSummary: string
  aiBackendAutomations: string[]
  aiPromptsTargeted: string[]
  subNiches: string[]
  sections: IndustrySection[]
  faqs: IndustryFaq[]
  featuredLocationSlugs: string[]
  relatedServiceSlugs: string[]
  relatedBlogSlugs: string[]
  relatedIndustrySlugs: string[]
}
