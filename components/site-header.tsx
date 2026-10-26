'use client'

import { useState } from 'react'
import { Menu, X, ArrowUpRight, Phone, MapPin, ShieldCheck, Radar } from 'lucide-react'
import { Logo } from '@/components/logo'
import { cn } from '@/lib/utils'
import Link from 'next/link'

const navLinks = [
  { label: 'Home', href: '/' },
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
      {/* Live Site Heritage Top Bar (Royal Navy + Gold + Tangerine) */}
      <div className="hidden border-b border-white/10 bg-[#0b3655] text-white lg:block">
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-between px-4 text-xs sm:px-6">
          <div className="flex items-center gap-6">
            <a
              href="tel:7327574841"
              className="inline-flex items-center gap-1.5 font-medium text-white transition-colors hover:text-[#dd9933]"
            >
              <Phone className="size-3.5 text-[#dd9933]" />
              <span>(732) 757-4841</span>
            </a>
            <span className="inline-flex items-center gap-1.5 text-white/85">
              <MapPin className="size-3.5 text-[#dd9933]" />
              <span>Atlantic Highlands, NJ • Delray Beach, FL</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] uppercase tracking-wider text-[#dd9933] font-semibold">
              <ShieldCheck className="size-3.5 text-[#ec7834]" />
              100% Guaranteed ROI • Month-to-Month (Zero Lock-In)
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center" aria-label="Lion Heart Advertising Home">
          <Logo className="h-9 w-auto" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative py-1 font-mono text-xs font-semibold uppercase tracking-widest text-[#0b3655] transition-colors hover:text-[#0504aa]"
            >
              {link.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-[#dd9933] transition-transform duration-200 group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <Link
            href="/#ai-audit"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#0504aa]/25 bg-[#0504aa]/5 px-3.5 py-2 text-xs font-semibold text-[#0504aa] transition-colors hover:bg-[#0504aa] hover:text-white"
          >
            <Radar className="size-3.5 text-[#ec7834]" />
            Free AI Scanner
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#ec7834] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#d4621f] hover:shadow"
          >
            Book a Strategy Call
            <ArrowUpRight className="size-4" />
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

      {/* Mobile Dropdown */}
      <div
        className={cn(
          'overflow-hidden border-t border-[#0504aa]/15 bg-white md:hidden transition-all',
          open ? 'max-h-[480px]' : 'max-h-0 border-t-0',
        )}
      >
        <nav aria-label="Mobile" className="flex flex-col gap-1 px-4 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-2 font-mono text-sm font-semibold uppercase tracking-widest text-[#0b3655] hover:bg-[#0504aa]/5 hover:text-[#0504aa]"
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-3 flex flex-col gap-2 border-t border-[#0504aa]/10 pt-3">
            <a
              href="tel:7327574841"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1e73be] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Phone className="size-4" />
              Call Now: (732) 757-4841
            </a>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#ec7834] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Book a Strategy Call
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}
