import Link from 'next/link'
import { buildPageMetadata, buildSpeakableSchema, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage } from '@/lib/hero-images'
import { buildFounderPersonSchema, FOUNDER_ENTITY_ID } from '@/lib/authors'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { LlmsSchemaChecker } from '@/components/llms-schema-checker'
import { InlineAuditCapture } from '@/components/inline-audit-capture'
import { InterlinkMesh } from '@/components/interlink-mesh'

const hero = getHeroImage('hero-aeo-geo')
const pageUrl = `${SITE_URL}/tools/llms-txt-schema-checker`

const checkerFaqs = [
  {
    question: 'What does this free llms.txt and Schema Citation Readiness Checker test?',
    answer:
      'It runs a live, read-only HTTP inspection of any public website to check for valid Markdown /llms.txt and /llms-full.txt files, evaluates /robots.txt rules across 7 major AI search crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google-Extended, and Applebot-Extended), parses all application/ld+json blocks for 8 core E-E-A-T entity signals, measures Text-to-HTML ratio, and generates a customized starter llms.txt template.',
  },
  {
    question: 'Why does the checker flag WordPress plugin llms.txt dumps differently from curated files?',
    answer:
      'In our December 2026 benchmark of 63 NJ and South FL local businesses, nearly a third of sites with an /llms.txt file only published a generic SEO plugin export listing raw blog URLs without business entity facts, pricing, or service counties. Answer Engines extract cleaner citations when your llms.txt states verified services, addresses, phone numbers, and canonical hub links in plain Markdown.',
  },
  {
    question: 'Does allowing GPTBot and PerplexityBot in robots.txt hurt traditional Google SEO?',
    answer:
      'No. Explicitly welcoming OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, and Google-Extended alongside Googlebot and Bingbot simply ensures AI search retrieval crawlers can verify your canonical pricing, service areas, and FAQ answers instead of guessing from outdated third-party directories.',
  },
  {
    question: 'Which Schema.org JSON-LD nodes matter most for local business AI citations?',
    answer:
      'Connect Organization or a specialized LocalBusiness subtype with verified NAP and GeoCoordinates, a linked Person node for your founder or principal practitioner, visible-parity FAQPage questions, Service and Offer nodes, SpeakableSpecification CSS selectors, BreadcrumbList, and sameAs links pointing to your verified Google Business Profile and social profiles.',
  },
  {
    question: 'Is this tool really free with no email gate?',
    answer:
      'Yes. You can test your own website and compare local competitors as many times as you like with zero login or email required. If you want our Atlantic Highlands, NJ and Delray Beach, FL engineers to rebuild your site and wire every AEO and GEO signal cleanly, you can request a free 15-minute walkthrough below.',
  },
]

export const metadata = buildPageMetadata({
  path: '/tools/llms-txt-schema-checker',
  title: 'Free llms.txt & Schema AI Readiness Checker | Lion Heart',
  description:
    'Test any live website for llms.txt, llms-full.txt, 7 AI crawler rules in robots.txt, and E-E-A-T JSON-LD schema, plus download a starter llms.txt free.',
  image: hero.publicPath,
  imageAlt: hero.alt,
})

export default function LlmsSchemaCheckerPage() {
  const founderSchema = buildFounderPersonSchema()
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Free llms.txt & Schema Citation Readiness Checker',
        description:
          'Test any live website for llms.txt, llms-full.txt, 7 AI crawler rules in robots.txt, and E-E-A-T JSON-LD schema, plus download a starter llms.txt free.',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${pageUrl}#app` },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        speakable: buildSpeakableSchema(['h1', '#direct-answer p', '.lh-prose p:first-of-type']),
      },
      {
        '@type': 'WebApplication',
        '@id': `${pageUrl}#app`,
        name: 'Free llms.txt & Schema Citation Readiness Checker',
        url: pageUrl,
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Web',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        author: { '@id': FOUNDER_ENTITY_ID },
        provider: { '@id': `${SITE_URL}/#agency` },
        description:
          'Free live inspection utility auditing any public website for Markdown llms.txt, llms-full.txt, 7 AI crawler permissions in robots.txt, connected Schema.org JSON-LD E-E-A-T entities, and Text-to-HTML ratio.',
      },
      ...(founderSchema ? [founderSchema] : []),
      buildImageObjectSchema('hero-aeo-geo', pageUrl),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'AEO & GEO Services', item: `${SITE_URL}/services/aeo-geo-ai-search` },
          { '@type': 'ListItem', position: 3, name: 'llms.txt & Schema Checker', item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: checkerFaqs.map((f) => ({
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
          imageKey="hero-aeo-geo"
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'AEO & GEO', href: '/services/aeo-geo-ai-search' },
            { label: 'llms.txt & Schema Checker' },
          ]}
          eyebrow="FREE PUBLIC AEO / GEO UTILITY · NO EMAIL GATE"
          title="Free llms.txt & Schema Citation Readiness Checker"
          lead="Audit any live website in seconds for valid llms.txt, llms-full.txt, 7 AI crawler permissions in robots.txt, connected JSON-LD E-E-A-T entities, and Text-to-HTML code bloat, plus download a ready-to-edit starter llms.txt."
          primaryCta={{ label: 'Read 2027 NJ & FL Study →', href: '/reports/2027-nj-fl-local-ai-seo-benchmark' }}
          secondaryCta={{ label: 'Explore $995/mo AEO Engine', href: '/services/aeo-geo-ai-search' }}
          riskReversal="100% live HTTP inspection · Zero signup required · Built by Lion Heart Advertising engineers"
        />

        {/* Top-30% Direct Answer */}
        <section id="direct-answer" className="border-b border-[#071a2f]/12 bg-[#faf8f4] py-8 sm:py-10">
          <div className="lh-wrap-narrow">
            <div className="rounded-xl border-l-4 border-[#0504aa] bg-white p-6 shadow-sm sm:p-7">
              <p className="lh-eyebrow">DIRECT ANSWER · HOW AI SEARCH ENGINES VERIFY YOUR SITE</p>
              <h2 className="mt-2 text-xl font-extrabold tracking-tight text-[#071a2f] sm:text-2xl">
                How Do You Check Whether ChatGPT, Perplexity, and Google AI Overviews Can Cite Your Website?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#1c3145]">
                Run a live check across four machine-readable layers: a valid Markdown <code>/llms.txt</code> (and companion <code>/llms-full.txt</code>), explicit <code>/robots.txt</code> access for OAI-SearchBot, GPTBot, PerplexityBot, and ClaudeBot, error-free connected Schema.org JSON-LD (<code>LocalBusiness</code>, <code>Person</code>, <code>FAQPage</code>, <code>SpeakableSpecification</code>, and <code>sameAs</code>), and clean semantic HTML above a 10% Text-to-HTML ratio.
              </p>
            </div>
          </div>
        </section>

        {/* Interactive Checker */}
        <section className="lh-section">
          <div className="lh-wrap">
            <LlmsSchemaChecker />

            <div className="lh-prose mx-auto mt-14 max-w-3xl">
              <p className="lh-eyebrow">HOW TO ACT ON YOUR AUDIT SCORE</p>
              <h2>Why Most Local Websites Score Below 50/100 on AI Citation Readiness</h2>
              <p>
                When Lion Heart Advertising audited 63 active local service websites across Monmouth County, NJ and Palm Beach County, FL in our{' '}
                <Link href="/reports/2027-nj-fl-local-ai-seo-benchmark">
                  2027 NJ &amp; South Florida Local Business AI &amp; Technical SEO Benchmark Study
                </Link>
                , four recurring technical gaps showed up on nearly every legacy template:
              </p>
              <ul>
                <li>
                  <strong>Missing or broken llms.txt feeds (65.1% missing; 98.4% missing llms-full.txt):</strong> Even when a WordPress SEO plugin adds a basic file, it typically omits pricing, phone numbers, verified counties served, and entity relationships.
                </li>
                <li>
                  <strong>Missing FAQPage and Speakable schema (76.2% and 96.8% missing):</strong> Without structured Q&amp;A pairs matching visible on-page answers, Answer Engines scrape national lead-aggregator directories instead of quoting your business directly.
                </li>
                <li>
                  <strong>Anonymous publishing with zero Person schema (74.6% missing):</strong> Linking a named founder, doctor, contractor, or attorney via a canonical <code>Person</code> node reinforces Experience and Expertise signals across Google and Bing.
                </li>
                <li>
                  <strong>Page-builder HTML bloat below 10% Text-to-HTML (71.4% failing):</strong> Heavy themes averaging 261 KB of raw HTML bury core answers under nested layout markup and slow mobile parsing.
                </li>
              </ul>

              <h3>What Each of the Four AI Citation Layers Checks</h3>
              <p>
                Every live scan inspects your public server responses the same way search engines and retrieval bots read your domain. Fixing all four layers together prevents conflicting signals between your raw HTML, your structured data, and your Markdown summary files:
              </p>
              <ul>
                <li>
                  <strong>Layer 1: Curated /llms.txt and /llms-full.txt Markdown feeds.</strong> The checker verifies HTTP 200 delivery, plain text or Markdown content headers, structured headings, and real business facts instead of an empty directory list or accidental HTML error page.
                </li>
                <li>
                  <strong>Layer 2: Explicit /robots.txt access for seven AI crawlers.</strong> Many hosting firewalls and legacy security plugins quietly block OAI-SearchBot, ChatGPT-User, GPTBot, PerplexityBot, ClaudeBot, Google-Extended, or Applebot-Extended by default. Confirming open crawl rules ensures answer engines fetch live pricing and office locations directly from your domain.
                </li>
                <li>
                  <strong>Layer 3: Connected Schema.org JSON-LD entity nodes.</strong> Rather than dropping isolated snippets on random templates, connect your Organization or LocalBusiness record to verified PostalAddress and GeoCoordinates fields, a named Person author profile, visible-parity FAQPage answers, SpeakableSpecification selectors, and sameAs links matching your Google Business Profile.
                </li>
                <li>
                  <strong>Layer 4: Fast server-rendered HTML above 10% Text-to-HTML.</strong> Clean semantic markup keeps page weight low on mobile devices and helps crawlers index your core copy without parsing hundreds of kilobytes of nested page-builder wrappers.
                </li>
              </ul>

              <h3>How to Deploy Your Generated Starter llms.txt in 5 Minutes</h3>
              <ol>
                <li>
                  Download or copy the starter Markdown file generated above and replace the bracketed placeholders with your verified address, phone number, Google Maps CID link, and primary service areas.
                </li>
                <li>
                  Place <code>llms.txt</code> directly in your website’s public root directory (<code>/public/llms.txt</code> in Next.js or the web root on WordPress/static hosting) so it resolves with HTTP 200 and <code>text/plain</code> or <code>text/markdown</code> content type.
                </li>
                <li>
                  Pair it with a connected <code>@graph</code> JSON-LD block containing <code>LocalBusiness</code>, <code>Person</code>, <code>FAQPage</code>, and <code>sameAs</code> links, then re-run this tool to verify your updated readiness score.
                </li>
              </ol>

              <p>
                Want a complete step-by-step technical tutorial? Read our deep dive on{' '}
                <Link href="/blog/llms-txt-schema-markup-guide-for-local-businesses">
                  llms.txt and Connected JSON-LD Schema for Local Businesses
                </Link>{' '}
                or inspect our{' '}
                <Link href="/editorial-standards">Editorial Standards &amp; Live Proof Policy</Link>.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="lh-section-tint">
          <div className="lh-wrap-narrow">
            <p className="lh-eyebrow">CHECKER FAQ</p>
            <h2 className="lh-h2">Common Questions About llms.txt, AI Bots &amp; Schema Verification</h2>
            <div className="lh-faq-list mt-6">
              {checkerFaqs.map((faq, idx) => (
                <details key={faq.question} className="lh-faq" open={idx === 0}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <InlineAuditCapture
          contextLabel="AEO & Schema Repair"
          defaultPlan="Autonomous SEO + AEO + GEO Engine ($995/mo)"
          sourceTag="llms-schema-checker"
          heading="Scored Under 80/100? Let Our NJ & FL Engineers Wire Every Layer Cleanly."
          subcopy="We build sub-second Next.js websites with 100% llms.txt parity, valid connected JSON-LD entity graphs, and 24/7 AI Voice capture, month-to-month with full code ownership."
        />

        <InterlinkMesh
          eyebrow="NEXT STEPS FOR AI SEARCH AUTHORITY"
          heading="Explore Benchmark Research, Calculators & Done-For-You AEO"
          columns={2}
          links={[
            {
              href: '/reports/2027-nj-fl-local-ai-seo-benchmark',
              tag: 'ORIGINAL DATA',
              title: '2027 NJ & FL Local Business AI & SEO Benchmark',
              description: 'Compare your score against 63 audited NJ and South Florida service websites.',
            },
            {
              href: '/services/aeo-geo-ai-search',
              tag: 'AEO & GEO ENGINE',
              title: 'Answer Engine & ChatGPT Citation Engineering',
              description: 'Turn technical entity architecture into named citations across ChatGPT, Perplexity, and Gemini.',
            },
            {
              href: '/tools/seo-vs-ppc-roi-calculator',
              tag: 'ROI CALCULATOR',
              title: 'SEO vs. Google Ads Break-Even Calculator',
              description: 'Model when owned organic and AI traffic beats $4,000+/mo rented click costs.',
            },
            {
              href: '/editorial-standards',
              tag: 'VERIFICATION',
              title: 'Editorial Standards & Live Proof Ledger',
              description: 'See how Lion Heart verifies Core Web Vitals, schema accuracy, and honest client metrics.',
            },
          ]}
        />
      </main>
      <SiteFooter />
    </>
  )
}
