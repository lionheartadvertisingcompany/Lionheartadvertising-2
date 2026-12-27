import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, Instrument_Serif, Geist_Mono } from 'next/font/google'
import { ENTITY_SAME_AS } from '@/lib/social'
import { FL_GEO_MAP, NJ_GEO_MAP } from '@/lib/geo-maps'
import { GoogleAnalytics } from '@/components/google-analytics'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  variable: '--font-instrument',
  display: 'swap',
  preload: false,
  weight: '400',
  style: ['normal', 'italic'],
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
  preload: false,
})

const siteUrl = 'https://lionheartadvertising.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Lion Heart Advertising | NJ AI SEO, AEO & Voice Agency',
    template: '%s | Lion Heart',
  },
  description:
    'Atlantic Highlands, NJ & Delray Beach, FL agency for SEO, AEO, GEO, Next.js web design, and 24/7 AI Voice lead capture starting at $499/mo.',
  authors: [
    { name: 'Peter DiMaira', url: `${siteUrl}/founder` },
    { name: 'Lion Heart Advertising', url: `${siteUrl}/about` },
  ],
  creator: 'Peter DiMaira',
  publisher: 'Lion Heart Advertising',
  alternates: {
    types: {
      'application/rss+xml': [
        { url: `${siteUrl}/rss.xml`, title: 'Lion Heart Advertising Strategy Blog RSS Feed' },
      ],
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined,
    other: {
      'msvalidate.01':
        process.env.NEXT_PUBLIC_BING_VERIFICATION || 'E7344E4DC5902C744BD70DCB0CC76F99',
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-light-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/icon-192x192.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Lion Heart Advertising',
    title: 'Lion Heart Advertising | NJ AI SEO, AEO & Voice Agency',
    description:
      'Atlantic Highlands, NJ & Delray Beach, FL agency for SEO, AEO, GEO, Next.js web design, and 24/7 AI Voice lead capture starting at $499/mo.',
    images: [
      {
        url: '/assets/og-share-banner.jpg',
        width: 1200,
        height: 630,
        alt: 'Lion Heart Advertising — Google Maps, ChatGPT & 24/7 AI Voice Agency (Atlantic Highlands, NJ & Delray Beach, FL)',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@peterdimaira',
    title: 'Lion Heart Advertising | NJ AI SEO, AEO & Voice Agency',
    description:
      'Automated SEO, AEO, GEO, AIO & 24/7 AI Voice Receptionists in Atlantic Highlands, Monmouth County NJ and Delray Beach, FL.',
    images: ['/assets/og-share-banner.jpg'],
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#071a2f',
  width: 'device-width',
  initialScale: 1,
}

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'Lion Heart Advertising',
      publisher: { '@id': `${siteUrl}/#agency` },
      inLanguage: 'en-US',
    },
    {
      '@type': 'LocalBusiness',
      additionalType: 'https://en.wikipedia.org/wiki/Advertising_agency',
      '@id': `${siteUrl}/#agency`,
      name: 'Lion Heart Advertising',
      alternateName: 'Lionheart Advertising',
      email: 'lionheartadvertisingcompany@gmail.com',
      founder: {
        '@type': 'Person',
        '@id': `${siteUrl}/founder#peter-dimaira`,
        name: 'Peter DiMaira',
        url: `${siteUrl}/founder`,
      },
      description:
        'AI-first SEO, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), Next.js web design, and 24/7 bilingual AI Voice lead capture agency serving Monmouth County NJ, South Florida, and nationwide clients since 2009.',
      url: siteUrl,
      foundingDate: '2009-07-18',
      publishingPrinciples: `${siteUrl}/editorial-standards`,
      correctionsPolicy: `${siteUrl}/editorial-standards#corrections`,
      logo: `${siteUrl}/assets/logo-main.png`,
      image: {
        '@type': 'ImageObject',
        url: `${siteUrl}/assets/og-share-banner.jpg`,
        contentUrl: `${siteUrl}/assets/og-share-banner.jpg`,
        width: 1200,
        height: 630,
        caption:
          'Lion Heart Advertising — Google Maps, ChatGPT & 24/7 AI Voice Agency (Atlantic Highlands, NJ & Delray Beach, FL)',
        creator: {
          '@type': 'Organization',
          name: 'Lion Heart Advertising',
        },
        creditText: 'Lion Heart Advertising',
        copyrightNotice: '© 2009–2026 Lion Heart Advertising',
        license: `${siteUrl}/terms#image-license`,
        acquireLicensePage: `${siteUrl}/contact`,
        contentLocation: {
          '@type': 'Place',
          name: '66 West Washington Ave, Atlantic Highlands, NJ 07716',
          geo: { '@type': 'GeoCoordinates', latitude: 40.4079, longitude: -74.0343 },
        },
      },
      telephone: '+1-732-757-4841',
      priceRange: '$$',
      hasMap: [
        'https://www.google.com/maps?cid=16598263531711260387',
        'https://www.google.com/maps?cid=10573428901201471003',
        NJ_GEO_MAP.viewerUrl,
        FL_GEO_MAP.viewerUrl,
      ],
      sameAs: ENTITY_SAME_AS,
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: '+1-732-757-4841',
          contactType: 'sales',
          areaServed: 'US',
          availableLanguage: ['English', 'Spanish'],
        },
      ],
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '09:00',
          closes: '17:00',
        },
      ],
      address: {
        '@type': 'PostalAddress',
        streetAddress: '66 West Washington Ave',
        addressLocality: 'Atlantic Highlands',
        addressRegion: 'NJ',
        postalCode: '07716',
        addressCountry: 'US',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 40.4079,
        longitude: -74.0343,
      },
      areaServed: [
        {
          '@type': 'GeoCircle',
          geoMidpoint: { '@type': 'GeoCoordinates', latitude: 40.4079, longitude: -74.0343 },
          geoRadius: '40234',
        },
        {
          '@type': 'GeoCircle',
          geoMidpoint: { '@type': 'GeoCoordinates', latitude: 26.4465, longitude: -80.0956 },
          geoRadius: '32187',
        },
        { '@type': 'AdministrativeArea', name: 'Monmouth County, NJ' },
        { '@type': 'AdministrativeArea', name: 'Middlesex County, NJ' },
        { '@type': 'AdministrativeArea', name: 'Ocean County, NJ' },
        { '@type': 'AdministrativeArea', name: 'Staten Island, NY' },
        { '@type': 'AdministrativeArea', name: 'Palm Beach County, FL' },
        { '@type': 'AdministrativeArea', name: 'Broward County, FL' },
      ],
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${instrumentSerif.variable} ${geistMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#071a2f] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
        >
          Skip to main content
        </a>
        {children}
        <GoogleAnalytics />
        {process.env.VERCEL === '1' && <Analytics />}
      </body>
    </html>
  )
}
