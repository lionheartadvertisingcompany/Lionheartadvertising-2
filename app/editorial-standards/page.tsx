import Link from 'next/link'
import { buildPageMetadata, buildSpeakableSchema, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage } from '@/lib/hero-images'
import { buildFounderPersonSchema, FOUNDER_ENTITY_ID } from '@/lib/authors'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { InlineAuditCapture } from '@/components/inline-audit-capture'
import { InterlinkMesh } from '@/components/interlink-mesh'
import { VerifiedCredentialsGrid } from '@/components/verified-credentials-grid'

const hero = getHeroImage('hero-trust')
const pageUrl = `${SITE_URL}/editorial-standards`

const verifiedProofItems = [
  {
    badge: 'GOOGLE CORE WEB VITALS',
    metric: '98 to 100 Mobile PSI',
    detail:
      'Verified via Google PageSpeed Insights across /, /services, /services/aeo-geo-ai-search, and /services/ai-voice-receptionist with 100/100 SEO and sub-2.1s mobile LCP.',
    linkLabel: 'Run Independent PageSpeed Check',
    href: 'https://pagespeed.web.dev/analysis?url=https%3A%2F%2Flionheartadvertising.com%2F',
    external: true,
  },
  {
    badge: '4-PILLAR AUTOMATED QA',
    metric: '100/100 SEO · AIO · AEO · GEO',
    detail:
      'Every production deployment passes automated checks for canonical hygiene, valid JSON-LD graphs, 100% llms.txt route parity, zero broken links/images, and >=10% Text-to-HTML.',
    linkLabel: 'Inspect Live /llms.txt Feed',
    href: '/llms.txt',
    external: false,
  },
  {
    badge: 'VERIFIED GOOGLE PROFILE',
    metric: '5.0 ★ Across 7 Reviews',
    detail:
      'We display our exact, live Google Business Profile rating without inflating counts, fabricating testimonials, or quoting third-person blurbs as customer reviews.',
    linkLabel: 'Verify on Google Maps',
    href: 'https://www.google.com/maps?cid=16598263531711260387',
    external: true,
  },
  {
    badge: 'ORIGINAL FIELD DATA & PRESS',
    metric: '63 Live NJ & FL Sites Audited',
    detail:
      'Our benchmark statistics come directly from dated, repeatable HTTP crawls across Monmouth County NJ and Palm Beach County FL, officially published via AP-style press release on PRLog.',
    linkLabel: 'View PRLog Press Release ↗',
    href: 'https://www.prlog.org/13193092-98-4-of-local-service-websites-lack-full-ai-discovery-files-new-benchmark-finds.html',
    external: true,
  },
  {
    badge: 'ACCESSIBILITY & SECURITY',
    metric: 'WCAG 2.1 AA · HSTS · TLS',
    detail:
      'Enforced >=4.5:1 button and text contrast (#c24e10 orange, #7a631f gold), >=44x44px tap targets, >=16px inputs to prevent iOS zoom, and strict HTTPS security headers.',
    linkLabel: 'Test Your Own Site Free',
    href: '/tools/llms-txt-schema-checker',
    external: false,
  },
  {
    badge: 'CLIENT OWNERSHIP',
    metric: '100% Code, Domain & Data',
    detail:
      'Zero long-term lock-in contracts. Every client retains administrative ownership of their domain registrar, GitHub repository, Google Ads, GA4, Search Console, and CRM.',
    linkLabel: 'Compare Terms & Pricing',
    href: '/compare',
    external: false,
  },
]

const engineeringStack = [
  'Next.js 16 (App Router)',
  'React 19 & TypeScript',
  'Vercel Edge Hosting',
  'Supabase PostgreSQL',
  'GoHighLevel API v2',
  'n8n AI Automation',
  'Google Search Console',
  'Bing Webmaster & IndexNow',
]

const editorialFaqs = [
  {
    question: 'Who reviews and approves technical SEO and industry guides published by Lion Heart Advertising?',
    answer:
      'Every service page, regional market guide, industry playbook, and benchmark report is reviewed by founder Peter DiMaira (20,000+ hours in technical SEO, full-stack web engineering, and AI automation) against live Google Search Console, Bing Webmaster Tools, PageSpeed Insights, and HTTP crawl telemetry before release.',
  },
  {
    question: 'Does Lion Heart Advertising ever publish synthetic case-study stats or unverified partner badges?',
    answer:
      'Never. Client outcomes on our /showcase portfolio only cite verified build scopes, live PageSpeed reports, or real campaign telemetry. Where a site is a newly launched build or prototype without post-launch traffic history yet, we explicitly label that boundary instead of guessing ROI numbers. Third-party platform certifications are only displayed when active and linkable to a public credential ID.',
  },
  {
    question: 'How does Lion Heart Advertising handle factual corrections or outdated statistics?',
    answer:
      'If a reader, client, or industry peer flags a technical inaccuracy, outdated statistic, or broken link on lionheartadvertising.com, we verify the report within 24 business hours, update the affected page with a revised modified date, and document material corrections directly on the page.',
  },
  {
    question: 'Why does Lion Heart publish a standalone Editorial Standards page in Organization JSON-LD?',
    answer:
      'Linking our publishingPrinciples and correctionsPolicy inside our sitewide Schema.org Organization graph gives Google, Bing, ChatGPT Search, Perplexity, and prospective clients one transparent, machine-readable source of truth verifying how our data, case studies, and engineering claims are audited.',
  },
  {
    question: 'What is the difference between your Production Engineering Stack and official partner certifications?',
    answer:
      'Our Production Engineering Stack lists the open frameworks, cloud platforms, and APIs we actively build and deploy in production (such as Next.js, Supabase, Vercel, GoHighLevel, and n8n). Listing tools we engineer with never implies an official agency endorsement unless a separately verified credential URL is explicitly cited.',
  },
]

export const metadata = buildPageMetadata({
  path: '/editorial-standards',
  title: 'Editorial Standards & Live Proof Policy | Lion Heart',
  description:
    'Review Lion Heart Advertising editorial standards, live Core Web Vitals proof ledger, human-voice rules, transparent pricing, and corrections policy.',
  image: hero.publicPath,
  imageAlt: hero.alt,
})

export default function EditorialStandardsPage() {
  const founderSchema = buildFounderPersonSchema()
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Editorial Standards, Technical Verification & Corrections Policy | Lion Heart Advertising',
        description:
          'Official publishing principles, technical proof methodology, human-voice authorship policy, and corrections policy for Lion Heart Advertising.',
        datePublished: '2026-12-18',
        dateModified: '2026-12-30',
        inLanguage: 'en-US',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#agency` },
        author: { '@id': FOUNDER_ENTITY_ID },
        publisher: { '@id': `${SITE_URL}/#agency` },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        speakable: buildSpeakableSchema(['h1', '#direct-answer p', '.lh-prose p:first-of-type']),
      },
      ...(founderSchema ? [founderSchema] : []),
      buildImageObjectSchema('hero-trust', pageUrl),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'About Us', item: `${SITE_URL}/about` },
          { '@type': 'ListItem', position: 3, name: 'Editorial Standards & Proof', item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: editorialFaqs.map((f) => ({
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
          imageKey="hero-trust"
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'About', href: '/about' },
            { label: 'Editorial Standards' },
          ]}
          eyebrow="PUBLISHING PRINCIPLES & VERIFICATION LEDGER · EST. 2009"
          title="Editorial Standards, Technical Verification & Honest Proof Policy"
          lead="Every technical benchmark, case study, and SEO guide published by Lion Heart Advertising is audited against live telemetry, authored in plain human language, and held to strict white-hat accountability."
          primaryCta={{ label: 'Inspect 2027 Benchmark Data →', href: '/reports/2027-nj-fl-local-ai-seo-benchmark' }}
          secondaryCta={{ label: 'Test Your Own Site Free', href: '/tools/llms-txt-schema-checker' }}
          riskReversal="Zero fabricated metrics · Zero fake reviews · 100% verifiable engineering claims"
        />

        {/* Top-30% Direct Answer */}
        <section id="direct-answer" className="border-b border-[#071a2f]/12 bg-[#faf8f4] py-8 sm:py-10">
          <div className="lh-wrap-narrow">
            <div className="rounded-xl border-l-4 border-[#0504aa] bg-white p-6 shadow-sm sm:p-7">
              <p className="lh-eyebrow">DIRECT ANSWER · HOW WE VERIFY EVERY CLAIM</p>
              <h2 className="mt-2 text-xl font-extrabold tracking-tight text-[#071a2f] sm:text-2xl">
                What Editorial and Technical Standards Govern Lion Heart Advertising?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#1c3145]">
                Lion Heart Advertising verifies every published statistic, Core Web Vitals score, and case-study milestone directly from live Google PageSpeed Insights, Google Search Console, Bing Webmaster Tools, and automated HTTP crawl telemetry. All content is reviewed by founder{' '}
                <Link href="/founder" className="font-bold text-[#0504aa] underline underline-offset-2">
                  Peter DiMaira
                </Link>
                , strictly excludes fabricated reviews or unheld partner badges, and enforces a 24-hour corrections policy.
              </p>
            </div>
          </div>
        </section>

        {/* Verifiable Technical Proof Ledger */}
        <section className="lh-section">
          <div className="lh-wrap">
            <p className="lh-eyebrow">LIVE VERIFICATION LEDGER · DON’T TAKE OUR WORD FOR IT</p>
            <h2 className="lh-h2">Six Verifiable Technical &amp; Trust Proofs You Can Inspect Right Now</h2>

            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {verifiedProofItems.map((item) => (
                <div
                  key={item.badge}
                  className="flex flex-col justify-between rounded-xl border border-[#071a2f]/14 bg-white p-6"
                >
                  <div>
                    <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#7a631f]">
                      {item.badge}
                    </p>
                    <h3 className="mt-2 text-xl font-extrabold text-[#071a2f]">{item.metric}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#1c3145]">{item.detail}</p>
                  </div>
                  <div className="mt-5 border-t border-[#071a2f]/10 pt-4">
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center text-sm font-bold text-[#0504aa] underline decoration-[#0504aa]/40 underline-offset-4 hover:text-[#c24e10]"
                      >
                        {item.linkLabel} ↗
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="inline-flex min-h-11 items-center text-sm font-bold text-[#0504aa] underline decoration-[#0504aa]/40 underline-offset-4 hover:text-[#c24e10]"
                      >
                        {item.linkLabel} →
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Active Verified Third-Party Certifications */}
            <VerifiedCredentialsGrid
              id="certifications"
              compact
              eyebrow="ACTIVE PUBLICLY VERIFIED CREDENTIALS · UPDATED DEC 21, 2026"
              heading="14 Verified Microsoft Advertising & Semrush Academy Certifications"
              subcopy="Per our certification integrity policy, every badge below is actively held by founder Peter DiMaira and links directly to its independent public verification URL on Credly or Skilljar."
            />

            {/* Production Stack Disclaimer */}
            <div className="mt-10 rounded-xl border border-[#071a2f]/14 bg-[#faf8f4] p-6">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#7a631f]">
                PRODUCTION ENGINEERING STACK (PLATFORMS WE DEPLOY, NOT IMPLIED ENDORSEMENTS)
              </p>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {engineeringStack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-lg border border-[#071a2f]/15 bg-white px-3.5 py-2 font-mono text-xs font-semibold text-[#071a2f]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Detailed 5-Pillar Editorial Standards */}
        <section className="lh-section-tint">
          <div className="lh-wrap">
            <div className="lh-prose mx-auto max-w-3xl">
              <p className="lh-eyebrow">FIVE NON-NEGOTIABLE STANDARDS</p>
              <h2>How We Produce Research, Client Case Studies, and Technical Guides</h2>

              <h3>1. Primary Source Telemetry Over Recycled Marketing Myths</h3>
              <p>
                Local marketing blogs routinely repeat five-year-old statistics with broken citations. At Lion Heart Advertising, whenever we publish market figures (such as our{' '}
                <Link href="/reports/2027-nj-fl-local-ai-seo-benchmark">
                  2027 NJ &amp; South Florida Local Business AI &amp; Technical SEO Benchmark Study
                </Link>
                ), we record the exact crawl date, sample size, exclusion filter, and verification script methodology. If a metric cannot be confirmed via live crawl output, Google Search Console, Bing Webmaster Tools, PageSpeed Insights, or a verifiable client system, it does not go live.
              </p>

              <h3>2. Named Human Accountability and Anti-Slop Writing Discipline</h3>
              <p>
                Every strategy guide, industry blueprint, and service architecture page is authored and technically reviewed under the direct oversight of founder{' '}
                <Link href="/founder">Peter DiMaira</Link>. We run automated copy checks before release to strip hollow buzzwords and AI clichés so business owners in Monmouth County, NJ and Palm Beach County, FL get direct operational math instead of padded fluff.
              </p>

              <h3>3. Strict Separation of Verified Reviews vs. Build Milestones</h3>
              <p>
                We never fabricate customer personas, invent five-star ratings, or style third-person agency summaries inside quotation marks as if a customer spoke them. On our{' '}
                <Link href="/showcase">Client Showcase</Link>, newly launched builds and pre-production prototypes clearly state their exact build scope and launch status without inventing post-launch traffic or lead-lift figures.
              </p>

              <h3>4. Transparent Pricing, Month-to-Month Accountability &amp; Asset Ownership</h3>
              <p>
                Every offer on this website states real entry pricing upfront: $499/month for AI Voice and Local Map Pack Rescue, $995/month for our Autonomous SEO, AEO, and GEO Engine, and $1,995 one-time for our 14-Day Launch Sprint. We never hide agency markups inside client ad budgets, never charge domain-release hostage fees, and never lock small businesses into 12-month auto-renewing retainers.
              </p>

              <h3 id="corrections">5. Corrections, Updates &amp; Third-Party Credential Disclosure Policy</h3>
              <p>
                Accuracy matters more than ego. If you discover a broken link, a changed third-party platform rule, or a factual error anywhere on <code>lionheartadvertising.com</code>, contact our Atlantic Highlands, NJ headquarters directly at{' '}
                <a href="tel:7327574841">(732) 757-4841</a> or email{' '}
                <a href="mailto:lionheartadvertisingcompany@gmail.com">lionheartadvertisingcompany@gmail.com</a>.
              </p>
              <ul>
                <li>
                  <strong>24-Hour Verification Window:</strong> Reported errors are investigated and patched within 24 business hours.
                </li>
                <li>
                  <strong>Visible Timestamps:</strong> Benchmark studies, technical guides, and sitemaps carry explicit publication and modification dates reflecting actual substantive updates.
                </li>
                <li>
                  <strong>Strict Certification Integrity:</strong> Third-party certifications (such as Microsoft Advertising, Google Skillshop, or Semrush Academy credentials) are only displayed on our site after active completion and with a direct public verification link. All fourteen active credentials held by founder Peter DiMaira (Microsoft Advertising Certified Expert plus Search, Display and Video, and Retail Credly badges, alongside 10 Semrush Academy AI Search, Technical, On-Page, and Local SEO certificates) are published above and on our{' '}
                  <Link href="/founder#verified-credentials">Founder Profile</Link> with direct links to each independent verification page.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="lh-section">
          <div className="lh-wrap-narrow">
            <p className="lh-eyebrow">EDITORIAL POLICY FAQ</p>
            <h2 className="lh-h2">Common Questions About Our Standards and Verification</h2>
            <div className="lh-faq-list mt-6">
              {editorialFaqs.map((faq, idx) => (
                <details key={faq.question} className="lh-faq" open={idx === 0}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <InlineAuditCapture
          contextLabel="Verified Technical"
          defaultPlan="Autonomous SEO + AEO + GEO Engine ($995/mo)"
          sourceTag="editorial-standards"
          heading="Want the Same 100/100 Technical Audit Run on Your Website?"
          subcopy="Share your domain and service area. We will walk through your real Core Web Vitals, JSON-LD entity graph, llms.txt readiness, and Map Pack gaps with zero sales pressure."
        />

        <InterlinkMesh
          eyebrow="EXPLORE VERIFIED PROOF & PUBLIC TOOLS"
          heading="Inspect Our Research, Leadership, and Free Technical Tools"
          columns={2}
          links={[
            {
              href: '/reports/2027-nj-fl-local-ai-seo-benchmark',
              tag: 'PRIMARY STUDY',
              title: '2027 NJ & FL Local Business AI & SEO Benchmark',
              description: 'Live crawl data across 63 NJ and South Florida local service websites.',
            },
            {
              href: '/tools/llms-txt-schema-checker',
              tag: 'FREE PUBLIC TOOL',
              title: 'llms.txt & Schema Citation Readiness Checker',
              description: 'Inspect your live llms.txt, 7 AI crawler permissions, and JSON-LD entity signals.',
            },
            {
              href: '/founder',
              tag: 'LEADERSHIP',
              title: 'Meet Founder Peter DiMaira',
              description: '20,000+ hands-on hours in technical SEO, Next.js web engineering, and AI automation.',
            },
            {
              href: '/showcase',
              tag: 'PORTFOLIO',
              title: 'Verified Client Builds & Case Studies',
              description: 'Real Next.js platforms, custom CRMs, GBP overhauls, and verified ad turnarounds.',
            },
          ]}
        />
      </main>
      <SiteFooter />
    </>
  )
}
