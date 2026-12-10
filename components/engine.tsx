const pillars = [
  {
    num: '01',
    code: 'SEO',
    title: 'On-Page & Local Google Map Pack SEO',
    body: 'Clean semantic HTML5, disciplined internal linking, sub-second Core Web Vitals, and verified Google Business Profile signals engineered from the first commit.',
    deliverables: 'Semantic HTML5 · 20-Mile Map Pack Radius · 100/100 Speed Architecture',
  },
  {
    num: '02',
    code: 'AEO',
    title: 'Answer Engine Optimization',
    body: 'Direct, factual answers paired with validated LocalBusiness, FAQPage, Service, and Speakable JSON-LD so Google AI Overviews and voice assistants quote your company verbatim.',
    deliverables: 'Connected @graph Schema · Direct-Answer Blocks · Zero-Click Citation Ready',
  },
  {
    num: '03',
    code: 'GEO',
    title: 'Generative Engine Optimization',
    body: 'Original human-voiced regional expertise, verifiable client proof, and earned media mentions so ChatGPT, Perplexity, and Gemini recommend your business by name.',
    deliverables: 'Named Brand Citations · Regional Entity Proof · Earned Digital PR',
  },
  {
    num: '04',
    code: 'AIO',
    title: 'Machine-Readable Indexing & 24/7 Voice Capture',
    body: '100%-parity llms.txt documentation and native .md agent endpoints paired with a 24/7 bilingual AI Voice Receptionist and under-60-second missed-call SMS rescue.',
    deliverables: 'llms.txt & .md Agent Web · Bilingual EN/ES AI Voice · <60s SMS Text-Back',
  },
]

export function Engine() {
  return (
    <section id="engine" className="lh-section">
      <div className="lh-wrap">
        <div className="max-w-2xl">
          <p className="lh-eyebrow">02 · THE 4-LAYER ENGINE</p>
          <h2 className="lh-h2">One clean foundation across every search and answer surface.</h2>
          <p className="mt-4 text-base leading-relaxed text-[#263b50]">
            Search splintered across Google Maps, AI Overviews, ChatGPT, and instant phone expectations. Instead of four disconnected vendors, one structured system covers all four layers together.
          </p>
        </div>

        <ol className="mt-10 border-t border-[#071a2f]/18">
          {pillars.map((pillar) => (
            <li
              key={pillar.code}
              className="grid grid-cols-1 gap-3 border-b border-[#071a2f]/14 py-6 lg:grid-cols-12 lg:items-baseline lg:gap-8"
            >
              <div className="flex items-baseline gap-3 lg:col-span-2">
                <span className="font-mono text-sm font-bold text-[#ec7834]">{pillar.num}</span>
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#7a631f]">
                  {pillar.code}
                </span>
              </div>

              <div className="lg:col-span-4">
                <h3 className="text-xl font-extrabold tracking-tight text-[#071a2f]">
                  {pillar.title}
                </h3>
              </div>

              <div className="lg:col-span-6">
                <p className="text-base leading-relaxed text-[#263b50]">{pillar.body}</p>
                <p className="mt-2.5 font-mono text-xs font-semibold text-[#0504aa]">
                  {pillar.deliverables}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
