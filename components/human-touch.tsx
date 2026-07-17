import { Link2, Share2 } from 'lucide-react'

const services = [
  {
    icon: Link2,
    title: 'Link Building',
    body: 'Genuine relationships, digital PR, and authoritative placements — the earned trust signals AI still can’t fake. This is where your reclaimed budget goes to work.',
  },
  {
    icon: Share2,
    title: 'Social Media',
    body: 'Human-led brand storytelling and community building that turns attention into demand. Real voices, real engagement, real momentum.',
  },
]

export function HumanTouch() {
  return (
    <section className="border-b border-border/60">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">
              05 — Where humans still win
            </p>
            <h2 className="mt-4 text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              We automate the machine work. You invest in the human work.
            </h2>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
              A flawless technical foundation is table stakes now. The lasting
              edge comes from relationships and reputation — the two things worth
              paying real people for.
            </p>
            <div className="mt-10 overflow-hidden rounded-2xl border border-border">
              <img
                src="/engine-visual.png"
                alt="Abstract visualization of Lionheart's AI optimization engine connecting to human-led growth channels"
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
                  className="rounded-2xl border border-border bg-card p-8"
                >
                  <span className="inline-flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-6 text-2xl font-semibold tracking-tight">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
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
