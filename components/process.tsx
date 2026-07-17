const steps = [
  {
    step: '01',
    title: 'Audit & architect',
    body: 'We map your market, entities, and answer-engine gaps, then architect a technically perfect foundation.',
  },
  {
    step: '02',
    title: 'AI builds the perfect base',
    body: 'Semantic markup, schema, and LLM-ready structure are generated and validated across SEO, AEO, GEO, and AIO.',
  },
  {
    step: '03',
    title: 'Automate the maintenance',
    body: 'Our engine keeps optimization current as algorithms and answer engines evolve — no retainer required.',
  },
  {
    step: '04',
    title: 'Reinvest in growth',
    body: 'You redirect saved budget into human-touch link building and social media that compound your authority.',
  },
]

export function Process() {
  return (
    <section id="process" className="border-b border-border/60">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            04 — How it works
          </p>
          <h2 className="mt-4 text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Perfect once. Automated forever.
          </h2>
        </div>

        <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <li key={s.step} className="bg-card p-8">
              <span className="font-mono text-3xl font-semibold text-primary/80">
                {s.step}
              </span>
              <h3 className="mt-6 text-lg font-semibold tracking-tight">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {s.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
