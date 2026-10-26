const steps = [
  {
    step: '01',
    title: 'Situation Analysis & AI Audit',
    body: 'We map your Delray Beach, Monmouth County, or national competitors, uncover answer-engine gaps, and plug after-hours phone leaks.',
  },
  {
    step: '02',
    title: 'AI Builds the Perfect Base',
    body: 'Semantic Next.js code, multi-location JSON-LD schema, and llms.txt structure are generated and validated across SEO, AEO, GEO, and AIO.',
  },
  {
    step: '03',
    title: 'Activate 24/7 Voice & Automation',
    body: 'Your bilingual AI Voice Receptionist and <60s Missed-Call SMS Rescue go live, while our engine keeps search optimization current automatically.',
  },
  {
    step: '04',
    title: 'Compound High-ROI Growth',
    body: 'You redirect saved retainer budget into high-authority Digital PR, link building, and hyper-targeted local customer acquisition.',
  },
]

export function Process() {
  return (
    <section
      id="process"
      className="border-b border-[#0504aa]/20 bg-[#1c66a0] text-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#dd9933]">
            04 — HOW IT WORKS // METHODICAL EXECUTION
          </p>
          <h2 className="mt-4 text-balance text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Perfect once. Automated forever.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/85">
            Inspired by our proven 6-step agency methodology and supercharged by
            autonomous AI systems.
          </p>
        </div>

        <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <li
              key={s.step}
              className="rounded-2xl border border-white/20 bg-[#0b3655]/90 p-7 shadow-lg backdrop-blur"
            >
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-[#0504aa] font-mono text-xl font-bold text-[#dd9933] shadow">
                {s.step}
              </span>
              <h3 className="mt-6 text-lg font-bold tracking-tight text-white">
                {s.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                {s.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
