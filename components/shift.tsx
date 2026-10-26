export function Shift() {
  return (
    <section id="shift" className="border-b border-[#0504aa]/15 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#8c742b]">
              01 — THE HONEST TRUTH
            </p>
            <h2 className="mt-4 text-balance text-4xl font-bold leading-tight tracking-tight text-[#0504aa] sm:text-5xl">
              Most marketing budgets are set on fire.
            </h2>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-[#0b3655]/85">
              Legacy agencies bill you month after month for repetitive,
              technical work that AI now does better, faster, and without the
              bloated retainer. Fragmented platforms charge premium subscriptions for
              dashboards you barely open.
            </p>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-[#0b3655]/85">
              We think that&apos;s throwing good money after bad. Get the
              foundation technically perfect once, automate the maintenance and
              24/7 inbound call capture, and keep the difference.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  tag: 'The old way',
                  title: 'Endless $5k–$15k Retainers',
                  body: 'Paying senior rates in Boca Raton or Red Bank for junior, repeatable tasks month after month with little to show for it.',
                },
                {
                  tag: 'The old way',
                  title: 'Missed After-Hours Calls',
                  body: 'Driving expensive traffic only to send 35% of inbound phone leads to voicemail after 5:00 PM.',
                },
                {
                  tag: 'The old way',
                  title: 'SEO-Only Tunnel Vision',
                  body: 'Optimizing for 2015 search while ChatGPT, Perplexity, and Google AI Overviews quietly become how buyers choose you.',
                },
                {
                  tag: 'The Lion Heart Way',
                  title: 'Perfect Once, Automated Forever',
                  body: 'A technically flawless ecosystem where AI maintains SEO, AEO, GEO, AIO, and 24/7 Voice & SMS lead rescue on autopilot.',
                  highlight: true,
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className={
                    'rounded-2xl border p-6 transition-all ' +
                    (card.highlight
                      ? 'border-2 border-[#0504aa] bg-gradient-to-br from-[#0b3655] to-[#0504aa] text-white shadow-lg'
                      : 'border-[#0504aa]/15 bg-[#f6f7f9] text-[#0b3655]')
                  }
                >
                  <p
                    className={
                      'font-mono text-[0.7rem] font-bold uppercase tracking-widest ' +
                      (card.highlight ? 'text-[#dd9933]' : 'text-[#8c742b]')
                    }
                  >
                    {card.tag}
                  </p>
                  <h3
                    className={
                      'mt-3 text-lg font-bold tracking-tight ' +
                      (card.highlight ? 'text-white' : 'text-[#0b3655]')
                    }
                  >
                    {card.title}
                  </h3>
                  <p
                    className={
                      'mt-2 text-sm leading-relaxed ' +
                      (card.highlight ? 'text-white/85' : 'text-[#0b3655]/80')
                    }
                  >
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
