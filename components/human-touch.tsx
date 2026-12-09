import { Link2, Share2 } from 'lucide-react'

const services = [
  {
    icon: Link2,
    title: 'Authority Link Building & Digital PR',
    body: 'Genuine media relationships, AP-style press syndication, and authoritative backlink placements — the earned trust signals AI still cannot fake. This is where your reclaimed retainer budget goes to work.',
  },
  {
    icon: Share2,
    title: 'Human-Led Brand & Social Storytelling',
    body: 'High-impact commercial video, creative design, and community building that turns local attention into brand demand. Real voices, real engagement, real momentum.',
  },
]

export function HumanTouch() {
  return (
    <section className="border-b border-[#0504aa]/15 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#8c742b]">
              05 — WHERE HUMANS STILL WIN
            </p>
            <h2 className="mt-4 text-balance text-4xl font-bold leading-tight tracking-tight text-[#0504aa] sm:text-5xl">
              We automate the machine work. You invest in the human work.
            </h2>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-[#0b3655]/85">
              A flawless technical foundation is table stakes now. The lasting
              edge comes from relationships and reputation — the two things worth
              paying real people for.
            </p>
            <div className="mt-10 overflow-hidden rounded-2xl border border-[#0504aa]/20 shadow-md">
              <img
                src="/engine-visual.webp"
                alt="Visualization of Lion Heart Advertising's AI optimization engine connecting to human-led Digital PR and social growth channels"
                width={960}
                height={960}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-7">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <div
                  key={service.title}
                  className="rounded-2xl border border-[#0504aa]/15 bg-[#f6f7f9] p-8 shadow-sm transition-all hover:border-[#0504aa]/35"
                >
                  <span className="inline-flex size-12 items-center justify-center rounded-xl bg-[#ec7834] text-white shadow-sm">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-6 text-2xl font-bold tracking-tight text-[#0b3655]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-pretty leading-relaxed text-[#0b3655]/80">
                    {service.body}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
