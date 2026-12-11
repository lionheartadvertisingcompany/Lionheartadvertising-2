import type { Metadata } from 'next'
import Link from 'next/link'
import { buildPageMetadata, buildSpeakableSchema, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage } from '@/lib/hero-images'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { AdBudgetCalculator } from '@/components/ad-budget-calculator'
import { InterlinkMesh } from '@/components/interlink-mesh'

const hero = getHeroImage('hero-compare')
const pageUrl = `${SITE_URL}/compare`

export const metadata: Metadata = buildPageMetadata({
  path: '/compare',
  title: 'Compare Lion Heart vs NJ Agencies & AI Vendors',
  description:
    'Side-by-side comparison of Lion Heart Advertising ($499–$995/mo) vs. legacy Monmouth County agencies, WordPress builds, and standalone AI voice wrappers.',
  image: hero.publicPath,
  imageAlt: hero.alt,
})

const agencyRows = [
  {
    feature: 'Monthly Investment',
    lionHeart: '$499/mo or $995/mo (transparent)',
    legacy: '$3,500–$15,000/mo retainer',
    wrapper: '$497–$750/mo CRM/Voice only',
  },
  {
    feature: 'One-Time Build Alternative',
    lionHeart: '$1,995 14-Day Next.js + AEO Sprint',
    legacy: '$15,000–$30,000+ (3–4 months)',
    wrapper: 'Template funnel (zero custom code)',
  },
  {
    feature: 'Contract Lock-In',
    lionHeart: 'Zero: strictly month-to-month',
    legacy: '6 to 12-month binding contract',
    wrapper: 'Monthly, but proprietary platform lock-in',
  },
  {
    feature: 'Web Stack & Core Web Vitals',
    lionHeart: 'Custom Next.js (100/100 CWV target)',
    legacy: 'Plugin-heavy WordPress / Divi / Elementor',
    wrapper: 'Generic hosted funnel builder',
  },
  {
    feature: 'AEO, GEO & Agent-Web Readiness',
    lionHeart: 'Custom JSON-LD @graph, Speakable, llms.txt & .md endpoints',
    legacy: 'Auto-generated Yoast/RankMath plugin file only',
    wrapper: 'None: no search or citation architecture',
  },
  {
    feature: '24/7 Bilingual AI Voice + Outbound',
    lionHeart: 'EN/ES Inbound + <30s Outbound + <60s SMS rescue',
    legacy: 'Not included (voicemail after 5 PM)',
    wrapper: 'English-only basic answering; no SEO/web stack',
  },
  {
    feature: 'Asset & Domain Ownership',
    lionHeart: '100% client ownership from Day 1',
    legacy: 'Often agency-hosted or proprietary theme lock-in',
    wrapper: 'Lost if you cancel sub-account subscription',
  },
  {
    feature: 'Live Technical Audit Cost',
    lionHeart: 'Free live server-side scanner + 9 free DIY SOPs',
    legacy: '$1,500+ standalone PDF audit fee',
    wrapper: 'Sales pitch call only',
  },
]

const compareFaqs = [
  {
    question: 'Why compare Lion Heart against both legacy Red Bank agencies and standalone AI receptionist vendors?',
    answer:
      'Business owners across Atlantic Highlands, Red Bank, Middletown, Holmdel, Freehold, and Delray Beach usually get forced into an expensive compromise: either pay a traditional agency $5,000+/month for a slow WordPress site with zero after-hours call capture, or buy a standalone $500–$750/month AI receptionist wrapper that cannot rank you on Google Maps or ChatGPT. Lion Heart unifies both halves cleanly at $499 to $995/month.',
  },
  {
    question: 'Do other Monmouth County agencies offer AEO, GEO, and llms.txt now?',
    answer:
      'Many agencies recently enabled an automated WordPress SEO plugin that outputs a generic llms.txt file: while keeping slow Elementor/Divi DOMs, thin doorway pages, and weak schema underneath. True AEO and GEO require fast Next.js rendering, connected @graph JSON-LD, Speakable markup, native .md Markdown endpoints, authentic corridor-specific copy, and real entity authority.',
  },
  {
    question: 'What if we want a fast Next.js website without signing up for a monthly plan right away?',
    answer:
      'Choose our productized 14-Day Next.js + AEO Foundation Sprint for $1,995 one-time. You receive a custom, sub-second Next.js site with validated Schema.org markup, llms.txt, Google Business Profile tuning, and 100% domain/codebase ownership with zero ongoing monthly commitment.',
  },
  {
    question: 'How does Lion Heart handle paid ads (Google, LSA, Microsoft Bing, and Meta) compared to big PPC retainers?',
    answer:
      'Instead of charging inflated percentage-of-spend retainers while sending clicks to slow pages and unanswered phones, we build fast conversion landing pages first, capture 30–45% cheaper desktop CPCs via Microsoft (Bing) Ads alongside Google Search/LSA, and connect every lead to instant follow-up: lowering Cost Per Acquisition by $50+ per lead in verified client campaigns.',
  },
]

export default function ComparePage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Compare Lion Heart Advertising vs Legacy NJ Agencies & AI Wrappers',
        description:
          'Transparent side-by-side comparison of Lion Heart Advertising against legacy Monmouth County WordPress retainers and single-tool AI voice wrappers.',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#agency` },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        speakable: buildSpeakableSchema(['h1', '.lh-prose p:first-of-type', '.lh-prose blockquote']),
      },
      buildImageObjectSchema('hero-compare', pageUrl),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Agency Comparison', item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: compareFaqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteHeader />
      <main id="main-content">
        <PageHero
          imageKey="hero-compare"
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Compare Agencies' },
          ]}
          eyebrow="HEAD-TO-HEAD BENCHMARK // MONMOUTH COUNTY NJ & SOUTH FLORIDA"
          title="Compare Lion Heart vs. Legacy Retainers & AI Wrappers"
          lead="Before signing a 12-month WordPress retainer or bolting on another disconnected CRM subscription, inspect the exact technical, pricing, and ownership differences side by side."
          primaryCta={{ label: 'Run Free Live AI Audit ↗', href: '/#ai-audit' }}
          secondaryCta={{ label: 'Call (732) 757-4841', href: 'tel:7327574841', isTel: true }}
        />

        {/* Head-to-Head Matrix */}
        <section className="lh-section-tint">
          <div className="lh-wrap">
            <div className="max-w-3xl">
              <p className="lh-eyebrow">SIDE-BY-SIDE MATRIX // 2026 REALITY CHECK</p>
              <h2 className="lh-h2">How Lion Heart Compares Against Both Ends of the Market</h2>
              <p className="mt-3 text-base text-[#3f5368]">
                Evaluated across Atlantic Highlands, Red Bank, Middletown, Holmdel, Freehold, Manalapan, and Delray Beach agencies.
              </p>
            </div>

            <div className="mt-8 overflow-x-auto rounded-2xl border border-[#071a2f]/15 bg-white shadow-sm">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#071a2f]/10 bg-[#071a2f] text-white">
                    <th className="p-4 font-mono text-xs uppercase tracking-wider text-white/80">
                      Evaluation Factor
                    </th>
                    <th className="bg-[#0504aa] p-4 font-mono text-xs uppercase tracking-wider text-[#dd9933]">
                      Lion Heart Advertising
                    </th>
                    <th className="p-4 font-mono text-xs uppercase tracking-wider text-white/80">
                      Legacy Full-Service Agencies
                    </th>
                    <th className="p-4 font-mono text-xs uppercase tracking-wider text-white/80">
                      Single-Tool AI / CRM Wrappers
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#071a2f]/10">
                  {agencyRows.map((row) => (
                    <tr key={row.feature} className="hover:bg-[#f6f7f9]/70">
                      <th scope="row" className="p-4 font-bold text-[#071a2f]">
                        {row.feature}
                      </th>
                      <td className="bg-[#0504aa]/5 p-4 font-semibold text-[#0504aa]">
                        ✓ {row.lionHeart}
                      </td>
                      <td className="p-4 text-[#3f5368]">{row.legacy}</td>
                      <td className="p-4 text-[#3f5368]">{row.wrapper}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Interactive Multi-Channel Ad Budget Calculator */}
        <section id="ad-calculator" className="lh-section">
          <div className="lh-wrap">
            <AdBudgetCalculator />
          </div>
        </section>

        {/* Deep Editorial Breakdown */}
        <section className="lh-section-tint">
          <div className="lh-wrap-narrow">
            <article className="lh-prose">
              <p className="lh-eyebrow">WHY ONE UNIFIED STACK BEATS THREE DISCONNECTED VENDORS</p>
              <h2>What Local Owners Actually Lose When Marketing &amp; Call Capture Are Split</h2>
              <p>
                Walk into almost any growing home-service contractor, medical practice, or law firm from Atlantic Highlands (07716) and Red Bank (07701) out to Freehold, Edison, or Delray Beach, FL and you will see the exact same financial leak: three different monthly invoices that never share data. One shop maintains an aging WordPress template, a second vendor manages Google Ads without fixing mobile load speeds, and a third tool answers phones without knowing which towns or keywords generated the call.
              </p>
              <blockquote>
                <strong>Bottom-Line Math:</strong> Replacing a $4,500/month legacy agency retainer with Lion Heart’s $995/month Autonomous SEO + AEO + GEO + AI Voice Engine returns over $42,000/year straight to your operating margin: while upgrading you from slow WordPress plugins to sub-second Next.js architecture and 100% asset ownership.
              </blockquote>
              <h3>When Should You Choose the $1,995 14-Day Launch Sprint vs. Monthly Growth?</h3>
              <ul>
                <li>
                  <strong>Choose the $1,995 14-Day Launch Sprint</strong> if your immediate bottleneck is an embarrassing, slow WordPress site and you want a permanent, client-owned Next.js + AEO/GEO rebuild with zero recurring contract.
                </li>
                <li>
                  <strong>Choose the $499/mo AI Voice &amp; Map Pack Rescue</strong> if you already get traffic and calls across Monmouth County or South Florida, but after-hours voicemails, slow callbacks, and weak Google Maps visibility are leaking jobs daily.
                </li>
                <li>
                  <strong>Choose the $995/mo Autonomous SEO + AEO + GEO Engine</strong> when you want the entire stack: Next.js site, continuous AEO/GEO entity updates, native <code>.md</code> agent endpoints, Google Business Profile cadence, and 24/7 bilingual call capture: working as one accountable system.
                </li>
              </ul>
              <p>
                Still want to sanity-check your current agency’s numbers? Call our Atlantic Highlands headquarters at{' '}
                <a href="tel:7327574841">(732) 757-4841</a>, run our{' '}
                <Link href="/#ai-audit">Free Live Domain AI Scanner</Link>, or inspect our{' '}
                <Link href="/showcase">verified NJ &amp; FL client case studies</Link>.
              </p>
            </article>

            <div className="mt-14 border-t border-[#071a2f]/10 pt-12">
              <p className="lh-eyebrow">COMPARISON FAQ // HONEST ANSWERS</p>
              <h2 className="lh-h2">Common Questions When Switching Agencies</h2>
              <div className="lh-faq-list mt-6">
                {compareFaqs.map((faq, idx) => (
                  <details key={faq.question} className="lh-faq" open={idx === 0}>
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <InterlinkMesh
          eyebrow="VERIFY BEFORE YOU SWITCH"
          heading="Inspect Our Technical Architecture & Free DIY Guides"
          links={[
            {
              href: '/tools/seo-vs-ppc-roi-calculator',
              tag: 'Free ROI Tool',
              title: 'SEO vs. Google Ads Break-Even Calculator',
              description: 'Model month by month when $995/mo compounding SEO + AEO beats $4,000+/mo PPC clicks.',
            },
            {
              href: '/showcase/aastro-roofing',
              tag: 'Verified Proof',
              title: 'AASTRO Roofing: +300% Organic & -$50+ CPA',
              description: 'Read our verified South Florida roofing SEO and paid search turnaround.',
            },
            {
              href: '/diy',
              tag: '9 Free SOPs',
              title: 'Free DIY Marketing Outsourcing Blueprints',
              description: 'See every step transparently: zero agency black boxes or hidden markups.',
            },
          ]}
        />
      </main>
      <SiteFooter />
    </>
  )
}
