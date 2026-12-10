'use client'

import { useEffect, useState } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { Logo } from '@/components/logo'
import Link from 'next/link'

const desktopLinks = [
  { label: 'Services', href: '/services' },
  { label: 'Industries', href: '/industries' },
  { label: 'Areas', href: '/locations' },
  { label: 'DIY Blog', href: '/blog' },
  { label: 'Showcase', href: '/showcase' },
  { label: 'Agency', href: '/agency' },
]

const mobileLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Industries', href: '/industries' },
  { label: 'Live AI Voice Demos', href: '/demos/ai-voice' },
  { label: 'NJ & FL Service Areas', href: '/locations' },
  { label: 'DIY Learning Blog', href: '/blog' },
  { label: 'DIY Step-by-Step SOPs', href: '/diy' },
  { label: 'Client Showcase', href: '/showcase' },
  { label: 'Agency & Track Record', href: '/agency' },
  { label: 'Q&A', href: '/qa' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="lh-header">
      <div className="lh-topbar">
        <div className="lh-wrap lh-topbar-in">
          <div className="flex items-center gap-5">
            <a href="tel:7327574841" className="font-semibold text-white hover:text-[#e8b84b]">
              (732) 757-4841
            </a>
            <span className="text-white/75">
              Atlantic Highlands, NJ 07716 · Delray Beach, FL 33445
            </span>
          </div>
          <span className="font-mono text-[0.7rem] font-semibold uppercase tracking-wider text-[#e8b84b]">
            Month-to-Month · Zero Lock-In · From $499/mo
          </span>
        </div>
      </div>

      <div className="lh-wrap lh-navbar">
        <Link
          href="/"
          className="flex min-h-11 min-w-11 shrink-0 items-center"
          aria-label="Lion Heart Advertising Home"
        >
          <Logo className="h-9 w-auto" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {desktopLinks.map((l) => (
            <Link key={l.href} href={l.href} className="lh-nav-link">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center lg:flex">
          <Link href="/#ai-audit" className="lh-nav-cta">
            Run Free Site Audit →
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
          <nav aria-label="Mobile" className="lh-wrap flex flex-col py-4">
            {mobileLinks.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="lh-mob-link">
                {l.label}
              </Link>
            ))}
            <div className="mt-5 flex flex-col gap-2">
              <Link href="/#ai-audit" onClick={() => setOpen(false)} className="lh-btn-primary w-full">
                Run Free Live Site Audit →
              </Link>
              <a
                href="tel:7327574841"
                onClick={() => setOpen(false)}
                className="lh-text-link justify-center"
              >
                Or call (732) 757-4841
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
