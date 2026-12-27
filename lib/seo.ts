import type { Metadata } from 'next'
import ogCardsData from '@/lib/og-cards.json'

export const SITE_URL = 'https://lionheartadvertising.com'
export const DEFAULT_OG_IMAGE = '/images/og/home.jpg'
export const DEFAULT_OG_ALT =
  'Lion Heart Advertising — Google Maps, ChatGPT & 24/7 AI Voice Agency (Atlantic Highlands, NJ & Delray Beach, FL)'

interface OgCardEntry {
  path: string
  width: number
  height: number
  alt: string
}

const OG_CARDS = ogCardsData as Record<string, OgCardEntry>

export function buildSpeakableSchema(
  cssSelectors: string[] = ['h1', '.lh-prose p:first-of-type', '.lh-prose blockquote'],
) {
  return {
    '@type': 'SpeakableSpecification',
    cssSelector: cssSelectors,
  }
}

interface PageSeoOptions {
  path: string
  title: string
  description: string
  type?: 'website' | 'article'
  image?: string
  imageAlt?: string
  useCustomOgImage?: boolean
}

export function buildPageMetadata({
  path,
  title,
  description,
  type = 'website',
  image,
  imageAlt,
  useCustomOgImage = false,
}: PageSeoOptions): Metadata {
  const normalizedPath = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`
  const routeKey = normalizedPath || '/'
  const canonicalUrl = `${SITE_URL}${normalizedPath}`
  const generatedCard = OG_CARDS[routeKey]
  const shareImage =
    useCustomOgImage && image
      ? image
      : generatedCard?.path || image || DEFAULT_OG_IMAGE
  const shareWidth = useCustomOgImage && image ? 1280 : generatedCard?.width || 1200
  const shareHeight = useCustomOgImage && image ? 720 : generatedCard?.height || 630
  const shareAlt =
    useCustomOgImage && imageAlt
      ? imageAlt
      : generatedCard?.alt || imageAlt || `${title} — Lion Heart Advertising`

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: canonicalUrl,
      types: {
        'application/rss+xml': [
          { url: `${SITE_URL}/rss.xml`, title: 'Lion Heart Advertising Strategy Blog RSS Feed' },
        ],
      },
    },
    openGraph: {
      type,
      locale: 'en_US',
      url: canonicalUrl,
      siteName: 'Lion Heart Advertising',
      title,
      description,
      images: [
        {
          url: shareImage,
          width: shareWidth,
          height: shareHeight,
          alt: shareAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      creator: '@peterdimaira',
      title,
      description,
      images: [
        {
          url: shareImage,
          alt: shareAlt,
        },
      ],
    },
  }
}
