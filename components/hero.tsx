import { GeoPicture } from '@/components/geo-picture'
import { HeroLionVideo } from '@/components/hero-lion-video'
import { getHeroImage } from '@/lib/hero-images'

const heroImg = getHeroImage('hero-home')

const heroProof = [
  { value: 'From $499/mo', label: 'Month\u2011to\u2011month · Zero\u00A0lock\u2011in' },
  { value: '< 60 sec', label: '24/7 bilingual call & SMS rescue' },
  { value: '5.0 ★ Google', label: '17+ yrs NJ & FL proven ROI' },
]

export function Hero() {
  return (
    <section id="top" className="lh-hero">
      <GeoPicture
        imageKey="hero-home"
        priority
        sizes="100vw"
        className="lh-hero-bg lh-hero-lion-img"
      />
      <HeroLionVideo poster={heroImg.webpPath} />
      <div className="lh-hero-scrim lh-hero-scrim-lion" aria-hidden="true" />

      <div className="lh-wrap lh-hero-content">
        <div className="max-w-3xl">
          <p className="lh-eyebrow-gold">
            ATLANTIC HIGHLANDS, NJ · DELRAY BEACH, FL · EST. 2009
          </p>

          <h1 className="mt-2.5 text-balance text-[1.95rem] font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.75rem]">
            Book More Jobs From Google, ChatGPT &amp; 24/7 Calls,{' '}
            <span className="lh-serif-accent text-[#e8b84b]">Without</span> $5K Retainers.
          </h1>

          <p className="mt-3.5 max-w-2xl text-base leading-relaxed text-white/92 sm:mt-4 sm:text-lg">
            Built for <strong className="text-white">local service businesses, clinics, and firms</strong> tired of slow websites, missed after-hours calls, and bloated agency lock-ins. We put you on Google Maps, ChatGPT, and a 24/7 bilingual AI phone desk with <strong className="text-white">100% ownership</strong>.
          </p>

          <div className="mt-5 flex flex-col gap-2 sm:mt-7 sm:flex-row sm:items-center sm:gap-6">
            <a href="#ai-audit" className="lh-btn-primary w-full sm:w-auto">
              Get My Free Site &amp; AI Audit{'\u00A0'}→
            </a>
            <a
              href="tel:7327574841"
              className="lh-text-link-light justify-center sm:justify-start"
            >
              Or call (732) 757-4841
            </a>
          </div>
          <p className="mt-2.5 font-mono text-xs text-white/85">
            Free 60-sec live crawl · Live in 5 business days · Month-to-month, zero lock-in
          </p>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-2.5 border-t border-white/20 pt-4 sm:mt-10 sm:grid-cols-3 sm:gap-8 sm:pt-6">
          {heroProof.map((stat) => (
            <div
              key={stat.label}
              className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-2 last:border-b-0 last:pb-0 sm:block sm:border-b-0 sm:pb-0"
            >
              <dt className="shrink-0 whitespace-nowrap text-lg font-extrabold tracking-tight text-white sm:text-2xl">
                {stat.value}
              </dt>
              <dd className="text-right font-mono text-[0.72rem] text-white/82 sm:mt-1 sm:text-left sm:text-xs">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
