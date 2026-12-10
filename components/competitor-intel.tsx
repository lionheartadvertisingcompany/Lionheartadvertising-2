import Link from 'next/link'

const unifiedCapabilities = [
  {
    code: '01',
    kicker: 'INBOUND + OUTBOUND < 30s',
    title: '24/7 Bilingual AI Voice, Speed-to-Lead & SMS Rescue',
    summary:
      'Answers inbound calls in under two rings in English or Spanish, calls back fresh quote forms in under 30 seconds, and fires instant missed-call SMS text-back so leads stop slipping to competitors.',
    proof: 'Zero voicemail leaks · Native EN/ES fluency · Direct calendar booking',
    href: '/services/ai-voice-receptionist',
    linkLabel: 'Inspect AI Voice Service →',
  },
  {
    code: '02',
    kicker: 'AEO + GEO + AGENT WEB',
    title: 'Custom Entity Graphs, llms.txt Parity & Native .md Endpoints',
    summary:
      'While legacy WordPress shops flip on a basic plugin over bloated page-builder HTML, we engineer custom connected @graph JSON-LD, Speakable markup, and clean Markdown endpoints built for LLM retrieval.',
    proof: 'Connected JSON-LD · 100%-parity llms.txt · Free live server diagnostic',
    href: '/services/aeo-geo-ai-search',
    linkLabel: 'Inspect AEO & GEO Architecture →',
  },
  {
    code: '03',
    kicker: 'CRM AUTOMATION',
    title: 'Database Lead Reactivation & Automated Review Velocity',
    summary:
      'Follows up on unclosed estimates via conversational SMS, revives dormant past customers, and requests verified 5-star Google Business Profile reviews right after each finished job.',
    proof: 'Open-quote follow-up · Google Map Pack review velocity · Cuts manual admin overhead',
    href: '/services/email-sms-retention',
    linkLabel: 'Inspect CRM Automation →',
  },
  {
    code: '04',
    kicker: 'NEXT.JS ARCHITECTURE',
    title: 'Sub-Second Conversion Websites Without $20K+ Agency Markup',
    summary:
      'Replaces slow WordPress templates with custom, conversion-focused Next.js sites targeting 100/100 Core Web Vitals, launched in days with full domain and codebase ownership.',
    proof: 'Sub-second loads · Built for mobile inquiries · Zero platform hostage fees',
    href: '/services/web-development',
    linkLabel: 'Inspect Web Development →',
  },
]

const principles = [
  { num: '17+ Yrs', label: 'Direct-response mastery since 2009' },
  { num: '50+ Yrs', label: 'Collective NJ & FL senior experience' },
  { num: '100%', label: 'Client code & domain ownership' },
  { num: '$0', label: 'Long-term contract lock-in fees' },
]

export function CompetitorIntel() {
  return (
    <section id="max-arsenal" className="lh-section-tint">
      <div className="lh-wrap">
        <div className="max-w-3xl">
          <p className="lh-eyebrow">03 · UNIFIED EXECUTION · NJ &amp; FL RECONNAISSANCE</p>
          <h2 className="lh-h2">
            What Four Separate Vendors Charge Extra For, Built Under One Roof.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#263b50]">
            We audited digital and AI agencies across{' '}
            <strong className="text-[#071a2f]">Atlantic Highlands &amp; Red Bank, NJ</strong> and{' '}
            <strong className="text-[#071a2f]">Delray Beach &amp; Boca Raton, FL</strong>. Instead of juggling separate invoices for web builds, $1,500 AEO audits, CRM wrappers, and answering services, Lion Heart delivers one cohesive system.
          </p>
        </div>

        <div className="mt-10 border-t border-[#071a2f]/18">
          {unifiedCapabilities.map((item) => (
            <div
              key={item.code}
              className="grid grid-cols-1 gap-4 border-b border-[#071a2f]/14 py-7 lg:grid-cols-12 lg:gap-8"
            >
              <div className="lg:col-span-3">
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#7a631f]">
                  {item.code} · {item.kicker}
                </p>
              </div>
              <div className="lg:col-span-9">
                <h3 className="text-xl font-extrabold tracking-tight text-[#071a2f] sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-[#263b50]">
                  {item.summary}
                </p>
                <p className="mt-3 font-mono text-xs font-semibold text-[#33485c]">
                  {item.proof}
                </p>
                <div className="mt-2">
                  <Link href={item.href} className="lh-text-link">
                    {item.linkLabel}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#071a2f]/18 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p) => (
            <div key={p.label}>
              <p className="font-mono text-2xl font-extrabold text-[#071a2f]">{p.num}</p>
              <p className="mt-1 text-sm text-[#33485c]">{p.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
