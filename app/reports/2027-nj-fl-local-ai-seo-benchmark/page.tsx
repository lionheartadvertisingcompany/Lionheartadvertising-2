import Link from 'next/link'
import { buildPageMetadata, buildSpeakableSchema, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage } from '@/lib/hero-images'
import { buildFounderPersonSchema, FOUNDER_ENTITY_ID } from '@/lib/authors'
import {
  BENCHMARK_2027_META,
  BENCHMARK_HEADLINE_GAPS,
  BENCHMARK_OVERALL,
  BENCHMARK_REGIONS,
  BENCHMARK_VERTICALS,
} from '@/lib/benchmark-2027-data'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { CopyCitationBox } from '@/components/copy-citation-box'
import { InlineAuditCapture } from '@/components/inline-audit-capture'
import { InterlinkMesh } from '@/components/interlink-mesh'

const hero = getHeroImage('hero-aeo-geo')
const pageUrl = `${SITE_URL}/reports/2027-nj-fl-local-ai-seo-benchmark`

const studyFaqs = [
  {
    question: 'How were the 63 New Jersey and South Florida websites selected and audited?',
    answer:
      'On December 18, 2026, Lion Heart Advertising ran an automated, read-only HTTP crawl across 69 active local service-business domains spanning Monmouth and Central New Jersey plus Palm Beach County, Florida. Six domains returned timeouts, non-HTML responses, or bot-interstitial pages and were excluded so every statistic reflects clean, verified HTTP 200 homepage HTML, robots.txt, llms.txt, llms-full.txt, and sitemap.xml telemetry across 63 live sites (35 NJ and 28 FL).',
  },
  {
    question: 'Why did 71.4% of audited NJ and FL service websites fail the 10% Text-to-HTML ratio check?',
    answer:
      'Nearly half of the audited sites (49.2%) run WordPress themes layered with visual page builders, inline scripts, and nested wrappers, pushing average homepage HTML weight to 261 KB (300 KB in South Florida). When raw markup balloons faster than visible copy, Semrush and technical crawlers flag low Text-to-HTML ratios and slower mobile parsing.',
  },
  {
    question: 'Is publishing an auto-generated plugin llms.txt file enough for ChatGPT and Perplexity citations?',
    answer:
      'Not on its own. While 22 of 63 audited sites (34.9%) served a valid Markdown llms.txt file, 7 of those 22 were generic plugin defaults with no pricing, service area coordinates, or canonical entity summary, and 98.4% (62 of 63) lacked a companion llms-full.txt feed. Two additional sites had broken files: one echoed robots.txt at /llms.txt and another accidentally uploaded raw Python code.',
  },
  {
    question: 'Which industry showed the largest E-E-A-T and AI schema gaps in this benchmark?',
    answer:
      'Healthcare, Dental, and Med-Spa clinics showed the steepest FAQPage gap (93.3% missing) and highest llms.txt absence (73.3% missing), while Legal Services had the worst code-bloat rate (80.0% below 10% Text-to-HTML, 6.2% average ratio) and 80.0% missing Person schema despite operating in a strict Your Money or Your Life (YMYL) category.',
  },
  {
    question: 'How do Monmouth County NJ businesses compare with Palm Beach County FL businesses on AI readiness?',
    answer:
      'Both regions tied identically at 71.4% failing the 10% Text-to-HTML threshold and nearly tied on missing valid llms.txt (65.7% in NJ vs. 64.3% in FL). However, Palm Beach County businesses adopted FAQPage schema (35.7% vs. 14.3% in NJ), explicit robots.txt AI crawler allowances (17.9% vs. 5.7% in NJ), and sameAs entity links (78.6% vs. 48.6% in NJ) at roughly double to triple New Jersey rates.',
  },
  {
    question: 'How can a local business owner test their own website against these exact benchmark checks?',
    answer:
      'Run our free public llms.txt and Schema Citation Readiness Checker at /tools/llms-txt-schema-checker to inspect your live llms.txt, llms-full.txt, 7 AI crawler permissions in robots.txt, JSON-LD entity nodes, and Text-to-HTML ratio in seconds, with zero login or email gate.',
  },
]

export const metadata = buildPageMetadata({
  path: '/reports/2027-nj-fl-local-ai-seo-benchmark',
  title: '2027 NJ & FL Local AI & SEO Benchmark Study | Lion Heart',
  description:
    'Live crawl benchmark of 63 NJ and South FL local service sites measuring llms.txt, FAQPage, Person schema, AI bot rules, and code bloat.',
  type: 'article',
  image: hero.publicPath,
  imageAlt: hero.alt,
})

export default function Benchmark2027ReportPage() {
  const founderSchema = buildFounderPersonSchema()
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Report',
        '@id': `${pageUrl}#report`,
        url: pageUrl,
        headline: BENCHMARK_2027_META.studyTitle,
        name: BENCHMARK_2027_META.studyTitle,
        description:
          'Primary live HTTP benchmark auditing 63 local service-business websites across Monmouth County NJ (n = 35) and Palm Beach County FL (n = 28) for AI search readiness, llms.txt, connected Schema.org JSON-LD, robots.txt AI crawler access, and HTML efficiency.',
        datePublished: BENCHMARK_2027_META.crawledAt,
        dateModified: '2026-12-30',
        inLanguage: 'en-US',
        sameAs:
          'https://www.prlog.org/13193092-98-4-of-local-service-websites-lack-full-ai-discovery-files-new-benchmark-finds.html',
        author: { '@id': FOUNDER_ENTITY_ID },
        publisher: { '@id': `${SITE_URL}/#agency` },
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
        image: { '@id': `${pageUrl}#primaryimage` },
        about: [
          { '@type': 'Thing', name: 'Answer Engine Optimization (AEO)' },
          { '@type': 'Thing', name: 'Generative Engine Optimization (GEO)' },
          { '@type': 'Thing', name: 'Technical SEO Benchmark' },
          { '@type': 'Thing', name: 'llms.txt Adoption' },
        ],
        speakable: buildSpeakableSchema(['h1', '#direct-answer p', '.lh-prose p:first-of-type']),
      },
      {
        '@type': 'Dataset',
        '@id': `${pageUrl}#dataset`,
        name: '2027 NJ & South Florida Local Service Business AI & Technical SEO Telemetry Dataset (n = 63)',
        description:
          'Anonymized aggregate HTTP telemetry collected December 18, 2026 across 63 live NJ and FL local business websites covering Text-to-HTML ratio, median TTFB, CMS stack, llms.txt, llms-full.txt, robots.txt AI bot rules, FAQPage, LocalBusiness, Person, SpeakableSpecification, and sameAs schema adoption.',
        url: pageUrl,
        datePublished: BENCHMARK_2027_META.crawledAt,
        dateModified: BENCHMARK_2027_META.crawledAt,
        creator: { '@id': `${SITE_URL}/#agency` },
        author: { '@id': FOUNDER_ENTITY_ID },
        license: `${SITE_URL}/editorial-standards`,
        spatialCoverage: [
          { '@type': 'Place', name: 'Monmouth County, New Jersey' },
          { '@type': 'Place', name: 'Palm Beach County, Florida' },
        ],
        temporalCoverage: '2026-12-18',
        measurementTechnique:
          'Automated read-only HTTP GET crawl of homepage HTML, /robots.txt, /llms.txt, /llms-full.txt, and /sitemap.xml with manual Markdown verification of detected llms.txt endpoints.',
        variableMeasured: [
          'Text-to-HTML Ratio (%)',
          'Valid Markdown llms.txt Presence (%)',
          'llms-full.txt Presence (%)',
          'Explicit robots.txt AI Crawler Allow Rules (%)',
          'FAQPage JSON-LD Presence (%)',
          'Person E-E-A-T Schema Presence (%)',
          'SpeakableSpecification Presence (%)',
          'LocalBusiness & sameAs Entity Links (%)',
          'Median Server TTFB (ms)',
        ],
      },
      ...(founderSchema ? [founderSchema] : []),
      buildImageObjectSchema('hero-aeo-geo', pageUrl),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'AEO & GEO Services', item: `${SITE_URL}/services/aeo-geo-ai-search` },
          { '@type': 'ListItem', position: 3, name: '2027 NJ & FL AI SEO Benchmark', item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: studyFaqs.map((f) => ({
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
            { label: '2027 NJ & FL Benchmark Study' },
          ]}
          eyebrow="ORIGINAL FIELD RESEARCH · CRAWLED DECEMBER 18, 2026 · N = 63 LIVE SITES"
          title="2027 NJ & South Florida Local Business AI & Technical SEO Benchmark"
          lead="We audited 63 active local service websites across Monmouth County, NJ and Palm Beach County, FL to measure real-world llms.txt adoption, Schema.org E-E-A-T markup, AI crawler permissions, and HTML code bloat."
          primaryCta={{ label: 'Test Your Own Site Free →', href: '/tools/llms-txt-schema-checker' }}
          secondaryCta={{ label: 'Read Our Audit Standards', href: '/editorial-standards' }}
          riskReversal="100% live HTTP telemetry · Strictly anonymized aggregate data · Zero fabricated estimates"
        />

        {/* Top-30% Direct Answer & Author Verification Strip */}
        <section id="direct-answer" className="border-b border-[#071a2f]/12 bg-[#faf8f4] py-8 sm:py-10">
          <div className="lh-wrap-narrow">
            <div className="rounded-xl border-l-4 border-[#0504aa] bg-white p-6 shadow-sm sm:p-7">
              <p className="lh-eyebrow">EXECUTIVE SUMMARY · DIRECT ANSWER</p>
              <h2 className="mt-2 text-xl font-extrabold tracking-tight text-[#071a2f] sm:text-2xl">
                How Ready Are New Jersey and South Florida Local Businesses for AI Search in 2027?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#1c3145]">
                In Lion Heart Advertising’s December 18, 2026 live crawl of <strong>63 active NJ and South FL local service websites</strong> (35 Monmouth/Central NJ, 28 Palm Beach/South FL), <strong>71.4% failed the 10% Text-to-HTML ratio standard</strong>, <strong>76.2% lacked FAQPage schema</strong>, <strong>74.6% omitted Person author schema</strong>, <strong>96.8% lacked Speakable voice schema</strong>, and <strong>65.1% had no valid Markdown llms.txt file</strong> (with 98.4% missing llms-full.txt).
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#071a2f]/10 pt-3 text-xs text-[#4b5c6e]">
                <span>
                  Primary Researcher:{' '}
                  <Link href="/founder" className="font-bold text-[#0504aa] underline underline-offset-2">
                    Peter DiMaira
                  </Link>
                </span>
                <span>Crawl Date: {BENCHMARK_2027_META.crawledDisplayDate}</span>
                <span>
                  Verification Policy:{' '}
                  <Link href="/editorial-standards" className="font-bold text-[#0504aa] underline underline-offset-2">
                    Editorial &amp; Audit Standards
                  </Link>
                </span>
                <span>
                  Official Press Release:{' '}
                  <a
                    href="https://www.prlog.org/13193092-98-4-of-local-service-websites-lack-full-ai-discovery-files-new-benchmark-finds.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#0504aa] underline underline-offset-2"
                  >
                    Published on PRLog ↗
                  </a>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 4 Headline KPI Callouts */}
        <section className="lh-section">
          <div className="lh-wrap">
            <p className="lh-eyebrow">KEY FINDINGS AT A GLANCE</p>
            <h2 className="lh-h2">Four Structural Gaps Leaving Local Competitors Invisible to AI Answers</h2>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-[#071a2f]/14 bg-white p-6">
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#7a631f]">
                  CODE BLOAT (&lt;10% RATIO)
                </p>
                <p className="mt-2 text-4xl font-extrabold text-[#071a2f]">
                  {BENCHMARK_OVERALL.under10PctTextRatioPct}%
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#1c3145]">
                  {BENCHMARK_OVERALL.under10PctTextRatioCount} of {BENCHMARK_OVERALL.n} sites fell below 10% Text-to-HTML (avg HTML weight {BENCHMARK_OVERALL.avgHtmlKb} KB).
                </p>
              </div>

              <div className="rounded-xl border border-[#071a2f]/14 bg-white p-6">
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#7a631f]">
                  NO FAQPAGE JSON-LD
                </p>
                <p className="mt-2 text-4xl font-extrabold text-[#071a2f]">
                  {BENCHMARK_OVERALL.missingFaqSchemaPct}%
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#1c3145]">
                  {BENCHMARK_OVERALL.missingFaqSchemaCount} of {BENCHMARK_OVERALL.n} sites ship zero FAQPage structured answers (85.7% in NJ; 93.3% in dental/med-spas).
                </p>
              </div>

              <div className="rounded-xl border border-[#071a2f]/14 bg-white p-6">
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#7a631f]">
                  NO PERSON E-E-A-T NODE
                </p>
                <p className="mt-2 text-4xl font-extrabold text-[#071a2f]">
                  {BENCHMARK_OVERALL.missingPersonSchemaPct}%
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#1c3145]">
                  {BENCHMARK_OVERALL.missingPersonSchemaCount} of {BENCHMARK_OVERALL.n} sites never declare a named founder, doctor, or attorney Person entity in schema.
                </p>
              </div>

              <div className="rounded-xl border border-[#071a2f]/14 bg-white p-6">
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#7a631f]">
                  MISSING VALID LLMS.TXT
                </p>
                <p className="mt-2 text-4xl font-extrabold text-[#071a2f]">
                  {BENCHMARK_OVERALL.missingLlmsTxtPct}%
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#1c3145]">
                  {BENCHMARK_OVERALL.missingLlmsTxtCount} of {BENCHMARK_OVERALL.n} lacked valid Markdown llms.txt, and {BENCHMARK_OVERALL.missingLlmsFullTxtPct}% lacked llms-full.txt.
                </p>
              </div>
            </div>

            {/* Responsive Pure-CSS Bar Chart */}
            <div className="mt-12 rounded-2xl border border-[#071a2f]/14 bg-[#faf8f4] p-6 sm:p-8">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="lh-eyebrow">VISUAL GAP BREAKDOWN · N = 63 VERIFIED SITES</p>
                  <h3 className="mt-1 text-xl font-extrabold text-[#071a2f] sm:text-2xl">
                    Percentage of Audited NJ &amp; FL Local Websites Failing Each AI &amp; SEO Standard
                  </h3>
                </div>
                <p className="font-mono text-xs text-[#4b5c6e]">Lower bar = stronger readiness</p>
              </div>

              <div className="mt-6 space-y-5">
                {BENCHMARK_HEADLINE_GAPS.map((item) => (
                  <div key={item.label}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                      <span className="font-bold text-[#071a2f]">{item.label}</span>
                      <span className="font-mono text-xs font-bold text-[#c24e10]">
                        {item.gapPct.toFixed(1)}% ({item.countLabel})
                      </span>
                    </div>
                    <div
                      className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-[#071a2f]/10"
                      role="img"
                      aria-label={`${item.label}: ${item.gapPct}% (${item.countLabel})`}
                    >
                      <div
                        className="h-full rounded-full bg-[#0504aa]"
                        style={{ width: `${Math.min(100, item.gapPct)}%` }}
                      />
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#4b5c6e]">{item.whyItMatters}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Regional Comparison Table: NJ vs FL */}
        <section className="lh-section-tint">
          <div className="lh-wrap">
            <p className="lh-eyebrow">REGIONAL BENCHMARK · MONMOUTH COUNTY NJ VS. PALM BEACH COUNTY FL</p>
            <h2 className="lh-h2">Head-to-Head Comparison: New Jersey vs. South Florida vs. Lion Heart Standard</h2>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#1c3145]">
              Both coastal corridors share the exact same HTML bloat problem (71.4% failing the 10% ratio), yet South Florida service firms currently hold a clear head start on structured data and AI crawler configuration compared with Monmouth County peers.
            </p>

            <div className="mt-7 overflow-x-auto rounded-xl border border-[#071a2f]/14 bg-white">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#071a2f]/14 bg-[#071a2f] text-white">
                    <th className="px-4 py-3.5 font-bold">Measured Technical Signal</th>
                    <th className="px-4 py-3.5 font-bold">Monmouth / Central NJ (n={BENCHMARK_REGIONS[0].n})</th>
                    <th className="px-4 py-3.5 font-bold">Palm Beach / South FL (n={BENCHMARK_REGIONS[1].n})</th>
                    <th className="px-4 py-3.5 font-bold">Combined Sample (n={BENCHMARK_OVERALL.n})</th>
                    <th className="px-4 py-3.5 font-bold text-[#e8b84b]">Lion Heart Live Baseline</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#071a2f]/10 text-[#1c3145]">
                  <tr>
                    <td className="px-4 py-3 font-semibold text-[#071a2f]">Below 10% Text-to-HTML Ratio</td>
                    <td className="px-4 py-3 font-mono">{BENCHMARK_REGIONS[0].under10PctTextRatioPct}% ({BENCHMARK_REGIONS[0].under10PctTextRatioCount}/{BENCHMARK_REGIONS[0].n})</td>
                    <td className="px-4 py-3 font-mono">{BENCHMARK_REGIONS[1].under10PctTextRatioPct}% ({BENCHMARK_REGIONS[1].under10PctTextRatioCount}/{BENCHMARK_REGIONS[1].n})</td>
                    <td className="px-4 py-3 font-mono font-bold">{BENCHMARK_OVERALL.under10PctTextRatioPct}%</td>
                    <td className="px-4 py-3 font-mono font-bold text-[#0504aa]">0% fail (11.0% avg)</td>
                  </tr>
                  <tr className="bg-[#faf8f4]">
                    <td className="px-4 py-3 font-semibold text-[#071a2f]">Missing Valid Markdown /llms.txt</td>
                    <td className="px-4 py-3 font-mono">{BENCHMARK_REGIONS[0].missingLlmsTxtPct}%</td>
                    <td className="px-4 py-3 font-mono">{BENCHMARK_REGIONS[1].missingLlmsTxtPct}%</td>
                    <td className="px-4 py-3 font-mono font-bold">{BENCHMARK_OVERALL.missingLlmsTxtPct}%</td>
                    <td className="px-4 py-3 font-mono font-bold text-[#0504aa]">Valid + 100% parity</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-[#071a2f]">Missing /llms-full.txt Deep Feed</td>
                    <td className="px-4 py-3 font-mono">{BENCHMARK_REGIONS[0].missingLlmsFullTxtPct}%</td>
                    <td className="px-4 py-3 font-mono">{BENCHMARK_REGIONS[1].missingLlmsFullTxtPct}%</td>
                    <td className="px-4 py-3 font-mono font-bold">{BENCHMARK_OVERALL.missingLlmsFullTxtPct}%</td>
                    <td className="px-4 py-3 font-mono font-bold text-[#0504aa]">Live + .md endpoints</td>
                  </tr>
                  <tr className="bg-[#faf8f4]">
                    <td className="px-4 py-3 font-semibold text-[#071a2f]">Explicit AI Bot Welcome (robots.txt)</td>
                    <td className="px-4 py-3 font-mono">{BENCHMARK_REGIONS[0].explicitAiBotWelcomePct}%</td>
                    <td className="px-4 py-3 font-mono">{BENCHMARK_REGIONS[1].explicitAiBotWelcomePct}%</td>
                    <td className="px-4 py-3 font-mono font-bold">{BENCHMARK_OVERALL.explicitAiBotWelcomePct}%</td>
                    <td className="px-4 py-3 font-mono font-bold text-[#0504aa]">7/7 AI bots allowed</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-[#071a2f]">Missing FAQPage Schema</td>
                    <td className="px-4 py-3 font-mono">{BENCHMARK_REGIONS[0].missingFaqSchemaPct}%</td>
                    <td className="px-4 py-3 font-mono">{BENCHMARK_REGIONS[1].missingFaqSchemaPct}%</td>
                    <td className="px-4 py-3 font-mono font-bold">{BENCHMARK_OVERALL.missingFaqSchemaPct}%</td>
                    <td className="px-4 py-3 font-mono font-bold text-[#0504aa]">100% core coverage</td>
                  </tr>
                  <tr className="bg-[#faf8f4]">
                    <td className="px-4 py-3 font-semibold text-[#071a2f]">Missing Person / Author Schema</td>
                    <td className="px-4 py-3 font-mono">{BENCHMARK_REGIONS[0].missingPersonSchemaPct}%</td>
                    <td className="px-4 py-3 font-mono">{BENCHMARK_REGIONS[1].missingPersonSchemaPct}%</td>
                    <td className="px-4 py-3 font-mono font-bold">{BENCHMARK_OVERALL.missingPersonSchemaPct}%</td>
                    <td className="px-4 py-3 font-mono font-bold text-[#0504aa]">Linked Founder #id</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-[#071a2f]">Missing Speakable Voice Schema</td>
                    <td className="px-4 py-3 font-mono">{BENCHMARK_REGIONS[0].missingSpeakableSchemaPct}%</td>
                    <td className="px-4 py-3 font-mono">{BENCHMARK_REGIONS[1].missingSpeakableSchemaPct}%</td>
                    <td className="px-4 py-3 font-mono font-bold">{BENCHMARK_OVERALL.missingSpeakableSchemaPct}%</td>
                    <td className="px-4 py-3 font-mono font-bold text-[#0504aa]">Wired sitewide</td>
                  </tr>
                  <tr className="bg-[#faf8f4]">
                    <td className="px-4 py-3 font-semibold text-[#071a2f]">Missing sameAs Entity Links</td>
                    <td className="px-4 py-3 font-mono">{BENCHMARK_REGIONS[0].missingSameAsPct}%</td>
                    <td className="px-4 py-3 font-mono">{BENCHMARK_REGIONS[1].missingSameAsPct}%</td>
                    <td className="px-4 py-3 font-mono font-bold">{BENCHMARK_OVERALL.missingSameAsPct}%</td>
                    <td className="px-4 py-3 font-mono font-bold text-[#0504aa]">9 verified profiles</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-[#071a2f]">Median Server TTFB / Avg HTML</td>
                    <td className="px-4 py-3 font-mono">{BENCHMARK_REGIONS[0].medianTtfbMs} ms / {BENCHMARK_REGIONS[0].avgHtmlKb} KB</td>
                    <td className="px-4 py-3 font-mono">{BENCHMARK_REGIONS[1].medianTtfbMs} ms / {BENCHMARK_REGIONS[1].avgHtmlKb} KB</td>
                    <td className="px-4 py-3 font-mono font-bold">{BENCHMARK_OVERALL.medianTtfbMs} ms / {BENCHMARK_OVERALL.avgHtmlKb} KB</td>
                    <td className="px-4 py-3 font-mono font-bold text-[#0504aa]">Next.js Edge (98-100 PSI)</td>
                  </tr>
                  <tr className="bg-[#faf8f4]">
                    <td className="px-4 py-3 font-semibold text-[#071a2f]">Running WordPress vs. Next.js</td>
                    <td className="px-4 py-3 font-mono">{BENCHMARK_REGIONS[0].wordpressPct}% WP / {BENCHMARK_REGIONS[0].nextjsPct}% Next</td>
                    <td className="px-4 py-3 font-mono">{BENCHMARK_REGIONS[1].wordpressPct}% WP / {BENCHMARK_REGIONS[1].nextjsPct}% Next</td>
                    <td className="px-4 py-3 font-mono font-bold">{BENCHMARK_OVERALL.wordpressPct}% WP / {BENCHMARK_OVERALL.nextjsPct}% Next</td>
                    <td className="px-4 py-3 font-mono font-bold text-[#0504aa]">Next.js 16 App Router</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Vertical Breakdown Table */}
        <section className="lh-section">
          <div className="lh-wrap">
            <p className="lh-eyebrow">INDUSTRY BREAKDOWN · 4 HIGH-VALUE SERVICE VERTICALS</p>
            <h2 className="lh-h2">Where Trades, Healthcare, Legal, and Property Firms Fall Behind</h2>

            <div className="mt-7 overflow-x-auto rounded-xl border border-[#071a2f]/14 bg-white">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#071a2f]/14 bg-[#071a2f] text-white">
                    <th className="px-4 py-3.5 font-bold">Industry Vertical</th>
                    <th className="px-4 py-3.5 font-bold">Sites (n)</th>
                    <th className="px-4 py-3.5 font-bold">&lt;10% Text/HTML</th>
                    <th className="px-4 py-3.5 font-bold">Missing llms.txt</th>
                    <th className="px-4 py-3.5 font-bold">Missing FAQPage</th>
                    <th className="px-4 py-3.5 font-bold">Missing Person</th>
                    <th className="px-4 py-3.5 font-bold">Missing Speakable</th>
                    <th className="px-4 py-3.5 font-bold">WordPress Share</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#071a2f]/10 text-[#1c3145]">
                  {BENCHMARK_VERTICALS.map((v, i) => (
                    <tr key={v.label} className={i % 2 === 1 ? 'bg-[#faf8f4]' : ''}>
                      <td className="px-4 py-3 font-bold text-[#071a2f]">{v.label}</td>
                      <td className="px-4 py-3 font-mono">{v.n}</td>
                      <td className="px-4 py-3 font-mono">{v.under10PctTextRatioPct}%</td>
                      <td className="px-4 py-3 font-mono">{v.missingLlmsTxtPct}%</td>
                      <td className="px-4 py-3 font-mono">{v.missingFaqSchemaPct}%</td>
                      <td className="px-4 py-3 font-mono">{v.missingPersonSchemaPct}%</td>
                      <td className="px-4 py-3 font-mono">{v.missingSpeakableSchemaPct}%</td>
                      <td className="px-4 py-3 font-mono">{v.wordpressPct}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Deep Human-Voice Field Analysis */}
            <div className="lh-prose mx-auto mt-14 max-w-3xl">
              <p className="lh-eyebrow">FIELD ANALYSIS · WHAT THE NUMBERS ACTUALLY MEAN</p>
              <h2>Five Patterns Our Engineers Uncovered Inside the Raw Crawl Data</h2>

              <h3>1. Early llms.txt Adoption Is Rising, Yet Execution Quality Is Fractured</h3>
              <p>
                A year ago, almost zero local contractors or clinics published an <code>/llms.txt</code> file. By December 2026, 22 of 63 audited NJ and South FL businesses (34.9%) now return valid Markdown at <code>/llms.txt</code>. Look closer at the payloads, though, and a striking pattern emerges: 7 of those 22 files (nearly one-third) are untouched default exports from WordPress SEO plugins that simply list raw post URLs with zero entity summary, transparent pricing, or county coverage. Even more telling, two additional sites returned HTTP 200 on <code>/llms.txt</code> with broken files: one echoed its <code>robots.txt</code> rules verbatim and another accidentally uploaded a raw Python script snippet. Only 1 site in the entire 63-site sample published a companion <code>/llms-full.txt</code> deep knowledge feed.
              </p>

              <h3>2. YMYL Law Firms and Medical Clinics Ignore Person Schema</h3>
              <p>
                Google’s Search Quality Rater Guidelines place legal and healthcare publishers under the strictest Experience, Expertise, Authoritativeness, and Trustworthiness (E-E-A-T) scrutiny. Despite that, 80.0% of audited law firms and 66.7% of audited dental and medical practices published zero <code>Person</code> schema connecting their managing partner, lead attorney, or clinical director to the website entity. Worse, 93.3% of dental and med-spa homepages omitted <code>FAQPage</code> schema entirely, handing direct patient pricing and procedure questions straight to national directories and AI summaries.
              </p>

              <h3>3. Heavy Legacy Templates Punish Both Speed and Crawl Clarity</h3>
              <p>
                Across both New Jersey and South Florida, 71.4% of local service sites failed the 10% raw Text-to-HTML ratio threshold. Legal websites averaged just 6.2% visible text against 290 KB of raw homepage HTML, while Property, Moving, and Remodeling websites averaged 309 KB of HTML per page load. Only 5 of 63 sites (7.9%), all inside Home Services and Trades, had migrated onto modern Next.js architecture. Every single audited clinic, law firm, and remodeling company remained on WordPress (49.2% overall), Squarespace, Webflow, Wix, or custom legacy templates with a combined median server TTFB of 414 ms.
              </p>

              <h3>4. Click-to-Call and Heading Discipline Still Leak High-Intent Mobile Traffic</h3>
              <p>
                While 100% of Home Services and Trades websites included a clickable <code>tel:</code> link on their homepage, 20.0% of Healthcare/Dental sites, 20.0% of Legal sites, and 35.7% of Property/Moving/Remodeling sites had zero clickable phone links in homepage HTML. Nearly one in three audited sites (30.2%) also shipped zero or multiple <code>&lt;h1&gt;</code> tags, diluting top-of-page topic clarity for both traditional search engines and AI extraction pipelines.
              </p>

              <h3>5. Why Early Movers in Monmouth County NJ Have an Open Lane</h3>
              <p>
                Palm Beach County businesses are already moving faster on structured AEO fundamentals than Monmouth County competitors: 35.7% of FL sites deploy <code>FAQPage</code> schema versus 14.3% in NJ, 78.6% wire <code>sameAs</code> entity links versus 48.6% in NJ, and 17.9% explicitly welcome AI bots in <code>robots.txt</code> versus just 5.7% in NJ. For local trades, clinics, and firms across{' '}
                <Link href="/locations/atlantic-highlands-nj">Atlantic Highlands</Link>,{' '}
                <Link href="/locations/red-bank-nj">Red Bank</Link>, and{' '}
                <Link href="/locations/delray-beach-fl">Delray Beach</Link>, fixing all five technical layers at once creates an immediate citation advantage before competitors modernize.
              </p>

              <h2 id="methodology">Methodology, Sampling Rules &amp; Anonymization</h2>
              <ul>
                <li>
                  <strong>Sampling Window:</strong> All live HTTP checks executed on December 18, 2026 from a single standardized Node.js crawler using read-only GET requests.
                </li>
                <li>
                  <strong>Inclusion &amp; Exclusion Filter:</strong> 69 publicly indexed local service websites across Monmouth/Central NJ and Palm Beach/South FL were queried. Six domains returning timeouts, bot-challenge interstitials, or non-HTML payloads were excluded, leaving <strong>n = 63 clean HTTP 200 HTML sites</strong> (35 NJ, 28 FL).
                </li>
                <li>
                  <strong>Manual Validation of llms.txt:</strong> Every domain returning HTTP 200 at <code>/llms.txt</code> or <code>/llms-full.txt</code> was inspected to strip soft-404 HTML pages, echoed <code>robots.txt</code> payloads, and malformed code files so only valid Markdown documents were counted.
                </li>
                <li>
                  <strong>Strict Anonymization:</strong> No individual competitor domain is singled out or criticized publicly. All data is reported strictly as aggregate regional and vertical benchmarks, governed by our{' '}
                  <Link href="/editorial-standards">Editorial Standards &amp; Corrections Policy</Link>.
                </li>
              </ul>

              <p>
                Want to see how your exact domain scores on these checks right now? Run our free{' '}
                <Link href="/tools/llms-txt-schema-checker">llms.txt &amp; Schema Citation Readiness Checker</Link>, or explore our{' '}
                <Link href="/services/aeo-geo-ai-search">AEO, GEO &amp; ChatGPT Citation Service</Link>.
              </p>
            </div>

            <div className="mx-auto max-w-3xl">
              <CopyCitationBox />
            </div>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="lh-section-tint">
          <div className="lh-wrap-narrow">
            <p className="lh-eyebrow">BENCHMARK STUDY FAQ</p>
            <h2 className="lh-h2">Questions About This 2027 NJ &amp; South Florida AI SEO Study</h2>
            <div className="lh-faq-list mt-6">
              {studyFaqs.map((faq, idx) => (
                <details key={faq.question} className="lh-faq" open={idx === 0}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <InlineAuditCapture
          contextLabel="2027 AI Benchmark"
          defaultPlan="Autonomous SEO + AEO + GEO Engine ($995/mo)"
          sourceTag="benchmark-2027-report"
          heading="See Where Your Website Ranks Against Your Local NJ or FL Competitors"
          subcopy="Send your domain and target towns. We will benchmark your Text-to-HTML ratio, llms.txt, connected JSON-LD entity graph, and Map Pack gaps in a plain-English 15-minute review."
        />

        <InterlinkMesh
          eyebrow="RELATED RESEARCH, TOOLS & AEO SERVICES"
          heading="Audit Your Site and Close Every Technical AI Search Gap"
          columns={2}
          links={[
            {
              href: '/tools/llms-txt-schema-checker',
              tag: 'FREE PUBLIC TOOL',
              title: 'llms.txt & Schema Citation Readiness Checker',
              description: 'Test any live domain for llms.txt, 7 AI bot rules, JSON-LD E-E-A-T nodes, and generate a custom starter llms.txt.',
            },
            {
              href: '/editorial-standards',
              tag: 'VERIFICATION POLICY',
              title: 'Editorial Standards & Live Proof Ledger',
              description: 'Inspect how Lion Heart verifies Core Web Vitals, 4-pillar audit scores, human-voice copy, and honest client metrics.',
            },
            {
              href: '/services/aeo-geo-ai-search',
              tag: 'AEO & GEO ENGINE',
              title: 'Answer Engine & ChatGPT Citation Optimization',
              description: 'Full Next.js architecture, Speakable + FAQPage + Person JSON-LD, and llms.txt parity starting at $995/mo.',
            },
            {
              href: '/founder',
              tag: 'PRIMARY RESEARCHER',
              title: 'Peter DiMaira: Founder & Chief Growth Architect',
              description: 'Meet the 20,000-hour technical SEO and AI automation architect behind our NJ & FL studies.',
            },
          ]}
        />
      </main>
      <SiteFooter />
    </>
  )
}
