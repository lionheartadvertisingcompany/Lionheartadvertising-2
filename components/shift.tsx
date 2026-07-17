export function Shift() {
  return (
    <section id="shift" className="border-b border-border/60">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">
              01 — The honest truth
            </p>
            <h2 className="mt-4 text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Most marketing budgets are set on fire.
            </h2>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
              Legacy agencies bill you month after month for repetitive,
              technical work that AI now does better, faster, and without the
              retainer. Bloated platforms charge premium subscriptions for
              dashboards you barely open.
            </p>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              We think that&apos;s throwing good money after bad. Get the
              foundation technically perfect once, automate the maintenance, and
              keep the difference.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  tag: 'The old way',
                  title: 'Endless retainers',
                  body: 'Paying senior rates for junior, repeatable tasks month after month with little to show for it.',
                },
                {
                  tag: 'The old way',
                  title: 'Tool sprawl',
                  body: 'Six overlapping SaaS subscriptions, each promising insights, none of them building anything.',
                },
                {
                  tag: 'The old way',
                  title: 'SEO-only tunnel vision',
                  body: 'Optimizing for 2015 search while AI answer engines quietly become how buyers actually find you.',
                },
                {
                  tag: 'The Lionheart way',
                  title: 'Perfect once, automated forever',
                  body: 'A technically flawless build where AI maintains SEO, AEO, GEO, and AIO on autopilot.',
                  highlight: true,
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className={
                    'rounded-xl border p-6 ' +
                    (card.highlight
                      ? 'border-primary/40 bg-primary/5'
                      : 'border-border bg-card')
                  }
                >
                  <p
                    className={
                      'font-mono text-[0.7rem] uppercase tracking-widest ' +
                      (card.highlight ? 'text-primary' : 'text-muted-foreground')
                    }
                  >
                    {card.tag}
                  </p>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {card.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
