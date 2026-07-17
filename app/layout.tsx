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

const siteUrl = 'https://lionheart.ai'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Lionheart — AI-Driven Perfection at a Fraction of the Cost',
    template: '%s | Lionheart',
  },
  description:
    'Lionheart builds technically perfect AI-powered web ecosystems. We automate 100% of On-Page SEO, AEO, GEO, and AIO so you stop wasting budget on bloated platforms and invest only in high-impact growth.',
  keywords: [
    'AI SEO',
    'AEO',
    'Answer Engine Optimization',
    'GEO',
    'Generative Engine Optimization',
    'AIO',
    'AI Optimization',
    'On-Page SEO',
    'AI web development',
  ],
  authors: [{ name: 'Lionheart' }],
  creator: 'Lionheart',
  openGraph: {
    type: 'website',
    url: siteUrl,
    title: 'Lionheart — AI-Driven Perfection at a Fraction of the Cost',
    description:
      'Technically perfect, AI-powered web ecosystems. We automate SEO, AEO, GEO, and AIO so you keep more revenue for high-impact growth.',
    siteName: 'Lionheart',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lionheart — AI-Driven Perfection at a Fraction of the Cost',
    description:
      'Technically perfect, AI-powered web ecosystems. Automated SEO, AEO, GEO, and AIO.',
  },
  alternates: { canonical: siteUrl },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#161512',
}

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Lionheart',
  description:
    'AI-powered web ecosystems delivering technically perfect On-Page SEO, AEO, GEO, and AIO.',
  url: siteUrl,
  areaServed: 'Worldwide',
  serviceType: [
    'On-Page SEO',
    'Answer Engine Optimization (AEO)',
    'Generative Engine Optimization (GEO)',
    'AI Optimization (AIO)',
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
