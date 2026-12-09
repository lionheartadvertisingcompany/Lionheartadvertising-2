import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: { absolute: 'Page Not Found (404) | Lion Heart Advertising' },
  description:
    'The page you requested could not be found. Browse our Atlantic Highlands NJ service areas, AI SEO services, or contact (732) 757-4841.',
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="flex min-h-[70vh] items-center justify-center bg-background px-4 pt-28 pb-20 text-foreground">
        <div className="max-w-xl text-center">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#8c742b]">
            ERROR 404 // PAGE NOT FOUND
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-[#0504aa] sm:text-5xl">
            We couldn&apos;t find that page.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#0b3655]/85">
            The link may have moved or been updated. Explore our Atlantic Highlands, NJ &amp; Monmouth County SEO, AEO, GEO, and 24/7 AI Voice hubs below.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="rounded-full bg-[#ec7834] px-6 py-3 text-sm font-bold text-white hover:bg-[#d4621f]"
            >
              Return Home
            </Link>
            <Link
              href="/locations"
              className="rounded-full border border-[#0504aa] px-6 py-3 text-sm font-bold text-[#0504aa] hover:bg-[#0504aa] hover:text-white"
            >
              View NJ Service Areas
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
