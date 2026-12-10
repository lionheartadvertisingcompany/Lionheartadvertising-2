'use client'

import { Logo } from '@/components/logo'
import { SocialLinks } from '@/components/social-links'
import Link from 'next/link'

const columns = [
  {
    heading: 'AI & Growth Services',
    links: [
      { label: '24/7 AI Voice Receptionist', href: '/services/ai-voice-receptionist' },
      { label: 'AEO, GEO & ChatGPT Search', href: '/services/aeo-geo-ai-search' },
      { label: '12 AI Service Industries', href: '/industries' },
      { label: 'Next.js Web Development', href: '/services/web-development' },
      { label: 'All 14 Agency Services', href: '/services' },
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
    heading: 'Resources & Proof',
    links: [
      { label: 'Compare Agencies & Pricing', href: '/compare' },
      { label: 'Client Case Studies', href: '/showcase' },
      { label: '20 Strategy Blog Guides', href: '/blog' },
      { label: 'DIY Outsourcing SOPs', href: '/diy' },
      { label: 'Free Strategy Audit', href: '/contact' },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="lh-footer">
      <div className="lh-wrap py-12">
        <div className="lh-footer-grid">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center" aria-label="Lion Heart Advertising Home">
              <Logo variant="dark" className="h-12 w-auto" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
              Autonomous SEO, AEO, GEO, 100/100 Core Web Vitals Next.js web design, and 24/7 bilingual AI Voice &amp; missed-call SMS rescue. Month-to-month with 100% client ownership.
            </p>
            <address className="mt-5 space-y-1 text-xs not-italic text-white/80">
              <p><strong className="text-white">NJ HQ:</strong> 66 West Washington Ave, Atlantic Highlands, NJ 07716</p>
              <p><strong className="text-white">FL Hub:</strong> 2235 Spring Harbor Drive, Delray Beach, FL 33445</p>
              <p><strong className="text-white">Metro Hub:</strong> 86 Bloomfield Ave, Newark, NJ 07104</p>
              <p className="pt-1.5">
                <a href="tel:7327574841" className="font-bold text-[#dd9933] hover:underline">(732) 757-4841</a>{' '}
                • Mon–Fri 9:00 AM–5:00 PM EST • 24/7 AI Voice
              </p>
            </address>
            <SocialLinks variant="dark" />
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {columns.map((col) => (
              <div key={col.heading}>
                <h3 className="lh-eyebrow-gold">{col.heading}</h3>
                <ul className="mt-3.5 space-y-2">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="lh-footer-link">{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="lh-footer-bar">
          <p className="font-mono text-xs text-white/70">
            © 2026 Lion Heart Advertising • Founded 2009 • Atlantic Highlands, NJ &amp; Delray Beach, FL
          </p>
          <div className="flex flex-wrap items-center gap-4 font-mono text-xs">
            <Link href="/agency" className="lh-footer-link">Agency</Link>
            <Link href="/privacy-policy" className="lh-footer-link">Privacy</Link>
            <Link href="/terms" className="lh-footer-link">Terms</Link>
            <a href="/llms.txt" className="lh-footer-link">llms.txt</a>
            <a href="/sitemap.xml" className="lh-footer-link">sitemap.xml</a>
          </div>
        </div>
      </div>

      <div className="lh-mobile-dock">
        <div className="grid grid-cols-2 gap-2">
          <a href="tel:7327574841" className="lh-dock-call">Call (732) 757-4841</a>
          <Link href="/#ai-audit" className="lh-dock-audit">Free AI Audit ↗</Link>
        </div>
      </div>
    </footer>
  )
}
