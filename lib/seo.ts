import type { Metadata } from 'next'

export const SITE_URL = 'https://lionheartadvertising.com'
export const DEFAULT_OG_IMAGE = '/assets/og-share.jpg'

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
}

export function buildPageMetadata({
  path,
  title,
  description,
  type = 'website',
  image = DEFAULT_OG_IMAGE,
  imageAlt,
}: PageSeoOptions): Metadata {
  const normalizedPath = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`
  const canonicalUrl = `${SITE_URL}${normalizedPath}`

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
          url: image,
          width: 1200,
          height: 630,
          alt: imageAlt || title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  }
}
