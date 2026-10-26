const engines = [
  'Google Search & Maps',
  'Google AI Overviews',
  'ChatGPT Search',
  'Perplexity AI',
  'Google Gemini',
  'Claude AI',
  'Microsoft Copilot',
  '24/7 AI Voice Agents',
]

export function TrustBar() {
  return (
    <section
      aria-label="Optimized for"
      className="border-b border-[#0504aa]/15 bg-[#0b3655] text-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <p className="text-center font-mono text-[0.72rem] font-bold uppercase tracking-widest text-[#dd9933]">
          ENGINEERED TO CITE &amp; RANK YOUR BUSINESS ACROSS EVERY SEARCH &amp; ANSWER ENGINE
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {engines.map((engine) => (
            <span
              key={engine}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm font-semibold tracking-tight text-white/90"
            >
              <span className="size-1.5 rounded-full bg-[#ec7834]" />
              {engine}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
