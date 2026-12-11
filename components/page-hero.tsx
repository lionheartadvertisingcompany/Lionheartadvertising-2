import Link from 'next/link'
import { type ImageManifestKey } from '@/lib/hero-images'
import { GeoPicture } from '@/components/geo-picture'

export interface BreadcrumbItem {
  label: string
  href?: string
}

interface PageHeroProps {
  imageKey: ImageManifestKey
  eyebrow: string
  title: string
  lead: string
  breadcrumbs?: BreadcrumbItem[]
  primaryCta?: { label: string; href: string; isTel?: boolean }
  secondaryCta?: { label: string; href: string; isTel?: boolean; external?: boolean }
  metaLine?: string
  riskReversal?: string
}

export function PageHero({
  imageKey,
  eyebrow,
  title,
  lead,
  breadcrumbs,
  primaryCta,
  secondaryCta,
  metaLine,
  riskReversal,
}: PageHeroProps) {
  return (
    <section className="lh-hero">
      <GeoPicture imageKey={imageKey} priority sizes="100vw" className="lh-hero-bg" />
      <div className="lh-hero-scrim" aria-hidden="true" />

      <div className="lh-wrap lh-hero-content">
        <div className="max-w-3xl">
          {breadcrumbs && breadcrumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="lh-crumb">
              {breadcrumbs.map((item, idx) => (
                <span key={item.label} className="inline-flex items-center gap-2">
                  {idx > 0 && <span aria-hidden="true">/</span>}
                  {item.href ? (
                    <Link href={item.href}>{item.label}</Link>
                  ) : (
                    <span className="text-[#e8b84b]">{item.label}</span>
                  )}
                </span>
              ))}
            </nav>
          )}

          <p className="lh-eyebrow-gold">{eyebrow}</p>
          <h1 className="lh-h1">{title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
            {lead}
          </p>

          {metaLine && (
            <p className="mt-4 font-mono text-xs text-[#e8b84b]">{metaLine}</p>
          )}

          {(primaryCta || secondaryCta) && (
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
              {primaryCta &&
                (primaryCta.isTel ? (
                  <a href={primaryCta.href} className="lh-btn-primary w-full sm:w-auto">
                    {primaryCta.label}
                  </a>
                ) : (
                  <Link href={primaryCta.href} className="lh-btn-primary w-full sm:w-auto">
                    {primaryCta.label}
                  </Link>
                ))}
              {secondaryCta &&
                (secondaryCta.isTel ? (
                  <a href={secondaryCta.href} className="lh-text-link-light justify-center sm:justify-start">
                    {secondaryCta.label}
                  </a>
                ) : secondaryCta.external ? (
                  <a
                    href={secondaryCta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lh-text-link-light justify-center sm:justify-start"
                  >
                    {secondaryCta.label}
                  </a>
                ) : (
                  <Link href={secondaryCta.href} className="lh-text-link-light justify-center sm:justify-start">
                    {secondaryCta.label}
                  </Link>
                ))}
            </div>
          )}

          {riskReversal && (
            <p className="mt-3 font-mono text-xs text-white/85">{riskReversal}</p>
          )}
        </div>
      </div>
    </section>
  )
}
