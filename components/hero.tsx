import { ArrowUpRight, Phone, ShieldCheck, Sparkles, Radar } from 'lucide-react'

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#8c742b]/30 bg-[#111111] text-white"
    >
      {/* Background video & live-site calibrated dark overlay */}
      <div className="pointer-events-none absolute inset-0">
        <video
          src="/assets/lion-heart-video.mp4"
          poster="/assets/hero-bg.jpg"
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-[#0b132b]/50 to-[#09080d]/90" />
        <div
          aria-hidden="true"
          className="absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#0504aa]/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-[#8c742b]/25 blur-3xl"
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-36 sm:px-6 sm:pt-44 lg:pb-28">
        {/* Top Live Site Guarantee & Regional Badge */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#dd9933]/40 bg-[#0b3655]/80 px-3.5 py-1.5 backdrop-blur-md">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#ec7834]" />
              <span className="relative inline-flex size-2 rounded-full bg-[#ec7834]" />
            </span>
            <span className="font-mono text-[0.7rem] font-semibold uppercase tracking-widest text-[#dd9933]">
              WE GUARANTEE YOU RETURN ON INVESTMENT
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-wider text-white/90 backdrop-blur-md">
            <ShieldCheck className="size-3.5 text-[#3993d5]" />
            <span>Delray Beach, FL • Atlantic Highlands, NJ • Nationwide</span>
          </div>
        </div>

        <h1 className="mt-8 max-w-5xl text-balance text-5xl font-bold leading-[0.96] tracking-tight text-white sm:text-6xl lg:text-7xl">
          Stop funding dead retainers.
          <br />
          <span className="text-[#dd9933]">Dominate Google, ChatGPT</span>{' '}
          <span className="text-[#3993d5]">&amp; Every Inbound Call.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-white/85 sm:text-xl">
          While local agencies in South Florida and Monmouth County charge{' '}
          <span className="font-semibold text-white">$5,000–$15,000/mo</span> for
          manual busywork, Lion Heart deploys autonomous{' '}
          <span className="font-semibold text-[#dd9933]">
            SEO, AEO, GEO, 24/7 AI Voice Receptionists, and 60-Second Missed-Call Rescue
          </span>{' '}
          at a fraction of the cost—with zero lock-in contracts.
        </p>

        <div className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:items-center">
          <a
            href="#ai-audit"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ec7834] px-7 py-4 text-base font-bold text-white shadow-[0_6px_20px_rgba(236,120,52,0.45)] transition-all hover:scale-[1.02] hover:bg-[#d4621f]"
          >
            <Radar className="size-5" />
            Run Free Instant AI &amp; AEO Audit
            <ArrowUpRight className="size-4" />
          </a>
          <a
            href="#economics"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#3993d5]/50 bg-[#0504aa]/80 px-6 py-4 text-base font-semibold text-white backdrop-blur transition-colors hover:bg-[#0504aa]"
          >
            <Sparkles className="size-4 text-[#dd9933]" />
            Compare Local Agency Pricing
          </a>
          <a
            href="tel:7327574841"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-4 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
          >
            <Phone className="size-4 text-[#dd9933]" />
            (732) 757-4841
          </a>
        </div>

        <dl className="mt-16 grid max-w-4xl grid-cols-2 gap-x-8 gap-y-6 border-t border-white/15 pt-8 sm:grid-cols-4">
          {[
            { value: '100%', label: 'Guaranteed ROI Focus', accent: 'text-[#dd9933]' },
            { value: '< 60s', label: '24/7 AI Missed-Call Rescue', accent: 'text-[#3993d5]' },
            { value: '$499+', label: 'Transparent Mo-to-Mo Tiers', accent: 'text-[#ec7834]' },
            { value: '15+ Yrs', label: 'Proven NJ & FL Authority', accent: 'text-white' },
          ].map((stat) => (
            <div key={stat.label}>
              <dt className={`text-3xl font-bold tracking-tight sm:text-4xl ${stat.accent}`}>
                {stat.value}
              </dt>
              <dd className="mt-1 font-mono text-[0.7rem] uppercase tracking-widest text-white/75">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
