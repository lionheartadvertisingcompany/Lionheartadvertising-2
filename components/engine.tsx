import { Search, MessageSquareText, Sparkles, Bot } from 'lucide-react'

const pillars = [
  {
    id: 'SEO',
    icon: Search,
    title: 'On-Page & Local Map Pack SEO',
    body: 'Perfect semantic markup, clean information architecture, and lightning-fast 100/100 Core Web Vitals baked into every page from the first commit.',
    points: ['Semantic HTML5', 'Google Map Pack Velocity', '100/100 Speed Target'],
  },
  {
    id: 'AEO',
    icon: MessageSquareText,
    title: 'Answer Engine Optimization',
    body: 'Structured JSON-LD entity data and question-first content so voice assistants and AI answer boxes quote your business directly as the #1 source.',
    points: ['Schema.org Entity Graph', 'FAQ & Offer Markup', 'Zero-Click Citation Ready'],
  },
  {
    id: 'GEO',
    icon: Sparkles,
    title: 'Generative Engine Optimization',
    body: 'Content engineered to be retrieved, synthesized, and cited by ChatGPT, Perplexity, and Google AI Overviews when buyers ask who to hire.',
    points: ['Named Brand Citations', 'High-Trust Proof Signals', 'Regional Authority'],
  },
  {
    id: 'AIO',
    icon: Bot,
    title: 'AI Optimization & Voice Capture',
    body: 'Machine-readable structure tuned for LLM indexing plus 24/7 AI Voice & <60s SMS rescue so every lead discovered via AI turns into booked revenue.',
    points: ['llms.txt Indexing', '24/7 AI Voice Agent', '<60s Missed-Call SMS'],
  },
]

export function Engine() {
  return (
    <section id="engine" className="border-b border-[#0504aa]/15 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#8c742b]">
            02 — THE 4-PILLAR AI ENGINE
          </p>
          <h2 className="mt-4 text-balance text-4xl font-bold leading-tight tracking-tight text-[#0504aa] sm:text-5xl">
            One foundation. Every search &amp; answer surface.
          </h2>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-[#0b3655]/85">
            The search landscape splintered. Our autonomous engine handles all
            four disciplines at once — the heavy, technical lifting that used to
            eat your entire monthly retainer.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {pillars.map((pillar) => {
            const Icon = pillar.icon
            return (
              <article
                key={pillar.id}
                className="rounded-2xl border border-[#0504aa]/15 bg-[#f6f7f9] p-8 transition-all hover:border-[#0504aa]/40 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex size-11 items-center justify-center rounded-xl bg-[#0504aa] text-white shadow-sm">
                      <Icon className="size-5" />
                    </span>
                    <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#8c742b]">
                      PILLAR // {pillar.id}
                    </span>
                  </div>
                  <span className="rounded-full bg-[#ec7834]/15 px-3 py-1 font-mono text-[0.65rem] font-bold uppercase text-[#ec7834]">
                    AUTOMATED
                  </span>
                </div>
                <h3 className="mt-6 text-2xl font-bold tracking-tight text-[#0b3655]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#0b3655]/80">
                  {pillar.body}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {pillar.points.map((point) => (
                    <li
                      key={point}
                      className="rounded-full border border-[#0504aa]/20 bg-white px-3 py-1 font-mono text-[0.7rem] font-semibold uppercase tracking-wide text-[#0504aa]"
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
