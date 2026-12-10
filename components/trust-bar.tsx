const engines = [
  'Google Maps',
  'AI Overviews',
  'ChatGPT',
  'Perplexity',
  'Gemini',
  '24/7 AI Voice',
]

export function TrustBar() {
  return (
    <section
      aria-label="Search and call channels covered"
      className="border-b border-[#071a2f]/14 bg-[#faf8f4]"
    >
      <div className="lh-wrap py-5">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-6">
          <p className="shrink-0 font-mono text-xs font-bold uppercase tracking-widest text-[#7a631f]">
            Engineered to rank &amp; answer across
          </p>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold leading-relaxed text-[#071a2f]">
            {engines.map((engine, idx) => (
              <span key={engine} className="inline-flex items-center gap-2 whitespace-nowrap">
                {idx > 0 && (
                  <span aria-hidden="true" className="text-[#8c742b]">
                    ·
                  </span>
                )}
                {engine}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  )
}
