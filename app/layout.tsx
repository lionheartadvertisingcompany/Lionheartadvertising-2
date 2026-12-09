import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Space_Grotesk, Geist_Mono } from 'next/font/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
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
  keywords: [
    'Lion Heart Advertising',
    'Atlantic Highlands NJ SEO Agency',
    'Monmouth County Digital Marketing Agency',
    'AI Marketing Agency Atlantic Highlands NJ',
    'Red Bank NJ SEO and AEO',
    'Middletown NJ Local SEO',
    'Answer Engine Optimization NJ',
    'Generative Engine Optimization Monmouth County',
    '24/7 AI Voice Receptionist NJ',
    'Missed Call Text Back New Jersey',
    'AI Marketing Agency Delray Beach FL',
  ],
  authors: [{ name: 'Lion Heart Advertising', url: `${siteUrl}/agency` }],
  creator: 'Lion Heart Advertising',
  publisher: 'Lion Heart Advertising',
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_VERIFICATION
      ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_VERIFICATION }
      : undefined,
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
        url: '/assets/og-share.jpg',
        width: 1200,
        height: 630,
        alt: 'Lion Heart Advertising — Atlantic Highlands NJ & Delray Beach FL SEO, AEO, GEO & AI Voice Agency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lion Heart Advertising | NJ AI SEO, AEO & Voice Agency',
    description:
      'Automated SEO, AEO, GEO, AIO & 24/7 AI Voice Receptionists in Atlantic Highlands, Monmouth County NJ and Delray Beach, FL.',
    images: ['/assets/og-share.jpg'],
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#ec7834',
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
      '@type': ['AdvertisingAgency', 'LocalBusiness'],
      '@id': `${siteUrl}/#agency`,
      name: 'Lion Heart Advertising',
      url: siteUrl,
      foundingDate: '2009-07-18',
      logo: `${siteUrl}/assets/logo-main.png`,
      image: {
        '@type': 'ImageObject',
        url: `${siteUrl}/assets/og-share.jpg`,
        width: 1200,
        height: 630,
        caption:
          'Lion Heart Advertising — Atlantic Highlands, NJ (07716) AI SEO, AEO, GEO & 24/7 Voice Agency',
        contentLocation: {
          '@type': 'Place',
          name: '66 West Washington Ave, Atlantic Highlands, NJ 07716',
          geo: { '@type': 'GeoCoordinates', latitude: 40.4079, longitude: -74.0343 },
        },
      },
      telephone: '+1-732-757-4841',
      priceRange: '$$',
      hasMap: 'https://www.google.com/maps?cid=16598263531711260387',
      sameAs: [
        'https://www.google.com/maps?cid=16598263531711260387',
        'https://www.google.com/maps/place/Lion+Heart+Advertising/data=!4m2!3m1!1s0x0:0xe658e0bd9ff866e3',
        'https://www.facebook.com/profile.php?id=61582604911477',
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
          geoRadius: '32187',
        },
        { '@type': 'AdministrativeArea', name: 'Monmouth County, NJ' },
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
      className={`${spaceGrotesk.variable} ${geistMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
