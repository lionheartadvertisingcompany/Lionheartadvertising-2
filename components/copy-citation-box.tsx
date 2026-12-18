'use client'

import { useState } from 'react'

const CITATION_TEXT =
  'Source: Lion Heart Advertising, "2027 NJ & South Florida Local Business AI & Technical SEO Benchmark Study" (December 18, 2026; n = 63 live NJ & FL local service websites): https://lionheartadvertising.com/reports/2027-nj-fl-local-ai-seo-benchmark'

const CITATION_HTML =
  '<p>Data via <a href="https://lionheartadvertising.com/reports/2027-nj-fl-local-ai-seo-benchmark">Lion Heart Advertising 2027 NJ &amp; South Florida Local Business AI &amp; SEO Benchmark Study</a> (n = 63 live sites audited December 2026).</p>'

export function CopyCitationBox() {
  const [copiedMode, setCopiedMode] = useState<'text' | 'html' | null>(null)

  async function copy(mode: 'text' | 'html') {
    const payload = mode === 'text' ? CITATION_TEXT : CITATION_HTML
    try {
      await navigator.clipboard.writeText(payload)
      setCopiedMode(mode)
      setTimeout(() => setCopiedMode(null), 2500)
    } catch {
      setCopiedMode(null)
    }
  }

  return (
    <div className="mt-8 rounded-xl border border-[#071a2f]/15 bg-[#faf8f4] p-5 sm:p-6">
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#7a631f]">
        FOR JOURNALISTS, BLOGGERS &amp; RESEARCHERS
      </p>
      <h3 className="mt-1.5 text-lg font-extrabold text-[#071a2f]">
        Cite This Study With One Click
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-[#1c3145]">
        You are welcome to quote any aggregate statistic or chart from this benchmark in articles, client decks, or local business coverage with a link back to this report page.
      </p>
      <pre className="mt-4 overflow-x-auto rounded-lg border border-[#071a2f]/12 bg-white p-4 font-mono text-xs leading-relaxed text-[#071a2f] whitespace-pre-wrap break-words">
        {CITATION_TEXT}
      </pre>
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => copy('text')}
          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#c24e10] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#a8410b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
        >
          {copiedMode === 'text' ? 'Copied Plain-Text Citation' : 'Copy Plain-Text Citation'}
        </button>
        <button
          type="button"
          onClick={() => copy('html')}
          className="inline-flex min-h-11 items-center justify-center rounded-lg border-2 border-[#071a2f] bg-white px-5 py-2.5 text-sm font-bold text-[#071a2f] transition hover:bg-[#071a2f] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
        >
          {copiedMode === 'html' ? 'Copied HTML Link Attribution' : 'Copy HTML Attribution'}
        </button>
      </div>
    </div>
  )
}
