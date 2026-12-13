'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Menu, X, Phone } from 'lucide-react'
import { Logo } from '@/components/logo'
import Link from 'next/link'

const desktopAfterAboutLinks = [
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/showcase' },
  { label: 'Industries', href: '/industries' },
  { label: 'Areas', href: '/locations' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

const aboutSubLinks = [
  { label: 'About Lion Heart', sub: 'Agency overview, NJ & FL hubs', href: '/about' },
  { label: 'Founder: Peter DiMaira', sub: 'Chief Growth Architect', href: '/founder' },
]

const mobileLinks: Array<{ label: string; href: string; isSub?: boolean }> = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Founder: Peter DiMaira', href: '/founder', isSub: true },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/showcase' },
  { label: 'Industries', href: '/industries' },
  { label: 'Live AI Voice Demos', href: '/demos/ai-voice' },
  { label: 'NJ & FL Service Areas', href: '/locations' },
  { label: 'DIY Learning Blog', href: '/blog' },
  { label: 'DIY Step-by-Step SOPs', href: '/diy' },
  { label: 'Q&A', href: '/qa' },
  { label: 'Contact Us', href: '/contact' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)
  const aboutRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    setAboutOpen(false)
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!aboutOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAboutOpen(false)
    }
    const onPointerDown = (e: MouseEvent) => {
      if (aboutRef.current && !aboutRef.current.contains(e.target as Node)) {
        setAboutOpen(false)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onPointerDown)
    }
  }, [aboutOpen])

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)

  const isAboutSection = isActive('/about') || isActive('/founder')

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
          <Logo className="h-13 w-auto sm:h-14" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-3.5 xl:gap-5 lg:flex">
          <Link
            href="/"
            aria-current={isActive('/') ? 'page' : undefined}
            className={isActive('/') ? 'lh-nav-link lh-nav-active' : 'lh-nav-link'}
          >
            Home
          </Link>

          <div
            ref={aboutRef}
            className="lh-nav-group"
            onMouseEnter={() => setAboutOpen(true)}
            onMouseLeave={() => setAboutOpen(false)}
            onFocus={() => setAboutOpen(true)}
            onBlur={(e) => {
              if (!aboutRef.current?.contains(e.relatedTarget as Node)) {
                setAboutOpen(false)
              }
            }}
          >
            <Link
              href="/about"
              aria-current={pathname === '/about' ? 'page' : undefined}
              aria-haspopup="menu"
              aria-expanded={aboutOpen}
              className={isAboutSection ? 'lh-nav-link lh-nav-active gap-1' : 'lh-nav-link gap-1'}
            >
              <span>About Us</span>
              <span
                aria-hidden="true"
                className={
                  aboutOpen
                    ? 'inline-block rotate-180 text-[0.75em] text-[#0504aa] transition-transform'
                    : 'inline-block text-[0.75em] text-[#4a6075] transition-transform'
                }
              >
                ▾
              </span>
            </Link>

            {aboutOpen && (
              <div className="lh-nav-dropdown" role="menu" aria-label="About Us submenu">
                <div className="lh-nav-drop-panel">
                  {aboutSubLinks.map((item) => {
                    const active = isActive(item.href)
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        role="menuitem"
                        aria-current={active ? 'page' : undefined}
                        onClick={() => setAboutOpen(false)}
                        className={active ? 'lh-nav-drop-link bg-[#faf8f4] text-[#0504aa]' : 'lh-nav-drop-link'}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-[0.7rem] font-normal text-[#4a6075]">
                          {item.sub}
                        </span>
                      </Link>
                    )
                  })}
                </div>
              </div>
            )}
          </div>

          {desktopAfterAboutLinks.map((l) => {
            const active = isActive(l.href)
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? 'page' : undefined}
                className={active ? 'lh-nav-link lh-nav-active' : 'lh-nav-link'}
              >
                {l.label}
              </Link>
            )
          })}
        </nav>

        <div className="hidden items-center lg:flex">
          <Link href="/#ai-audit" className="lh-nav-cta">
            Run Free Site Audit →
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/"
            aria-current={pathname === '/' ? 'page' : undefined}
            className={pathname === '/' ? 'lh-mob-home text-[#0504aa]' : 'lh-mob-home'}
          >
            Home
          </Link>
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
            {mobileLinks.map((l) => {
              const active = isActive(l.href)
              const baseClass = l.isSub ? 'lh-mob-sublink' : 'lh-mob-link'
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                  className={active ? `${baseClass} font-bold text-[#0504aa]` : baseClass}
                >
                  {l.label}
                </Link>
              )
            })}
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
