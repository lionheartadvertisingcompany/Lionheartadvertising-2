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
    default: 'Lion Heart Advertising — AI-Driven SEO, AEO, GEO & 24/7 Voice Growth Engine (NJ & FL)',
    template: '%s | Lion Heart Advertising',
  },
  description:
    'Lion Heart Advertising builds technically flawless AI-powered web ecosystems in Atlantic Highlands, NJ and Delray Beach, FL. Automate 100% of On-Page SEO, AEO, GEO, AIO, and 24/7 AI Voice & Missed-Call Rescue with 100% Guaranteed ROI.',
  keywords: [
    'Lion Heart Advertising',
    'AI Marketing Agency Delray Beach FL',
    'AI Marketing Agency Atlantic Highlands NJ',
    'Monmouth County SEO Agency',
    'AEO',
    'Answer Engine Optimization',
    'GEO',
    'Generative Engine Optimization',
    '24/7 AI Voice Receptionist',
    'Missed Call Text Back',
    'On-Page SEO',
  ],
  authors: [{ name: 'Lion Heart Advertising' }],
  creator: 'Lion Heart Advertising',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-light-32x32.png', type: 'image/png', sizes: '32x32' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    title: 'Lion Heart Advertising — AI-Driven SEO, AEO, GEO & 24/7 Voice Growth Engine',
    description:
      'We guarantee you return on investment. Technically perfect AI web ecosystems, ChatGPT/Perplexity citation engineering, and 24/7 AI call rescue in Delray Beach, FL & Atlantic Highlands, NJ.',
    siteName: 'Lion Heart Advertising',
    images: [
      {
        url: '/assets/og-share.jpg',
        width: 1200,
        height: 630,
        alt: 'Lion Heart Advertising — AI-Driven SEO, AEO, GEO & 24/7 Voice Growth Engine',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lion Heart Advertising — 100% Guaranteed ROI Marketing & AI Engine',
    description:
      'Automated SEO, AEO, GEO, AIO & 24/7 AI Voice Receptionists in Atlantic Highlands, NJ and Delray Beach, FL.',
    images: ['/assets/og-share.jpg'],
  },
  alternates: { canonical: siteUrl },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#ec7834',
}

const structuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'AdvertisingAgency',
    '@id': 'https://lionheartadvertising.com/#agency',
    name: 'Lion Heart Advertising',
    url: siteUrl,
    telephone: '+1-732-757-4841',
    priceRange: '$$',
    description:
      'Enterprise AI-powered advertising, SEO, AEO, GEO, web development, and 24/7 AI voice receptionist solutions with 100% Guaranteed ROI.',
    address: [
      {
        '@type': 'PostalAddress',
        streetAddress: '66 West Washington Ave',
        addressLocality: 'Atlantic Highlands',
        addressRegion: 'NJ',
        postalCode: '07716',
        addressCountry: 'US',
      },
      {
        '@type': 'PostalAddress',
        streetAddress: '2235 Spring Harbor Drive',
        addressLocality: 'Delray Beach',
        addressRegion: 'FL',
        postalCode: '33445',
        addressCountry: 'US',
      },
      {
        '@type': 'PostalAddress',
        streetAddress: '86 Bloomfield Ave',
        addressLocality: 'Newark',
        addressRegion: 'NJ',
        postalCode: '07104',
        addressCountry: 'US',
      },
    ],
    areaServed: [
      'Delray Beach, FL',
      'Boca Raton, FL',
      'Palm Beach County, FL',
      'Atlantic Highlands, NJ',
      'Red Bank, NJ',
      'Monmouth County, NJ',
      'New York Metro',
      'United States',
    ],
    makesOffer: [
      {
        '@type': 'Offer',
        name: 'AI Voice & Local Map Pack Rescue Plan',
        price: '499.00',
        priceCurrency: 'USD',
        description:
          '24/7 Bilingual AI Voice Receptionist, <60s Missed-Call SMS Rescue, and Google Business Profile Local SEO.',
      },
      {
        '@type': 'Offer',
        name: 'Autonomous SEO + AEO + GEO Growth Engine',
        price: '995.00',
        priceCurrency: 'USD',
        description:
          'Full 100/100 Core Web Vitals Next.js architecture, ChatGPT/Perplexity/Gemini citation schema, and automated On-Page SEO.',
      },
    ],
  },
]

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
