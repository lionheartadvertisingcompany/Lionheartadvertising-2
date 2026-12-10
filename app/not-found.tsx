import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: { absolute: 'Page Not Found (404) | Lion Heart Advertising' },
  description:
    'The page you requested could not be found. Browse our Atlantic Highlands NJ service areas, AI SEO services, strategy blog, or call (732) 757-4841.',
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <main id="main-content" className="flex min-h-screen flex-col items-center justify-center bg-white px-4 py-20 text-center">
      <div className="max-w-xl">
        <p className="lh-eyebrow">ERROR 404 // PAGE NOT FOUND</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#071a2f] sm:text-5xl">
          We couldn&apos;t find that page.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#3f5368]">
          That link may have moved or been updated. Explore Lion Heart Advertising&apos;s Atlantic Highlands, NJ &amp; Monmouth County SEO, AEO, GEO, 24/7 AI Voice services, and 20 strategy blog guides below.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="lh-btn-primary">
            Return Home
          </Link>
          <Link href="/services" className="lh-btn-outline">
            10 Services
          </Link>
          <Link href="/blog" className="lh-btn-navy">
            20 Strategy Guides
          </Link>
        </div>
        <p className="mt-8 text-xs text-[#3f5368]">
          Lion Heart Advertising • 66 West Washington Ave, Atlantic Highlands, NJ 07716 •{' '}
          <a href="tel:7327574841" className="font-bold text-[#0504aa] underline">
            (732) 757-4841
          </a>
        </p>
      </div>
    </main>
  )
}
