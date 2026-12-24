import type { Metadata } from 'next'

export const SITE_URL = 'https://lionheartadvertising.com'
export const DEFAULT_OG_IMAGE = '/assets/og-share-banner.jpg'
export const DEFAULT_OG_ALT =
  'Lion Heart Advertising — Google Maps, ChatGPT & 24/7 AI Voice Agency (Atlantic Highlands, NJ & Delray Beach, FL)'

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
  const canonicalUrl = `${SITE_URL}${normalizedPath}`
  const shareImage = useCustomOgImage && image ? image : DEFAULT_OG_IMAGE
  const shareAlt = useCustomOgImage && imageAlt ? imageAlt : DEFAULT_OG_ALT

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
          width: 1200,
          height: 630,
          alt: shareAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      creator: '@peterdimaira',
      title,
      description,
      images: [shareImage],
    },
  }
}
