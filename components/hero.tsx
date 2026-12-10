import Link from 'next/link'
import { getHeroImage } from '@/lib/hero-images'

export function Hero() {
  const hero = getHeroImage('hero-home')

  return (
    <section id="top" className="lh-hero">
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
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#dd9933]/45 bg-[#071a2f]/80 px-3.5 py-1.5 font-mono text-[0.68rem] font-bold uppercase tracking-widest text-[#dd9933] backdrop-blur-md">
            <span className="size-2 rounded-full bg-[#ec7834]" aria-hidden="true" />
            100% Guaranteed ROI Focus • Zero Lock-In
          </span>
          <span className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 font-mono text-[0.68rem] uppercase tracking-wider text-white/90 backdrop-blur-md">
            Atlantic Highlands, NJ • Monmouth County • Delray Beach, FL
          </span>
        </div>

        <h1 className="mt-7 max-w-5xl text-balance text-4xl font-extrabold leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-[4.35rem]">
          Stop funding dead retainers.{' '}
          <span className="block text-[#dd9933]">
            Own Google, <span className="lh-serif-accent font-normal text-white">ChatGPT</span>{' '}
            <span className="text-[#7ec3f5]">&amp; Every Call.</span>
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-white/90 sm:text-xl">
          While legacy agencies in Red Bank and Boca Raton bill{' '}
          <strong className="text-white">$5,000–$15,000/mo</strong> for manual busywork,
          Lion Heart deploys autonomous{' '}
          <strong className="text-[#dd9933]">
            SEO, AEO, GEO, 100/100 Next.js web architecture, and 24/7 Bilingual AI Voice + 60-Second SMS Rescue
          </strong>{' '}
          starting at $499/mo—month-to-month, with 100% client ownership.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <a href="#ai-audit" className="lh-btn-primary">
            Run Free Live AI &amp; AEO Audit ↗
          </a>
          <Link href="/services" className="lh-btn-outline-light">
            Explore All 10 Services
          </Link>
          <a href="tel:7327574841" className="lh-btn-outline-light">
            Call (732) 757-4841
          </a>
        </div>

        <dl className="mt-14 grid max-w-4xl grid-cols-2 gap-6 border-t border-white/20 pt-8 sm:grid-cols-4">
          {[
            { value: '$499+', label: 'Month-to-Month Tiers', accent: 'text-[#ec7834]' },
            { value: '< 60s', label: '24/7 AI Missed-Call Rescue', accent: 'text-[#7ec3f5]' },
            { value: '300%', label: 'Proven Organic Rank Lift', accent: 'text-[#dd9933]' },
            { value: '17+ Yrs', label: 'NJ & FL ROI Authority', accent: 'text-white' },
          ].map((stat) => (
            <div key={stat.label}>
              <dt className={`text-3xl font-extrabold tracking-tight sm:text-4xl ${stat.accent}`}>
                {stat.value}
              </dt>
              <dd className="mt-1 font-mono text-[0.68rem] uppercase tracking-widest text-white/75">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
