'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Logo } from '@/components/logo'
import Link from 'next/link'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'NJ Areas', href: '/locations' },
  { label: 'Services', href: '/services' },
  { label: 'AI Audit', href: '/#ai-audit' },
  { label: 'DIY', href: '/diy' },
  { label: 'Showcase', href: '/showcase' },
  { label: 'Q&A', href: '/qa' },
  { label: 'Blog', href: '/blog' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#0504aa]/15 bg-white/95 shadow-sm backdrop-blur-md">
      <div className="hidden border-b border-white/10 bg-[#0b3655] text-white lg:block">
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-between px-4 text-xs sm:px-6">
          <div className="flex items-center gap-6">
            <a href="tel:7327574841" className="font-medium text-white hover:text-[#dd9933]">
              (732) 757-4841
            </a>
            <span className="text-white/85">Atlantic Highlands, NJ • Delray Beach, FL</span>
          </div>
          <span className="font-mono text-[0.68rem] font-semibold uppercase tracking-wider text-[#dd9933]">
            100% Guaranteed ROI • Month-to-Month (Zero Lock-In)
          </span>
        </div>
      </div>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center" aria-label="Lion Heart Advertising Home">
          <Logo className="h-9 w-auto" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-5 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#0b3655] hover:text-[#0504aa] hover:underline decoration-[#dd9933] decoration-2 underline-offset-4"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/#ai-audit"
            className="rounded-full border border-[#0504aa]/25 bg-[#0504aa]/5 px-3.5 py-2 text-xs font-semibold text-[#0504aa] hover:bg-[#0504aa] hover:text-white"
          >
            Free AI Scanner
          </Link>
          <Link
            href="/contact"
            className="rounded-full bg-[#ec7834] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#d4621f]"
          >
            Book a Strategy Call ↗
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex size-9 items-center justify-center rounded-md border border-[#0504aa]/20 text-[#0b3655] md:hidden"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#0504aa]/15 bg-white md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1 px-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 font-mono text-sm font-semibold uppercase tracking-widest text-[#0b3655] hover:bg-[#0504aa]/5"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-[#0504aa]/10 pt-3">
              <a
                href="tel:7327574841"
                className="rounded-full bg-[#1e73be] px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                Call Now: (732) 757-4841
              </a>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="rounded-full bg-[#ec7834] px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                Book a Strategy Call ↗
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
