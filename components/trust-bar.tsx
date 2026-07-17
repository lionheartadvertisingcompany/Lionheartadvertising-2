const engines = ['Google', 'ChatGPT', 'Perplexity', 'Gemini', 'Claude', 'Copilot']

export function TrustBar() {
  return (
    <section aria-label="Optimized for" className="border-b border-border/60">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <p className="text-center font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
          Built to be found across every answer engine
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {engines.map((engine) => (
            <span
              key={engine}
              className="text-lg font-medium tracking-tight text-muted-foreground/70"
            >
              {engine}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
