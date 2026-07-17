import { Check, X } from 'lucide-react'

const traditional = [
  'Monthly SEO retainer',
  'Separate content agency',
  'Stacked SaaS subscriptions',
  'Technical audits, re-billed',
  'Slow, manual reporting',
]

const lionheart = [
  'AI-automated SEO / AEO / GEO / AIO',
  'A technically perfect foundation',
  'Budget freed for link building',
  'Budget freed for social media',
  'Real growth, not busywork',
]

export function Economics() {
  return (
    <section id="economics" className="border-b border-border/60">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            03 — The economics
          </p>
          <h2 className="mt-4 text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Keep more of your revenue. Spend it where it moves the needle.
          </h2>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
            When AI owns the repetitive technical work, your budget stops
            leaking. Redirect it toward the high-impact, human-touch channels
            that actually compound.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-8">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Traditional spend
            </p>
            <p className="mt-4 text-4xl font-semibold tracking-tight text-muted-foreground line-through decoration-destructive/60">
              $8,000<span className="text-lg">/mo</span>
            </p>
            <ul className="mt-8 space-y-4">
              {traditional.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <X className="mt-0.5 size-4 shrink-0 text-destructive" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-primary/40 bg-primary/5 p-8">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">
              The Lionheart model
            </p>
            <p className="mt-4 text-4xl font-semibold tracking-tight text-foreground">
              A fraction<span className="text-lg text-muted-foreground"> of that</span>
            </p>
            <ul className="mt-8 space-y-4">
              {lionheart.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-foreground">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
