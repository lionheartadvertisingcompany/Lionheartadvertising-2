import { Logo } from '@/components/logo'
import { Phone, MapPin, Clock } from 'lucide-react'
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
    heading: 'DIY Outsourcing',
    links: [
      { label: 'Local SEO Guide', href: '/diy/local-seo' },
      { label: 'On-Page SEO Guide', href: '/diy/on-page' },
      { label: 'Claim Google Map Pack', href: '/diy/claim-google-map' },
      { label: 'Clean Phone Number', href: '/diy/clean-phone-number' },
      { label: 'B2B Lead Generation', href: '/diy/lead-generation' },
    ],
  },
  {
    heading: 'Company & Proof',
    links: [
      { label: 'Agency Story & Locations', href: '/agency' },
      { label: 'Client Case Studies', href: '/showcase' },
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
              <Logo className="h-10 w-auto brightness-110" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
              AI-powered web ecosystems, Named Answer Engine Optimization (AEO/GEO),
              and 24/7 AI Voice &amp; Missed-Call Rescue. 100% Guaranteed ROI with
              zero lock-in contracts.
            </p>

            <div className="mt-6 space-y-2.5 text-xs text-white/85">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-[#dd9933]" />
                <span>
                  <strong className="text-white">NJ HQ:</strong> 66 West Washington Ave, Atlantic Highlands, NJ 07716
                </span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-[#dd9933]" />
                <span>
                  <strong className="text-white">FL Hub:</strong> 2235 Spring Harbor Drive, Delray Beach, FL 33445
                </span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-[#dd9933]" />
                <span>
                  <strong className="text-white">Metro Hub:</strong> 86 Bloomfield Ave, Newark, NJ 07104
                </span>
              </div>
              <div className="flex items-center gap-4 pt-1">
                <a
                  href="tel:7327574841"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#dd9933] hover:underline"
                >
                  <Phone className="size-3.5 text-[#ec7834]" />
                  (732) 757-4841
                </a>
                <span className="inline-flex items-center gap-1.5 text-white/75">
                  <Clock className="size-3.5 text-[#3993d5]" />
                  Mon–Fri 9:00 AM – 5:00 PM
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {columns.map((col) => (
              <div key={col.heading}>
                <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#dd9933]">
                  {col.heading}
                </h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-white/80 transition-colors hover:text-[#ec7834]"
                      >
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
          <p className="font-mono text-xs uppercase tracking-widest text-[#dd9933]">
            Built AI-First • 100% Guaranteed ROI
          </p>
        </div>
      </div>

      {/* Live Site Mobile Sticky Call Now Bar (#1e73be) */}
      <a
        href="tel:7327574841"
        className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-center gap-2 bg-[#1e73be] py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-2xl md:hidden"
      >
        <Phone className="size-4 text-[#dd9933]" />
        Call Us Now! (732) 757-4841
      </a>
    </footer>
  )
}
