import Link from 'next/link'
import { getHeroImage, type ImageManifestKey } from '@/lib/hero-images'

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
  secondaryCta?: { label: string; href: string; isTel?: boolean }
  metaLine?: string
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
}: PageHeroProps) {
  const hero = getHeroImage(imageKey)

  return (
    <section className="lh-hero">
      <img
        src={hero.publicPath}
        alt={hero.alt}
        width={hero.width}
        height={hero.height}
        fetchPriority="high"
        loading="eager"
        decoding="async"
        className="lh-hero-bg"
      />
      <div className="lh-hero-scrim" aria-hidden="true" />

      <div className="lh-wrap lh-hero-content">
        <div className="max-w-4xl">
          {breadcrumbs && breadcrumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="lh-crumb">
              {breadcrumbs.map((item, idx) => (
                <span key={item.label} className="inline-flex items-center gap-2">
                  {idx > 0 && <span aria-hidden="true">/</span>}
                  {item.href ? (
                    <Link href={item.href}>{item.label}</Link>
                  ) : (
                    <span className="text-[#dd9933]">{item.label}</span>
                  )}
                </span>
              ))}
            </nav>
          )}

          <p className="lh-eyebrow-gold">{eyebrow}</p>
          <h1 className="lh-h1">{title}</h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/90 sm:text-lg">
            {lead}
          </p>

          {metaLine && (
            <p className="mt-4 font-mono text-xs text-[#dd9933]">{metaLine}</p>
          )}

          {(primaryCta || secondaryCta) && (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              {primaryCta &&
                (primaryCta.isTel ? (
                  <a href={primaryCta.href} className="lh-btn-primary">
                    {primaryCta.label}
                  </a>
                ) : (
                  <Link href={primaryCta.href} className="lh-btn-primary">
                    {primaryCta.label}
                  </Link>
                ))}
              {secondaryCta &&
                (secondaryCta.isTel ? (
                  <a href={secondaryCta.href} className="lh-btn-outline-light">
                    {secondaryCta.label}
                  </a>
                ) : (
                  <Link href={secondaryCta.href} className="lh-btn-outline-light">
                    {secondaryCta.label}
                  </Link>
                ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
