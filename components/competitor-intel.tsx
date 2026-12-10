import Link from 'next/link'

const aiWeapons = [
  {
    badge: 'REVENUE RECOVERY // INBOUND + OUTBOUND < 30s',
    code: '01',
    title: '24/7 Bilingual AI Voice, Outbound Speed-to-Lead & SMS Rescue',
    subtitle: 'Answer every after-hours call AND dial new web-form leads in under 30 seconds.',
    description:
      'Single-channel voice shops only answer missed calls or wrap generic CRMs without fixing your search visibility. Our bilingual (English/Spanish) AI stack answers inbound calls in under 2 rings, triggers outbound speed-to-lead callbacks on fresh quote forms, and fires <60-second SMS rescue automatically.',
    metrics: [
      '24/7/365 Inbound Answering + <30s Outbound Web-Lead Callbacks',
      'Instant <60-Second Missed-Call SMS Text-Back',
      'Native Bilingual English & Spanish Fluency (Zero Clunky Menus)',
    ],
    accentColor: 'border-[#ec7834]/35 bg-gradient-to-br from-white to-[#ec7834]/5',
    badgeColor: 'bg-[#ec7834] text-white',
  },
  {
    badge: 'LLM CITATION ENGINE // AEO + GEO + .MD AGENTS',
    code: '02',
    title: 'Named Answer Engine & Agent-Web Architecture (ChatGPT, Perplexity & Gemini)',
    subtitle: 'Go far beyond auto-generated Yoast llms.txt files that competitors bolt onto WordPress.',
    description:
      'Dozens of local NJ agencies recently flipped on a WordPress plugin to auto-generate a basic llms.txt—while leaving bloated Divi/Elementor DOMs, broken schema, and zero direct-answer structure underneath. We engineer custom Next.js entity graphs, Speakable schema, 100%-parity llms.txt, and native .md Markdown endpoints so AI models cite you first.',
    metrics: [
      'Connected @graph JSON-LD + SpeakableSpecification Schema',
      '100%-Parity llms.txt + Native .md / text/markdown Agent Endpoints',
      'Free Live Server-Side Audit Scanner—Zero $1,500 Standalone Audit Markups',
    ],
    accentColor: 'border-[#0504aa]/30 bg-gradient-to-br from-white to-[#0504aa]/5',
    badgeColor: 'bg-[#0504aa] text-white',
  },
  {
    badge: 'AUTONOMOUS WORKFLOWS // CRM AI',
    code: '03',
    title: 'Autonomous "AI Employees" & Database Lead Reactivation',
    subtitle: 'Turn dead estimates and past customers into booked appointments on autopilot.',
    description:
      'We deploy custom AI workflow agents inside your pipeline that chase open quotes, reactivate dormant customer lists via conversational SMS, and automatically request 5-star Google Business Profile reviews the moment a job is completed.',
    metrics: [
      'Automated Quote Follow-Up & Dormant List Reactivation',
      'Automated 5-Star Google Map Pack Review Velocity',
      'Replaces $4,000+/mo Manual Admin & BDR Overhead',
    ],
    accentColor: 'border-[#1c66a0]/35 bg-gradient-to-br from-white to-[#1c66a0]/5',
    badgeColor: 'bg-[#1c66a0] text-white',
  },
  {
    badge: '100/100 CORE WEB VITALS // NEXT.JS',
    code: '04',
    title: 'Zero-Bloat High-Conversion Web Ecosystems',
    subtitle: 'Enterprise Next.js speed without the $20,000+ legacy agency price tag.',
    description:
      'Legacy Monmouth County and Boca Raton agencies charge $20,000+ and take 4 months to deliver sluggish WordPress templates. We engineer blazing-fast, conversion-architected Next.js ecosystems with 100% automated On-Page SEO in days.',
    metrics: [
      'Sub-Second Load Times & 100/100 Core Web Vitals Target',
      'Conversion-First Funnels Built for Local & B2B Buyers',
      'Full Ownership—Zero Proprietary Platform Hostage Fees',
    ],
    accentColor: 'border-[#8c742b]/35 bg-gradient-to-br from-white to-[#8c742b]/5',
    badgeColor: 'bg-[#8c742b] text-white',
  },
]

const principles = [
  {
    num: '15+',
    title: '15+ Years Industry Experience',
    desc: 'Battle-tested advertising veterans combining 15+ years of direct-response mastery with modern AI automation.',
  },
  {
    num: '50+',
    title: '50+ Years Collective Experience',
    desc: 'Senior strategists, engineers, and media buyers across our Atlantic Highlands, NJ and Delray Beach, FL hubs.',
  },
  {
    num: 'A+',
    title: 'Creative & Professional',
    desc: 'High-contrast brand authority paired with precision technical execution that commands trust immediately.',
  },
  {
    num: '4X',
    title: 'Complex Solutions Made Simple',
    desc: 'From multi-location AEO schema to custom AI voice agents and API integrations, we handle the heavy lifting.',
  },
  {
    num: 'ROI',
    title: '100% Guaranteed ROI',
    desc: 'Marketing must generate measurable profit. Every campaign is engineered around lowering your CPA and compounding ROI.',
  },
]

export function CompetitorIntel() {
  return (
    <section
      id="max-arsenal"
      className="border-b border-[#0504aa]/15 bg-[#f4f4f4] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#8c742b]">
            MAX MODE ARSENAL // CLOSING EVERY COMPETITOR GAP
          </p>
          <h2 className="mt-3 text-balance text-4xl font-bold leading-tight tracking-tight text-[#0504aa] sm:text-5xl">
            Everything Local AI &amp; Legacy Agencies Charge Extra For—Unified in One Engine.
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-[#0b3655]/85">
            We audited every AI and digital agency from{' '}
            <strong className="text-[#0b3655]">Atlantic Highlands &amp; Red Bank, NJ</strong> to{' '}
            <strong className="text-[#0b3655]">Delray Beach &amp; Boca Raton, FL</strong>.
            Instead of piecing together separate vendors for web design, AEO audits,
            and AI voice receptionists, Lion Heart gives you the entire autonomous
            stack under one roof.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {aiWeapons.map((weapon) => (
            <div
              key={weapon.title}
              className={`flex flex-col justify-between rounded-2xl border p-8 shadow-sm ${weapon.accentColor}`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[0.68rem] font-bold uppercase tracking-wider ${weapon.badgeColor}`}
                  >
                    {weapon.badge}
                  </span>
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-[#0504aa]/10 font-mono text-sm font-bold text-[#0504aa]">
                    {weapon.code}
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-bold tracking-tight text-[#0b3655]">
                  {weapon.title}
                </h3>
                <p className="mt-1.5 text-sm font-semibold text-[#8c742b]">
                  {weapon.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#0b3655]/80">
                  {weapon.description}
                </p>
              </div>

              <div className="mt-6 border-t border-[#0504aa]/10 pt-5">
                <ul className="space-y-2 text-xs font-semibold text-[#0b3655]">
                  {weapon.metrics.map((metric) => (
                    <li key={metric} className="flex items-start gap-2">
                      <span aria-hidden="true" className="font-bold text-[#ec7834]">✓</span>
                      <span>{metric}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 rounded-3xl border border-[#8c742b]/25 bg-white p-8 shadow-md sm:p-12">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-sm font-bold uppercase tracking-widest text-[#8c742b]">
              Why Work With Us
            </p>
            <h3 className="mt-2 text-3xl font-bold tracking-tight text-[#0504aa] sm:text-4xl">
              Principles of Our Work
            </h3>
            <p className="mt-3 text-sm text-[#0b3655]/80">
              Combining 15+ years of enterprise advertising leadership in New Jersey &amp;
              Florida with autonomous AI execution.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {principles.map((p) => (
              <div
                key={p.title}
                className="flex flex-col items-center rounded-2xl border border-[#0504aa]/10 bg-[#f6f7f9] p-5 text-center"
              >
                <div className="flex size-14 items-center justify-center rounded-full bg-[#ec7834] font-mono text-base font-bold text-white shadow-md">
                  {p.num}
                </div>
                <h4 className="mt-4 text-base font-bold leading-snug text-[#0b3655]">
                  {p.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#0b3655]/75">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#1c66a0] p-6 text-white sm:flex-row">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#dd9933]">
                ATLANTIC HIGHLANDS, NJ • DELRAY BEACH, FL • NEWARK, NJ
              </p>
              <p className="mt-1 text-lg font-bold text-white">
                Ready to deploy your 24/7 AI &amp; Search Growth Engine?
              </p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 rounded-full bg-[#ec7834] px-6 py-3.5 text-sm font-bold text-white shadow-lg hover:bg-[#d4621f]"
            >
              Claim Your Territory Now ↗
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
