'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Menu, X, Phone } from 'lucide-react'
import { Logo } from '@/components/logo'
import Link from 'next/link'

const desktopAfterIndustriesLinks = [
  { label: 'Areas', href: '/locations' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

const aboutSubLinks = [
  { label: 'About Lion Heart', sub: 'Agency overview, NJ & FL hubs', href: '/about' },
  { label: 'Founder: Peter DiMaira', sub: 'Chief Growth Architect', href: '/founder' },
]

interface MegaNavGroup {
  heading: string
  items: Array<{ label: string; sub: string; href: string }>
}

const serviceNavGroups: MegaNavGroup[] = [
  {
    heading: 'AI Voice & Lead Capture',
    items: [
      { label: '24/7 AI Voice & Call Rescue', sub: 'Bilingual EN/ES · From $499/mo', href: '/services/ai-voice-receptionist' },
      { label: 'Unified AI Omnichannel Inbox', sub: 'SMS, chat & DM reply in <30s', href: '/services/ai-omnichannel-inbox' },
      { label: 'AI Appointment Confirmation', sub: 'Automated reminders & backfill', href: '/services/ai-appointment-confirmation-no-show' },
      { label: 'AI Call Scoring & Coaching', sub: 'Front-desk booking scorecards', href: '/services/ai-call-scoring-sales-coaching' },
      { label: 'CRM & Dispatch Integrations', sub: 'GHL, n8n, ServiceTitan & Jobber', href: '/services/crm-dispatch-ai-integrations' },
    ],
  },
  {
    heading: 'SEO, AEO & Local Maps',
    items: [
      { label: 'AEO, GEO & ChatGPT Citations', sub: 'JSON-LD & llms.txt · From $995/mo', href: '/services/aeo-geo-ai-search' },
      { label: 'Local Digital Marketing', sub: 'Full-funnel SEO, SEM & Map Pack', href: '/services/digital-marketing' },
      { label: 'Geo-EXIF GBP Velocity Engine', sub: 'Weekly posts & GPS job photos', href: '/services/geo-exif-gbp-velocity' },
      { label: 'Google Local Services Ads', sub: 'LSA verification & spam credits', href: '/services/google-lsa-management' },
      { label: 'Reputation & 5-Star Reviews', sub: 'Automated review velocity moat', href: '/services/reputation-review-management' },
    ],
  },
  {
    heading: 'Web, Apps & Retention',
    items: [
      { label: 'Web Development & CRO', sub: '100/100 CWV Next.js architecture', href: '/services/web-development' },
      { label: 'Custom Apps & AI Employees', sub: 'Portals, APIs & quote calculators', href: '/services/custom-app-development' },
      { label: 'Strategy & Closed-Loop GA4', sub: 'CPL, CAC & revenue attribution', href: '/services/strategy-analytics' },
      { label: 'Email, SMS & Reactivation', sub: 'Revive dormant past estimates', href: '/services/email-sms-retention' },
      { label: 'Bilingual & Hispanic Marketing', sub: 'Native English & Spanish growth', href: '/services/bilingual-hispanic-marketing' },
    ],
  },
  {
    heading: 'Brand, PR & Media',
    items: [
      { label: 'Creative Design & Branding', sub: 'Logos, style guides & rebrands', href: '/services/branding-design' },
      { label: 'Public Relations & Digital PR', sub: 'AP syndication & earned links', href: '/services/public-relations' },
      { label: 'Human-Voice Content Creation', sub: 'Long-form E-E-A-T topic clusters', href: '/services/content-creation' },
      { label: 'Commercial Video Production', sub: 'Ads, Shorts & VideoObject SEO', href: '/services/video-production' },
      { label: 'Social Media & Paid Social', sub: 'Meta, LinkedIn & short-form Reels', href: '/services/social-media-marketing' },
    ],
  },
]

const industryNavGroups: MegaNavGroup[] = [
  {
    heading: 'Emergency & Core Trades',
    items: [
      { label: 'Roofing & Storm Restoration', sub: 'Storm AI · Map Pack · Calculators', href: '/industries/roofing-storm-restoration' },
      { label: 'HVAC, AC & Heating', sub: '2 AM dispatch · Tune-up SMS', href: '/industries/hvac-air-conditioning' },
      { label: 'Plumbing, Drain & Septic', sub: 'Ring-two burst-pipe · LSA', href: '/industries/plumbing-drain-septic' },
      { label: 'Electrical, Generators & Solar', sub: '200A panels · EV · Generac', href: '/industries/electrical-generators-solar' },
      { label: 'Water, Fire & Mold Restoration', sub: 'Direct calls · Escape TPAs', href: '/industries/water-fire-mold-restoration' },
      { label: 'Appliance Repair & Locksmiths', sub: 'Sub-Zero · 24/7 lockout AI', href: '/industries/appliance-repair-locksmith-restoration' },
    ],
  },
  {
    heading: 'Exterior & Property',
    items: [
      { label: 'Remodeling, Windows & Pools', sub: '$50K+ coastal hubs · Fast UX', href: '/industries/remodeling-impact-windows-pools' },
      { label: 'Pest Control & Wildlife', sub: '10-mi route density · Plans', href: '/industries/pest-control-wildlife' },
      { label: 'Tree Service & Landscaping', sub: '30s SMS yard-photo quotes', href: '/industries/tree-service-estate-landscaping' },
      { label: 'Garage Doors & Smart Gates', sub: 'LSA spam defense · Springs', href: '/industries/garage-doors-gate-automation' },
      { label: 'Concrete, Pavers & Epoxy', sub: 'Geo-EXIF galleries · Sq-ft SMS', href: '/industries/concrete-pavers-epoxy-flooring' },
      { label: 'Fencing, Pool Screens & Gutters', sub: 'HOA follow-up · Lanai SEO', href: '/industries/fencing-screen-enclosures-gutters' },
    ],
  },
  {
    heading: 'Healthcare, Legal & Care',
    items: [
      { label: 'Dental, Implants & Ortho', sub: 'EN/ES booking · Waitlist AI', href: '/industries/dental-orthodontics' },
      { label: 'Med-Spas & Dermatology', sub: 'IG/DM concierge · 90-day SMS', href: '/industries/med-spa-aesthetics-dermatology' },
      { label: 'Medical, Chiro, PT & Vet', sub: 'Zero phone trees · Symptom SEO', href: '/industries/medical-chiropractic-wellness' },
      { label: 'Law Firms & Legal Intake', sub: 'EN/ES intake · ChatGPT GEO', href: '/industries/law-firms-legal-intake' },
      { label: 'In-Home Senior Care', sub: 'Direct private-pay · No brokers', href: '/industries/home-care-senior-living' },
      { label: 'Funeral Homes & Cremation', sub: 'Calm 24/7 care · Honest FAQs', href: '/industries/funeral-homes-cremation' },
    ],
  },
  {
    heading: 'Commercial, Luxury & B2B',
    items: [
      { label: 'Moving, Junk & Dumpsters', sub: '25-mi city SEO · Granot CRM', href: '/industries/moving-junk-removal-dumpsters' },
      { label: 'Real Estate & Hospitality', sub: 'Custom CRMs · Bilingual GBP', href: '/industries/real-estate-commercial-hospitality' },
      { label: 'Marine, Yacht & Luxury Auto', sub: 'Marina SEO · PPF & detailing', href: '/industries/marine-yacht-auto-services' },
      { label: 'Insurance, CPAs & Wealth', sub: 'YMYL E-E-A-T · Named GEO', href: '/industries/insurance-cpa-financial-advisors' },
      { label: 'Commercial HVAC, Fire & IT', sub: 'Annual B2B SLAs · Dispatch', href: '/industries/commercial-refrigeration-fire-security' },
    ],
  },
]

const mobileAfterIndustriesLinks: Array<{ label: string; href: string }> = [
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
  const [servicesOpen, setServicesOpen] = useState(false)
  const [industriesOpen, setIndustriesOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const [mobileIndustriesOpen, setMobileIndustriesOpen] = useState(false)
  const aboutRef = useRef<HTMLDivElement>(null)
  const servicesRef = useRef<HTMLDivElement>(null)
  const industriesRef = useRef<HTMLDivElement>(null)
  const servicesCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const industriesCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pathname = usePathname()

  const cancelServicesClose = () => {
    if (servicesCloseTimer.current) {
      clearTimeout(servicesCloseTimer.current)
      servicesCloseTimer.current = null
    }
  }

  const scheduleServicesClose = () => {
    cancelServicesClose()
    servicesCloseTimer.current = setTimeout(() => {
      setServicesOpen(false)
    }, 280)
  }

  const cancelIndustriesClose = () => {
    if (industriesCloseTimer.current) {
      clearTimeout(industriesCloseTimer.current)
      industriesCloseTimer.current = null
    }
  }

  const scheduleIndustriesClose = () => {
    cancelIndustriesClose()
    industriesCloseTimer.current = setTimeout(() => {
      setIndustriesOpen(false)
    }, 280)
  }

  useEffect(() => {
    return () => {
      cancelServicesClose()
      cancelIndustriesClose()
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    setAboutOpen(false)
    setServicesOpen(false)
    setIndustriesOpen(false)
    setMobileServicesOpen(false)
    setMobileIndustriesOpen(false)
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!aboutOpen && !servicesOpen && !industriesOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAboutOpen(false)
        setServicesOpen(false)
        setIndustriesOpen(false)
      }
    }
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node
      if (aboutOpen && aboutRef.current && !aboutRef.current.contains(target)) {
        setAboutOpen(false)
      }
      if (servicesOpen && servicesRef.current && !servicesRef.current.contains(target)) {
        setServicesOpen(false)
      }
      if (industriesOpen && industriesRef.current && !industriesRef.current.contains(target)) {
        setIndustriesOpen(false)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onPointerDown)
    }
  }, [aboutOpen, servicesOpen, industriesOpen])

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)

  const isAboutSection = isActive('/about') || isActive('/founder')
  const isServicesSection = isActive('/services')
  const isIndustriesSection = isActive('/industries')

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

        <nav aria-label="Primary" className="hidden items-center self-stretch gap-3.5 xl:gap-5 lg:flex">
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
            onMouseEnter={() => {
              cancelServicesClose()
              cancelIndustriesClose()
              setServicesOpen(false)
              setIndustriesOpen(false)
              setAboutOpen(true)
            }}
            onMouseLeave={() => setAboutOpen(false)}
            onFocus={() => {
              setServicesOpen(false)
              setIndustriesOpen(false)
              setAboutOpen(true)
            }}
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

          <div
            ref={servicesRef}
            className="lh-nav-group-mega"
            onMouseEnter={() => {
              cancelServicesClose()
              cancelIndustriesClose()
              setAboutOpen(false)
              setIndustriesOpen(false)
              setServicesOpen(true)
            }}
            onMouseLeave={scheduleServicesClose}
            onFocus={() => {
              cancelServicesClose()
              setAboutOpen(false)
              setIndustriesOpen(false)
              setServicesOpen(true)
            }}
            onBlur={(e) => {
              if (!servicesRef.current?.contains(e.relatedTarget as Node)) {
                setServicesOpen(false)
              }
            }}
          >
            <Link
              href="/services"
              aria-current={pathname === '/services' ? 'page' : undefined}
              aria-haspopup="menu"
              aria-expanded={servicesOpen}
              className={isServicesSection ? 'lh-nav-link lh-nav-active gap-1' : 'lh-nav-link gap-1'}
            >
              <span>Services</span>
              <span
                aria-hidden="true"
                className={
                  servicesOpen
                    ? 'inline-block rotate-180 text-[0.75em] text-[#0504aa] transition-transform'
                    : 'inline-block text-[0.75em] text-[#4a6075] transition-transform'
                }
              >
                ▾
              </span>
            </Link>

            {servicesOpen && (
              <div className="lh-nav-mega" role="menu" aria-label="All 20 Services submenu">
                <div className="lh-nav-mega-panel">
                  <div className="flex items-center justify-between border-b border-[#071a2f]/10 bg-[#faf8f4] px-5 py-2.5">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[0.6875rem] font-bold uppercase tracking-widest text-[#7a631f]">
                        ALL 20 UNIFIED GROWTH CHANNELS
                      </span>
                      <span className="hidden text-xs text-[#4a6075] xl:inline">
                        Month-to-month · Zero lock-in · 100% ownership
                      </span>
                    </div>
                    <Link
                      href="/services"
                      role="menuitem"
                      onClick={() => setServicesOpen(false)}
                      className="inline-flex min-h-11 items-center rounded px-2 text-xs font-bold text-[#0504aa] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
                    >
                      View All Services Overview →
                    </Link>
                  </div>

                  <div className="lh-nav-mega-scroll grid gap-5 p-5 lg:grid-cols-2 xl:grid-cols-4">
                    {serviceNavGroups.map((group) => (
                      <div key={group.heading} className="min-w-0">
                        <p className="mb-2 border-b border-[#071a2f]/10 pb-1.5 font-mono text-[0.6875rem] font-bold uppercase tracking-wider text-[#7a631f]">
                          {group.heading}
                        </p>
                        <div className="flex flex-col gap-0.5">
                          {group.items.map((item) => {
                            const active = isActive(item.href)
                            return (
                              <Link
                                key={item.href}
                                href={item.href}
                                role="menuitem"
                                aria-current={active ? 'page' : undefined}
                                onClick={() => setServicesOpen(false)}
                                className={
                                  active
                                    ? 'lh-mega-link bg-[#faf8f4] text-[#0504aa]'
                                    : 'lh-mega-link'
                                }
                              >
                                <span>{item.label}</span>
                                <span className="mt-0.5 text-[0.7rem] font-normal text-[#4a6075]">
                                  {item.sub}
                                </span>
                              </Link>
                            )
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#071a2f]/10 bg-[#faf8f4] px-5 py-2">
                    <Link
                      href="/demos/ai-voice"
                      role="menuitem"
                      onClick={() => setServicesOpen(false)}
                      className="inline-flex min-h-11 items-center rounded px-2 text-xs font-bold text-[#071a2f] hover:text-[#0504aa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
                    >
                      Hear 24/7 Bilingual AI Voice Live Demos →
                    </Link>
                    <Link
                      href="/tools/seo-vs-ppc-roi-calculator"
                      role="menuitem"
                      onClick={() => setServicesOpen(false)}
                      className="inline-flex min-h-11 items-center rounded px-2 text-xs font-bold text-[#0504aa] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
                    >
                      Run SEO vs. Google Ads ROI Calculator →
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/showcase"
            aria-current={isActive('/showcase') ? 'page' : undefined}
            className={isActive('/showcase') ? 'lh-nav-link lh-nav-active' : 'lh-nav-link'}
          >
            Portfolio
          </Link>

          <div
            ref={industriesRef}
            className="lh-nav-group-mega"
            onMouseEnter={() => {
              cancelIndustriesClose()
              cancelServicesClose()
              setAboutOpen(false)
              setServicesOpen(false)
              setIndustriesOpen(true)
            }}
            onMouseLeave={scheduleIndustriesClose}
            onFocus={() => {
              cancelIndustriesClose()
              setAboutOpen(false)
              setServicesOpen(false)
              setIndustriesOpen(true)
            }}
            onBlur={(e) => {
              if (!industriesRef.current?.contains(e.relatedTarget as Node)) {
                setIndustriesOpen(false)
              }
            }}
          >
            <Link
              href="/industries"
              aria-current={pathname === '/industries' ? 'page' : undefined}
              aria-haspopup="menu"
              aria-expanded={industriesOpen}
              className={isIndustriesSection ? 'lh-nav-link lh-nav-active gap-1' : 'lh-nav-link gap-1'}
            >
              <span>Industries</span>
              <span
                aria-hidden="true"
                className={
                  industriesOpen
                    ? 'inline-block rotate-180 text-[0.75em] text-[#0504aa] transition-transform'
                    : 'inline-block text-[0.75em] text-[#4a6075] transition-transform'
                }
              >
                ▾
              </span>
            </Link>

            {industriesOpen && (
              <div className="lh-nav-mega" role="menu" aria-label="All 23 Industries submenu">
                <div className="lh-nav-mega-panel">
                  <div className="flex items-center justify-between border-b border-[#071a2f]/10 bg-[#faf8f4] px-5 py-2.5">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[0.6875rem] font-bold uppercase tracking-widest text-[#7a631f]">
                        23 SPECIALIZED INDUSTRY PLAYBOOKS
                      </span>
                      <span className="hidden text-xs text-[#4a6075] xl:inline">
                        Tailored SEO, AEO, GEO &amp; 24/7 AI Voice stacks built for your exact trade
                      </span>
                    </div>
                    <Link
                      href="/industries"
                      role="menuitem"
                      onClick={() => setIndustriesOpen(false)}
                      className="inline-flex min-h-11 items-center rounded px-2 text-xs font-bold text-[#0504aa] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
                    >
                      View All 23 Industries →
                    </Link>
                  </div>

                  <div className="lh-nav-mega-scroll grid gap-5 p-5 lg:grid-cols-2 xl:grid-cols-4">
                    {industryNavGroups.map((group) => (
                      <div key={group.heading} className="min-w-0">
                        <p className="mb-2 border-b border-[#071a2f]/10 pb-1.5 font-mono text-[0.6875rem] font-bold uppercase tracking-wider text-[#7a631f]">
                          {group.heading}
                        </p>
                        <div className="flex flex-col gap-0.5">
                          {group.items.map((item) => {
                            const active = isActive(item.href)
                            return (
                              <Link
                                key={item.href}
                                href={item.href}
                                role="menuitem"
                                aria-current={active ? 'page' : undefined}
                                onClick={() => setIndustriesOpen(false)}
                                className={
                                  active
                                    ? 'lh-mega-link bg-[#faf8f4] text-[#0504aa]'
                                    : 'lh-mega-link'
                                }
                              >
                                <span>{item.label}</span>
                                <span className="mt-0.5 text-[0.7rem] font-normal text-[#4a6075]">
                                  {item.sub}
                                </span>
                              </Link>
                            )
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#071a2f]/10 bg-[#faf8f4] px-5 py-2">
                    <Link
                      href="/showcase"
                      role="menuitem"
                      onClick={() => setIndustriesOpen(false)}
                      className="inline-flex min-h-11 items-center rounded px-2 text-xs font-bold text-[#071a2f] hover:text-[#0504aa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
                    >
                      Inspect Verified Client Case Studies →
                    </Link>
                    <Link
                      href="/demos/ai-voice"
                      role="menuitem"
                      onClick={() => setIndustriesOpen(false)}
                      className="inline-flex min-h-11 items-center rounded px-2 text-xs font-bold text-[#0504aa] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
                    >
                      Test Live Industry AI Voice Demos →
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {desktopAfterIndustriesLinks.map((l) => {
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
            <Link
              href="/"
              aria-current={isActive('/') ? 'page' : undefined}
              onClick={() => setOpen(false)}
              className={isActive('/') ? 'lh-mob-link font-bold text-[#0504aa]' : 'lh-mob-link'}
            >
              Home
            </Link>
            <Link
              href="/about"
              aria-current={pathname === '/about' ? 'page' : undefined}
              onClick={() => setOpen(false)}
              className={pathname === '/about' ? 'lh-mob-link font-bold text-[#0504aa]' : 'lh-mob-link'}
            >
              About Us
            </Link>
            <Link
              href="/founder"
              aria-current={isActive('/founder') ? 'page' : undefined}
              onClick={() => setOpen(false)}
              className={isActive('/founder') ? 'lh-mob-sublink font-bold text-[#0504aa]' : 'lh-mob-sublink'}
            >
              Founder: Peter DiMaira
            </Link>

            <div className="flex items-center justify-between gap-2 border-b border-[#071a2f]/10">
              <Link
                href="/services"
                aria-current={pathname === '/services' ? 'page' : undefined}
                onClick={() => setOpen(false)}
                className={
                  isServicesSection
                    ? 'flex min-h-12 flex-1 items-center px-1 text-base font-bold text-[#0504aa]'
                    : 'flex min-h-12 flex-1 items-center px-1 text-base font-semibold text-[#071a2f] hover:text-[#0504aa]'
                }
              >
                Services
              </Link>
              <button
                type="button"
                onClick={() => setMobileServicesOpen((v) => !v)}
                aria-expanded={mobileServicesOpen}
                aria-controls="mobile-services-panel"
                aria-label={mobileServicesOpen ? 'Hide all 20 services' : 'Show all 20 services'}
                className="lh-mob-expand-btn my-1"
              >
                <span>All 20</span>
                <span
                  aria-hidden="true"
                  className={
                    mobileServicesOpen
                      ? 'inline-block rotate-180 text-[0.75em] text-[#0504aa] transition-transform'
                      : 'inline-block text-[0.75em] text-[#4a6075] transition-transform'
                  }
                >
                  ▾
                </span>
              </button>
            </div>

            {mobileServicesOpen && (
              <div id="mobile-services-panel" className="mb-2 pt-2">
                {serviceNavGroups.map((group) => (
                  <div key={group.heading} className="mb-3">
                    <p className="mb-1 ml-2 pl-3 font-mono text-[0.6875rem] font-bold uppercase tracking-wider text-[#7a631f]">
                      {group.heading}
                    </p>
                    {group.items.map((item) => {
                      const active = isActive(item.href)
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          aria-current={active ? 'page' : undefined}
                          onClick={() => setOpen(false)}
                          className={active ? 'lh-mob-sublink font-bold text-[#0504aa]' : 'lh-mob-sublink'}
                        >
                          {item.label}
                        </Link>
                      )
                    })}
                  </div>
                ))}
              </div>
            )}

            <Link
              href="/showcase"
              aria-current={isActive('/showcase') ? 'page' : undefined}
              onClick={() => setOpen(false)}
              className={isActive('/showcase') ? 'lh-mob-link font-bold text-[#0504aa]' : 'lh-mob-link'}
            >
              Portfolio
            </Link>

            <div className="flex items-center justify-between gap-2 border-b border-[#071a2f]/10">
              <Link
                href="/industries"
                aria-current={pathname === '/industries' ? 'page' : undefined}
                onClick={() => setOpen(false)}
                className={
                  isIndustriesSection
                    ? 'flex min-h-12 flex-1 items-center px-1 text-base font-bold text-[#0504aa]'
                    : 'flex min-h-12 flex-1 items-center px-1 text-base font-semibold text-[#071a2f] hover:text-[#0504aa]'
                }
              >
                Industries
              </Link>
              <button
                type="button"
                onClick={() => setMobileIndustriesOpen((v) => !v)}
                aria-expanded={mobileIndustriesOpen}
                aria-controls="mobile-industries-panel"
                aria-label={mobileIndustriesOpen ? 'Hide all 23 industries' : 'Show all 23 industries'}
                className="lh-mob-expand-btn my-1"
              >
                <span>All 23</span>
                <span
                  aria-hidden="true"
                  className={
                    mobileIndustriesOpen
                      ? 'inline-block rotate-180 text-[0.75em] text-[#0504aa] transition-transform'
                      : 'inline-block text-[0.75em] text-[#4a6075] transition-transform'
                  }
                >
                  ▾
                </span>
              </button>
            </div>

            {mobileIndustriesOpen && (
              <div id="mobile-industries-panel" className="mb-2 pt-2">
                {industryNavGroups.map((group) => (
                  <div key={group.heading} className="mb-3">
                    <p className="mb-1 ml-2 pl-3 font-mono text-[0.6875rem] font-bold uppercase tracking-wider text-[#7a631f]">
                      {group.heading}
                    </p>
                    {group.items.map((item) => {
                      const active = isActive(item.href)
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          aria-current={active ? 'page' : undefined}
                          onClick={() => setOpen(false)}
                          className={active ? 'lh-mob-sublink font-bold text-[#0504aa]' : 'lh-mob-sublink'}
                        >
                          {item.label}
                        </Link>
                      )
                    })}
                  </div>
                ))}
              </div>
            )}

            {mobileAfterIndustriesLinks.map((l) => {
              const active = isActive(l.href)
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                  className={active ? 'lh-mob-link font-bold text-[#0504aa]' : 'lh-mob-link'}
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
