const steps = [
  {
    step: '01',
    title: 'Live Audit & Call-Leak Check',
    body: 'We benchmark your local NJ, FL, or national competitors, audit search and AI visibility gaps, and measure after-hours phone leaks.',
  },
  {
    step: '02',
    title: 'Build the Clean Technical Base',
    body: 'Fast Next.js pages, validated LocalBusiness and FAQ JSON-LD schema, and llms.txt documentation are engineered across SEO, AEO, GEO, and AIO.',
  },
  {
    step: '03',
    title: 'Activate 24/7 Voice & SMS Rescue',
    body: 'Your bilingual AI receptionist and under-60-second missed-call text-back go live so every inquiry books straight into your schedule.',
  },
  {
    step: '04',
    title: 'Compound High-ROI Authority',
    body: 'With technical upkeep automated, your saved retainer budget fuels earned Digital PR, local reviews, and measurable customer acquisition.',
  },
]

export function Process() {
  return (
    <section id="process" className="lh-section-navy">
      <div className="lh-wrap">
        <div className="max-w-2xl">
          <p className="lh-eyebrow-gold">05 · HOW IT LAUNCHES · 14-DAY ROLLOUT</p>
          <h2 className="lh-h2-light">Perfect once. Automated continuously.</h2>
          <p className="mt-4 text-base leading-relaxed text-white/82">
            Four clear phases from initial audit to live search visibility and 24/7 phone capture, with zero months-long agency delays.
          </p>
        </div>

        <ol className="mt-10 grid grid-cols-1 border-t border-white/20 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <li
              key={s.step}
              className="border-b border-white/15 py-6 md:pr-6 lg:border-b-0 lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
            >
              <span className="font-mono text-2xl font-extrabold text-[#e8b84b]">
                {s.step}
              </span>
              <h3 className="mt-3 text-lg font-bold tracking-tight text-white">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                {s.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
