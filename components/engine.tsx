import { Search, MessageSquareText, Sparkles, Bot } from 'lucide-react'

const pillars = [
  {
    id: 'SEO',
    icon: Search,
    title: 'On-Page SEO',
    body: 'Perfect semantic markup, clean information architecture, and lightning-fast Core Web Vitals baked into every page from the first commit.',
    points: ['Semantic HTML', 'Internal link graph', 'Speed & accessibility'],
  },
  {
    id: 'AEO',
    icon: MessageSquareText,
    title: 'Answer Engine Optimization',
    body: 'Structured data and question-first content so voice assistants and answer boxes quote you directly as the authoritative source.',
    points: ['Schema.org markup', 'FAQ & entity data', 'Featured-answer ready'],
  },
  {
    id: 'GEO',
    icon: Sparkles,
    title: 'Generative Engine Optimization',
    body: 'Content engineered to be retrieved and cited by generative search, keeping your brand present as discovery shifts to AI.',
    points: ['Citation-worthy copy', 'Freshness signals', 'Source authority'],
  },
  {
    id: 'AIO',
    icon: Bot,
    title: 'AI Optimization',
    body: 'Machine-readable structure tuned for LLM indexing, so the models powering ChatGPT, Gemini, and Claude understand and surface you.',
    points: ['LLM-readable structure', 'llms.txt & metadata', 'Context clarity'],
  },
]

export function Engine() {
  return (
    <section id="engine" className="border-b border-border/60">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            02 — The AI engine
          </p>
          <h2 className="mt-4 text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            One foundation. Every search surface.
          </h2>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
            The search landscape splintered. Our AI handles all four disciplines
            at once — the heavy, technical lifting that used to eat your entire
            retainer.
          </p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
          {pillars.map((pillar) => {
            const Icon = pillar.icon
            return (
              <article key={pillar.id} className="bg-card p-8">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </span>
                  <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    {pillar.id}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {pillar.body}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {pillar.points.map((point) => (
                    <li
                      key={point}
                      className="rounded-full border border-border px-3 py-1 font-mono text-[0.7rem] uppercase tracking-wide text-muted-foreground"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
