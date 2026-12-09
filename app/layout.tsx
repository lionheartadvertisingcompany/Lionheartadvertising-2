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
    default:
      'Lion Heart Advertising | Atlantic Highlands, NJ & Delray Beach, FL AI SEO, AEO, GEO & Voice Agency',
    template: '%s | Lion Heart Advertising',
  },
  description:
    'Headquartered in Atlantic Highlands, NJ (07716) serving Monmouth County, the Bayshore, and Delray Beach, FL. Lion Heart Advertising delivers human-crafted SEO, AEO, GEO, AIO, Next.js web design, and 24/7 AI Voice lead capture with month-to-month transparency.',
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
    url: siteUrl,
    title:
      'Lion Heart Advertising — Atlantic Highlands, NJ AI-First SEO, AEO, GEO & 24/7 Voice Growth Engine',
    description:
      'We guarantee you return on investment. Human-led strategy meets autonomous SEO, AEO, GEO, AIO, and 24/7 AI call rescue across Atlantic Highlands, Monmouth County NJ, and Delray Beach, FL.',
    siteName: 'Lion Heart Advertising',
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
    title: 'Lion Heart Advertising — Atlantic Highlands, NJ SEO, AEO, GEO & AI Voice Agency',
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
      description:
        'AI-powered SEO, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), AI Optimization (AIO), and 24/7 AI Voice lead capture in Atlantic Highlands, NJ and Delray Beach, FL.',
      publisher: { '@id': `${siteUrl}/#agency` },
      inLanguage: 'en-US',
    },
    {
      '@type': ['AdvertisingAgency', 'LocalBusiness'],
      '@id': `${siteUrl}/#agency`,
      name: 'Lion Heart Advertising',
      url: siteUrl,
      logo: `${siteUrl}/assets/logo-main.png`,
      image: `${siteUrl}/assets/og-share.jpg`,
      telephone: '+1-732-757-4841',
      priceRange: '$$',
      description:
        'Atlantic Highlands, New Jersey digital marketing and AI search engineering agency delivering SEO, AEO, GEO, AIO, high-speed Next.js websites, and 24/7 AI Voice & 60-second missed-call text-back systems across a 20-mile Monmouth County circumference and Delray Beach, FL.',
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
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '09:00',
          closes: '17:00',
        },
      ],
      areaServed: [
        {
          '@type': 'GeoCircle',
          geoMidpoint: {
            '@type': 'GeoCoordinates',
            latitude: 40.4079,
            longitude: -74.0343,
          },
          geoRadius: '32187',
        },
        { '@type': 'AdministrativeArea', name: 'Monmouth County, NJ' },
        { '@type': 'City', name: 'Atlantic Highlands, NJ' },
        { '@type': 'City', name: 'Delray Beach, FL' },
      ],
      department: [
        {
          '@type': 'LocalBusiness',
          name: 'Lion Heart Advertising — Delray Beach Hub',
          telephone: '+1-732-757-4841',
          address: {
            '@type': 'PostalAddress',
            streetAddress: '2235 Spring Harbor Drive',
            addressLocality: 'Delray Beach',
            addressRegion: 'FL',
            postalCode: '33445',
            addressCountry: 'US',
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: 26.4615,
            longitude: -80.0728,
          },
        },
        {
          '@type': 'LocalBusiness',
          name: 'Lion Heart Advertising — Newark Metro Office',
          telephone: '+1-732-757-4841',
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
      knowsAbout: [
        'Search Engine Optimization (SEO)',
        'Answer Engine Optimization (AEO)',
        'Generative Engine Optimization (GEO)',
        'AI Optimization (AIO)',
        'Google Business Profile Local SEO',
        '24/7 AI Voice Receptionists',
        '60-Second Missed-Call SMS Text-Back',
        'Next.js Web Development & Core Web Vitals',
      ],
      makesOffer: [
        {
          '@type': 'Offer',
          name: 'AI Voice & Local Map Pack Rescue Plan',
          price: '499.00',
          priceCurrency: 'USD',
          description:
            '24/7 Bilingual AI Voice Receptionist, under-60-second missed-call SMS text-back, and Google Business Profile Local SEO.',
        },
        {
          '@type': 'Offer',
          name: 'Autonomous SEO + AEO + GEO Growth Engine',
          price: '995.00',
          priceCurrency: 'USD',
          description:
            '100/100 Core Web Vitals Next.js architecture, ChatGPT/Perplexity/Gemini citation schema, automated On-Page SEO, and 24/7 AI call capture.',
        },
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
