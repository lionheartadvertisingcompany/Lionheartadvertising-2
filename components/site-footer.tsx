import { Logo } from '@/components/logo'
import Link from 'next/link'

const columns = [
  {
    heading: 'Services',
    links: [
      { label: 'SEO & Marketing', href: '/services/digital-marketing' },
      { label: 'Web Development', href: '/services/web-development' },
      { label: 'Branding & Design', href: '/services/branding-design' },
      { label: 'Public Relations', href: '/services/public-relations' },
    ],
  },
  {
    heading: 'DIY Outsourcing',
    links: [
      { label: 'Local SEO Guide', href: '/diy/local-seo' },
      { label: 'On-Page SEO Guide', href: '/diy/on-page' },
      { label: 'Claim Google Map', href: '/diy/claim-google-map' },
      { label: 'Clean Phone Number', href: '/diy/clean-phone-number' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'Agency Story', href: '/agency' },
      { label: 'Q&A Help center', href: '/qa' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'Articles', href: '/blog' },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="bg-background border-t border-border/60">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link href="/" className="flex items-center gap-2" aria-label="Lionheart home">
              <Logo className="size-6 text-primary" />
              <span className="text-base font-semibold tracking-tight text-foreground">Lionheart</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              AI-powered web ecosystems. Technically perfect foundations that
              let you spend smarter.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8 md:col-span-8">
            {columns.map((col) => (
              <div key={col.heading}>
                <h3 className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
                  {col.heading}
                </h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-foreground/80 transition-colors hover:text-primary"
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

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-6 sm:flex-row">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            © {new Date().getFullYear()} Lionheart — Est. 2026
          </p>
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Built AI-first. Optimized for humans.
          </p>
        </div>
      </div>
    </footer>
  )
}
