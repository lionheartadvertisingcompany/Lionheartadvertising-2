import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, Instrument_Serif, Geist_Mono } from 'next/font/google'
import { ENTITY_SAME_AS } from '@/lib/social'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
  weight: ['400', '600', '700', '800'],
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
      '@type': ['AdvertisingAgency', 'LocalBusiness'],
      '@id': `${siteUrl}/#agency`,
      name: 'Lion Heart Advertising',
      description:
        'AI-first SEO, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), Next.js web design, and 24/7 bilingual AI Voice lead capture agency serving Monmouth County NJ, South Florida, and nationwide clients since 2009.',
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
        creator: { '@id': `${siteUrl}/#agency` },
        creditText: 'Lion Heart Advertising',
        copyrightNotice: '© Lion Heart Advertising',
        acquireLicensePage: `${siteUrl}/contact`,
        contentLocation: {
          '@type': 'Place',
          name: '66 West Washington Ave, Atlantic Highlands, NJ 07716',
          geo: { '@type': 'GeoCoordinates', latitude: 40.4079, longitude: -74.0343 },
        },
      },
      telephone: '+1-732-757-4841',
      priceRange: '$$',
      hasMap: 'https://www.google.com/maps?cid=16598263531711260387',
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
      department: [
        {
          '@type': 'LocalBusiness',
          '@id': `${siteUrl}/#delray-hub`,
          name: 'Lion Heart Advertising — Delray Beach Hub',
          description:
            'South Florida SEO, AEO, GEO, Next.js web design, and 24/7 bilingual AI Voice hub serving Palm Beach and North Broward Counties.',
          telephone: '+1-732-757-4841',
          priceRange: '$$',
          openingHoursSpecification: [
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
              opens: '09:00',
              closes: '17:00',
            },
          ],
          contactPoint: {
            '@type': 'ContactPoint',
            telephone: '+1-732-757-4841',
            contactType: 'sales',
            areaServed: 'US',
            availableLanguage: ['English', 'Spanish'],
          },
          geo: { '@type': 'GeoCoordinates', latitude: 26.4465, longitude: -80.0956 },
          address: {
            '@type': 'PostalAddress',
            streetAddress: '2235 Spring Harbor Drive',
            addressLocality: 'Delray Beach',
            addressRegion: 'FL',
            postalCode: '33445',
            addressCountry: 'US',
          },
        },
        {
          '@type': 'LocalBusiness',
          '@id': `${siteUrl}/#newark-hub`,
          name: 'Lion Heart Advertising — Newark Metro Office',
          description:
            'Northern New Jersey metro office supporting B2B SEO, AEO, GEO, and AI voice automation.',
          telephone: '+1-732-757-4841',
          priceRange: '$$',
          openingHoursSpecification: [
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
              opens: '09:00',
              closes: '17:00',
            },
          ],
          contactPoint: {
            '@type': 'ContactPoint',
            telephone: '+1-732-757-4841',
            contactType: 'sales',
            areaServed: 'US',
            availableLanguage: ['English', 'Spanish'],
          },
          address: {
            '@type': 'PostalAddress',
            streetAddress: '86 Bloomfield Ave',
            addressLocality: 'Newark',
            addressRegion: 'NJ',
            postalCode: '07104',
            addressCountry: 'US',
          },
        },
      ],
      makesOffer: [
        { '@type': 'Offer', name: 'AI Voice & Local Map Pack Rescue Plan', price: '499.00', priceCurrency: 'USD' },
        { '@type': 'Offer', name: 'Autonomous SEO + AEO + GEO Growth Engine', price: '995.00', priceCurrency: 'USD' },
        { '@type': 'Offer', name: '14-Day Next.js + AEO Launch Sprint (One-Time Build)', price: '1995.00', priceCurrency: 'USD' },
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
      <body className="font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#071a2f] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
        {process.env.VERCEL === '1' && <Analytics />}
      </body>
    </html>
  )
}
