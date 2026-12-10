'use client'

import { useState } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { Logo } from '@/components/logo'
import Link from 'next/link'

const navLinks = [
  { label: 'Services', href: '/services' },
  { label: 'Industries', href: '/industries' },
  { label: 'Areas', href: '/locations' },
  { label: 'Blog', href: '/blog' },
  { label: 'Showcase', href: '/showcase' },
  { label: 'DIY', href: '/diy' },
  { label: 'Agency', href: '/agency' },
  { label: 'Q&A', href: '/qa' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="lh-header">
      <div className="lh-topbar">
        <div className="lh-wrap lh-topbar-in">
          <div className="flex items-center gap-5">
            <a href="tel:7327574841" className="font-semibold text-white hover:text-[#dd9933]">
              (732) 757-4841
            </a>
            <span className="text-white/75">
              66 West Washington Ave, Atlantic Highlands, NJ 07716 • Delray Beach, FL
            </span>
          </div>
          <span className="font-mono text-[0.68rem] font-semibold uppercase tracking-wider text-[#dd9933]">
            Month-to-Month • Zero Lock-In • From $499/mo
          </span>
        </div>
      </div>

      <div className="lh-wrap lh-navbar">
        <Link href="/" className="flex shrink-0 items-center" aria-label="Lion Heart Advertising Home">
          <Logo className="h-9 w-auto" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="lh-nav-link">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <Link href="/#ai-audit" className="lh-nav-scan">
            Free AI Scan
          </Link>
          <Link href="/contact" className="lh-nav-cta">
            Book Call ↗
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a href="tel:7327574841" aria-label="Call (732) 757-4841" className="lh-mob-tel">
            <Phone className="size-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="lh-mob-btn"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lh-mob-drawer">
          <nav aria-label="Mobile" className="lh-wrap flex flex-col gap-1 py-4">
            <Link href="/" onClick={() => setOpen(false)} className="lh-mob-link font-bold">
              Home
            </Link>
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="lh-mob-link">
                {l.label}
              </Link>
            ))}
            <div className="mt-3 grid grid-cols-1 gap-2 border-t border-[#071a2f]/10 pt-4 sm:grid-cols-2">
              <Link href="/#ai-audit" onClick={() => setOpen(false)} className="lh-btn-outline w-full">
                Free AI Audit
              </Link>
              <Link href="/contact" onClick={() => setOpen(false)} className="lh-btn-primary w-full">
                Book Strategy Call ↗
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
