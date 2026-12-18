'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Logo } from '@/components/logo'
import { SocialLinks } from '@/components/social-links'
import Link from 'next/link'

const columns = [
  {
    heading: 'AI & Growth Services',
    links: [
      { label: '24/7 AI Voice Receptionist', href: '/services/ai-voice-receptionist' },
      { label: 'AEO, GEO & ChatGPT Search', href: '/services/aeo-geo-ai-search' },
      { label: '23 AI Service Industries', href: '/industries' },
      { label: 'Next.js Web Development', href: '/services/web-development' },
      { label: 'All 20 Agency Services', href: '/services' },
    ],
  },
  {
    heading: 'NJ & FL Service Areas',
    links: [
      { label: 'Atlantic Highlands (NJ HQ)', href: '/locations/atlantic-highlands-nj' },
      { label: 'Red Bank & Monmouth NJ', href: '/locations/red-bank-nj' },
      { label: 'Delray Beach (FL Hub)', href: '/locations/delray-beach-fl' },
      { label: 'Boca Raton & Boynton FL', href: '/locations/boca-raton-fl' },
      { label: 'All 32 NJ & FL Area Guides', href: '/locations' },
    ],
  },
  {
    heading: 'DIY Library & Proof',
    links: [
      { label: 'DIY Learning Blog (55 Guides)', href: '/blog' },
      { label: '2027 NJ/FL AI SEO Benchmark', href: '/reports/2027-nj-fl-local-ai-seo-benchmark' },
      { label: 'Free llms.txt & Schema Checker', href: '/tools/llms-txt-schema-checker' },
      { label: 'SEO vs. PPC ROI Calculator', href: '/tools/seo-vs-ppc-roi-calculator' },
      { label: 'Live AI Voice Demos', href: '/demos/ai-voice' },
      { label: 'Client Case Studies', href: '/showcase' },
      { label: 'Compare Us & DIY SOPs', href: '/compare' },
    ],
  },
]

export function SiteFooter() {
  const pathname = usePathname()
  const [showDock, setShowDock] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowDock(window.scrollY > 440)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const hideDockOnPage = pathname === '/contact'

  return (
    <>
      <footer className="lh-footer pb-20 lg:pb-0">
        <div className="lh-wrap py-12 lg:py-16">
          <div className="lh-footer-grid">
            <div className="lg:col-span-5">
              <Link
                href="/"
                className="inline-flex min-h-11 items-center"
                aria-label="Lion Heart Advertising Home"
              >
                <Logo variant="dark" className="h-20 w-auto" />
              </Link>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/82">
                Local SEO, ChatGPT &amp; AI search optimization, fast Next.js websites, and 24/7 bilingual AI phone answering: month-to-month with 100% client ownership.
              </p>
              <address className="mt-5 space-y-1.5 text-sm not-italic text-white/82">
                <p>
                  <strong className="text-white">NJ HQ:</strong> 66 West Washington Ave, Atlantic Highlands, NJ 07716
                </p>
                <p>
                  <strong className="text-white">FL Hub:</strong> 2235 Spring Harbor Drive, Delray Beach, FL 33445
                </p>
                <p>
                  <strong className="text-white">Metro Office:</strong> 86 Bloomfield Ave, Newark, NJ 07104
                </p>
                <p className="pt-1">
                  <a
                    href="tel:7327574841"
                    className="inline-flex min-h-11 items-center font-bold text-[#e8b84b] underline decoration-[#e8b84b]/60 underline-offset-4 hover:text-white"
                  >
                    (732) 757-4841
                  </a>{' '}
                  <span className="text-xs text-white/75">· Mon–Fri 9–5 EST · 24/7 AI Voice</span>
                </p>
              </address>
              <SocialLinks variant="dark" />
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-7">
              {columns.map((col) => (
                <div key={col.heading}>
                  <h3 className="lh-eyebrow-gold">{col.heading}</h3>
                  <ul className="mt-3 space-y-0.5">
                    {col.links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} className="lh-footer-link">
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="lh-footer-bar">
            <p className="font-mono text-xs text-white/75">
              © 2026 Lion Heart Advertising · Founded 2009 · Atlantic Highlands, NJ &amp; Delray Beach, FL
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-xs">
              <Link href="/about" className="lh-footer-link whitespace-nowrap">
                About
              </Link>
              <Link href="/founder" className="lh-footer-link whitespace-nowrap">
                Founder
              </Link>
              <Link href="/editorial-standards" className="lh-footer-link whitespace-nowrap">
                Standards
              </Link>
              <Link href="/qa" className="lh-footer-link whitespace-nowrap">
                Q&amp;A
              </Link>
              <Link href="/contact" className="lh-footer-link whitespace-nowrap">
                Contact
              </Link>
              <Link href="/privacy-policy" className="lh-footer-link whitespace-nowrap">
                Privacy
              </Link>
              <Link href="/terms" className="lh-footer-link whitespace-nowrap">
                Terms
              </Link>
              <a href="/llms.txt" className="lh-footer-link whitespace-nowrap">
                llms.txt
              </a>
              <a href="/sitemap.xml" className="lh-footer-link whitespace-nowrap">
                sitemap.xml
              </a>
            </div>
          </div>
        </div>
      </footer>

      {showDock && !hideDockOnPage && (
        <div className="lh-mobile-dock" role="region" aria-label="Quick contact actions">
          <a href="tel:7327574841" className="lh-dock-call">
            Call (732) 757-4841
          </a>
          <Link href="/contact?plan=free-audit" className="lh-dock-audit">
            Free Site Audit →
          </Link>
        </div>
      )}
    </>
  )
}
