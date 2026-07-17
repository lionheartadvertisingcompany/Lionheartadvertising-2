import { Logo } from '@/components/logo'

const columns = [
  {
    heading: 'Platform',
    links: ['On-Page SEO', 'AEO', 'GEO', 'AIO'],
  },
  {
    heading: 'Growth',
    links: ['Link Building', 'Social Media', 'The Economics', 'Process'],
  },
  {
    heading: 'Company',
    links: ['About', 'Careers', 'Contact', 'Privacy'],
  },
]

export function SiteFooter() {
  return (
    <footer className="bg-background">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <a href="#top" className="flex items-center gap-2" aria-label="Lionheart home">
              <Logo className="size-6 text-primary" />
              <span className="text-base font-semibold tracking-tight">Lionheart</span>
            </a>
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
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-foreground/80 transition-colors hover:text-primary"
                      >
                        {link}
                      </a>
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
