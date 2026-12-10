import { GeoPicture } from '@/components/geo-picture'

const heroProof = [
  { value: 'From $499/mo', label: 'Month-to-month · Zero lock-in' },
  { value: '< 60 sec', label: '24/7 bilingual call & SMS rescue' },
  { value: '5.0 ★ Google', label: '17+ yrs NJ & FL proven ROI' },
]

export function Hero() {
  return (
    <section id="top" className="lh-hero">
      <GeoPicture imageKey="hero-home" priority sizes="100vw" className="lh-hero-bg" />
      <div className="lh-hero-scrim" aria-hidden="true" />

      <div className="lh-wrap lh-hero-content">
        <div className="max-w-3xl">
          <p className="lh-eyebrow-gold">
            ATLANTIC HIGHLANDS, NJ · DELRAY BEACH, FL · EST. 2009
          </p>

          <h1 className="mt-3 text-balance text-[2.15rem] font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.85rem]">
            Local SEO, AI Search &amp; 24/7 Phone Answering—
            <span className="lh-serif-accent text-[#e8b84b]">Without</span> $5K Retainers.
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/92 sm:text-lg">
            Built for <strong className="text-white">local service businesses, clinics, and firms</strong> tired of slow websites, missed after-hours calls, and bloated agency retainers. We put you on Google Maps, ChatGPT, and a 24/7 bilingual AI phone desk—with <strong className="text-white">100% ownership</strong>.
          </p>

          <div className="mt-6 flex flex-col gap-2 sm:mt-8 sm:flex-row sm:items-center sm:gap-6">
            <a href="#ai-audit" className="lh-btn-primary w-full sm:w-auto">
              Run Your Free Live Site &amp; AI Audit →
            </a>
            <a
              href="tel:7327574841"
              className="lh-text-link-light justify-center sm:justify-start"
            >
              Or call (732) 757-4841
            </a>
          </div>
        </div>

        <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-white/20 pt-5 sm:mt-12 sm:grid-cols-3 sm:gap-8 sm:pt-6">
          {heroProof.map((stat) => (
            <div
              key={stat.label}
              className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3 last:border-b-0 last:pb-0 sm:block sm:border-b-0 sm:pb-0"
            >
              <dt className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                {stat.value}
              </dt>
              <dd className="font-mono text-xs text-white/78 sm:mt-1">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
