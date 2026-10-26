import {
  PhoneIncoming,
  Sparkles,
  Workflow,
  Zap,
  Award,
  Users,
  Lightbulb,
  Puzzle,
  TrendingUp,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react'
import Link from 'next/link'

const aiWeapons = [
  {
    badge: 'REVENUE RECOVERY // < 60s RESPONSE',
    icon: PhoneIncoming,
    title: '24/7 AI Voice Receptionist & Missed-Call Text-Back Rescue',
    subtitle: 'Never lose an after-hours or overflow call to the next listing on Google Maps.',
    description:
      'While competitors let 35% of inbound calls go to voicemail, our bilingual (English/Spanish) AI Voice Agent answers in under 2 rings, qualifies the prospect, books directly into your calendar, and triggers an instant <60-second SMS rescue if a line is ever busy.',
    metrics: [
      '24/7/365 Live Call Answering & Calendar Booking',
      'Instant <60-Second Missed-Call SMS Text-Back',
      'Bilingual English & Spanish Voice Fluency',
    ],
    accentColor: 'border-[#ec7834]/35 bg-gradient-to-br from-white to-[#ec7834]/5',
    badgeColor: 'bg-[#ec7834] text-white',
  },
  {
    badge: 'LLM CITATION ENGINE // AEO + GEO',
    icon: Sparkles,
    title: 'Named Answer Engine Optimization (ChatGPT, Perplexity & Gemini)',
    subtitle: 'Be the #1 recommended company when buyers ask AI who to hire.',
    description:
      'Traditional SEO only fights for 10 blue links. Our AEO & GEO engine injects hyper-local JSON-LD entity graphs, question-first FAQ matrices, and llms.txt indexing so ChatGPT, Perplexity, Claude, and Google AI Overviews cite your business as the definitive local authority.',
    metrics: [
      'Full Schema.org LocalBusiness & Service Entity Graphs',
      'llms.txt & AI Crawler Indexing Architecture',
      'Zero $1,500 Standalone Audit Markups—Baked In Day 1',
    ],
    accentColor: 'border-[#0504aa]/30 bg-gradient-to-br from-white to-[#0504aa]/5',
    badgeColor: 'bg-[#0504aa] text-white',
  },
  {
    badge: 'AUTONOMOUS WORKFLOWS // CRM AI',
    icon: Workflow,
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
    icon: Zap,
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
    icon: Award,
    title: '15+ Years Industry Experience',
    desc: 'Battle-tested advertising veterans combining 15+ years of direct-response mastery with modern AI automation.',
  },
  {
    icon: Users,
    title: '50+ Years Collective Experience',
    desc: 'Senior strategists, engineers, and media buyers across our Atlantic Highlands, NJ and Delray Beach, FL hubs.',
  },
  {
    icon: Lightbulb,
    title: 'Creative & Professional',
    desc: 'High-contrast brand authority paired with precision technical execution that commands trust immediately.',
  },
  {
    icon: Puzzle,
    title: 'Complex Solutions Made Simple',
    desc: 'From multi-location AEO schema to custom AI voice agents and API integrations, we handle the heavy lifting.',
  },
  {
    icon: TrendingUp,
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
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#8c742b]">
            MAX MODE ARSENAL // CLOSING EVERY COMPETITOR GAP
          </p>
          <h2 className="mt-3 text-balance text-4xl font-bold leading-tight tracking-tight text-[#0504aa] sm:text-5xl">
            Everything Local AI &amp; Legacy Agencies Charge Extra For—Unified in One Engine.
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-[#0b3655]/85">
            We audited every AI and digital agency from{' '}
            <strong className="text-[#0b3655]">Delray Beach &amp; Boca Raton, FL</strong> to{' '}
            <strong className="text-[#0b3655]">Atlantic Highlands &amp; Red Bank, NJ</strong>.
            Instead of piecing together separate vendors for web design, AEO audits,
            and AI voice receptionists, Lion Heart gives you the entire autonomous
            stack under one roof.
          </p>
        </div>

        {/* 4 Flagship AI Weapons Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {aiWeapons.map((weapon) => {
            const Icon = weapon.icon
            return (
              <div
                key={weapon.title}
                className={`flex flex-col justify-between rounded-2xl border p-8 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md ${weapon.accentColor}`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 font-mono text-[0.68rem] font-bold uppercase tracking-wider ${weapon.badgeColor}`}
                    >
                      {weapon.badge}
                    </span>
                    <span className="inline-flex size-11 items-center justify-center rounded-xl bg-[#0504aa]/10 text-[#0504aa]">
                      <Icon className="size-5" />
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
                  <ul className="space-y-2.5">
                    {weapon.metrics.map((metric) => (
                      <li
                        key={metric}
                        className="flex items-start gap-2.5 text-xs font-semibold text-[#0b3655]"
                      >
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#ec7834]" />
                        <span>{metric}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>

        {/* Live Site Heritage Block: "Why Work with Us / Principles of our work" */}
        <div className="mt-20 rounded-3xl border border-[#8c742b]/25 bg-white p-8 shadow-md sm:p-12">
          <div className="text-center max-w-2xl mx-auto">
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
            {principles.map((p) => {
              const Icon = p.icon
              return (
                <div
                  key={p.title}
                  className="flex flex-col items-center text-center rounded-2xl border border-[#0504aa]/10 bg-[#f6f7f9] p-5 transition-transform hover:-translate-y-1"
                >
                  {/* Signature #ec7834 Tangerine Circle Icon from lionheartadvertising.com */}
                  <div className="flex size-14 items-center justify-center rounded-full bg-[#ec7834] text-white shadow-md">
                    <Icon className="size-6" />
                  </div>
                  <h4 className="mt-4 text-base font-bold leading-snug text-[#0b3655]">
                    {p.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#0b3655]/75">
                    {p.desc}
                  </p>
                </div>
              )
            })}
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
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#ec7834] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#d4621f]"
            >
              Claim Your Territory Now
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
