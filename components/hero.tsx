import { ArrowUpRight } from 'lucide-react'

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border/60"
    >
      {/* Background visual */}
      <div className="pointer-events-none absolute inset-0">
        <video
          src="/assets/lion-heart-video.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/15 to-background" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-32 sm:px-6 sm:pt-40 lg:pb-28">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 backdrop-blur">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/70" />
            <span className="relative inline-flex size-2 rounded-full bg-primary" />
          </span>
          <span className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
            SYS.ONLINE // AI-FIRST BUILD
          </span>
        </div>

        <h1 className="mt-8 max-w-5xl text-balance text-5xl font-semibold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
          Stop funding dead marketing.
          <br />
          <span className="text-secondary font-bold">Start compounding</span> AI-powered profit.
        </h1>

        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          Lion Heart builds technically flawless AI ecosystems that automate
          100% of the heavy lifting across On-Page SEO, AEO, GEO, and AIO—so you
          keep more of your money and invest only where human expertise still
          wins.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-base font-semibold text-accent-foreground shadow-lg transition-transform hover:scale-[1.02] hover:opacity-95"
          >
            Stop Wasting My Marketing Budget
            <ArrowUpRight className="size-4" />
          </a>
          <a
            href="#economics"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/60 px-6 py-3.5 text-base font-medium text-foreground backdrop-blur transition-colors hover:bg-muted"
          >
            See the math
          </a>
        </div>

        <dl className="mt-16 grid max-w-2xl grid-cols-2 gap-x-8 gap-y-6 border-t border-border/60 pt-8 sm:grid-cols-4">
          {[
            { value: '100%', label: 'On-page automated' },
            { value: '4x', label: 'Search surfaces covered' },
            { value: '~70%', label: 'Avg. retainer cut' },
            { value: '100/100', label: 'Core Web Vitals target' },
          ].map((stat) => (
            <div key={stat.label}>
              <dt className="text-3xl font-semibold tracking-tight text-foreground">
                {stat.value}
              </dt>
              <dd className="mt-1 font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
