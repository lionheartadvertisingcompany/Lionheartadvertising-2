import { Logo } from '@/components/logo'
import Link from 'next/link'

const columns = [
  {
    heading: 'AI & Growth Services',
    links: [
      { label: 'SEO, AEO & GEO Marketing', href: '/services/digital-marketing' },
      { label: 'Next.js Web Development', href: '/services/web-development' },
      { label: 'Custom AI & App Dev', href: '/services/custom-app-development' },
      { label: 'Branding & Creative Design', href: '/services/branding-design' },
      { label: 'Digital PR & Earned Media', href: '/services/public-relations' },
    ],
  },
  {
    heading: 'Monmouth NJ Areas',
    links: [
      { label: 'Atlantic Highlands (HQ)', href: '/locations/atlantic-highlands-nj' },
      { label: 'Highlands & Sea Bright', href: '/locations/highlands-nj' },
      { label: 'Middletown Township', href: '/locations/middletown-nj' },
      { label: 'Red Bank & Rumson', href: '/locations/red-bank-nj' },
      { label: 'All 12 NJ Area Guides', href: '/locations' },
    ],
  },
  {
    heading: 'Company & Proof',
    links: [
      { label: 'Agency Story & Locations', href: '/agency' },
      { label: 'Client Case Studies', href: '/showcase' },
      { label: 'DIY Outsourcing Guides', href: '/diy' },
      { label: 'Q&A Help Center', href: '/qa' },
      { label: 'Strategy Blog', href: '/blog' },
      { label: 'Contact & Free Audit', href: '/contact' },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-[#8c742b]/30 bg-[#0b3655] pb-16 text-white md:pb-0">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center" aria-label="Lion Heart Advertising Home">
              <Logo variant="dark" className="h-14 w-auto" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
              AI-powered web ecosystems, Named Answer Engine Optimization (AEO/GEO),
              and 24/7 AI Voice &amp; Missed-Call Rescue. 100% Guaranteed ROI with
              zero lock-in contracts.
            </p>

            <address className="mt-6 space-y-2 text-xs not-italic text-white/85">
              <p>
                <strong className="text-white">NJ HQ:</strong> 66 West Washington Ave, Atlantic Highlands, NJ 07716
              </p>
              <p>
                <strong className="text-white">FL Hub:</strong> 2235 Spring Harbor Drive, Delray Beach, FL 33445
              </p>
              <p>
                <strong className="text-white">Metro Hub:</strong> 86 Bloomfield Ave, Newark, NJ 07104
              </p>
              <p className="pt-1">
                <a href="tel:7327574841" className="font-semibold text-[#dd9933] hover:underline">
                  (732) 757-4841
                </a>{' '}
                • Mon–Fri 9:00 AM – 5:00 PM EST
              </p>
            </address>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {columns.map((col) => (
              <div key={col.heading}>
                <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#dd9933]">
                  {col.heading}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="text-sm text-white/80 hover:text-[#ec7834]">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 sm:flex-row">
          <p className="font-mono text-xs uppercase tracking-widest text-white/70">
            © {new Date().getFullYear()} Lion Heart Advertising — NJ &amp; FL • 15+ Years of Proven ROI
          </p>
          <div className="flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-widest text-[#dd9933]">
            <Link href="/privacy-policy" className="text-white/75 hover:text-[#dd9933]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-white/75 hover:text-[#dd9933]">
              Terms
            </Link>
            <a href="/llms.txt" className="text-white/75 hover:text-[#dd9933]">
              llms.txt
            </a>
          </div>
        </div>
      </div>

      <a
        href="tel:7327574841"
        className="fixed inset-x-0 bottom-0 z-50 block bg-[#1e73be] py-3.5 text-center text-sm font-bold uppercase tracking-wider text-white shadow-2xl md:hidden"
      >
        Call Us Now! (732) 757-4841
      </a>
    </footer>
  )
}
