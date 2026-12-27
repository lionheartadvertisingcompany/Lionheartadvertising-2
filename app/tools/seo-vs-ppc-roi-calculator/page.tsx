import Link from 'next/link'
import { buildPageMetadata, buildSpeakableSchema, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage } from '@/lib/hero-images'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { SeoVsPpcCalculator } from '@/components/seo-vs-ppc-calculator'
import { InlineAuditCapture } from '@/components/inline-audit-capture'
import { InterlinkMesh } from '@/components/interlink-mesh'

const hero = getHeroImage('hero-seo-vs-ppc-calculator')
const pageUrl = `${SITE_URL}/tools/seo-vs-ppc-roi-calculator`

const calcFaqs = [
  {
    question: 'When does organic SEO and AEO typically break even against Google Ads CPC?',
    answer:
      'In high-CPC NJ and South Florida markets like roofing, water restoration, HVAC, dental implants, and personal injury law, a $995/mo autonomous SEO, AEO, and GEO engine commonly reaches blended Cost Per Lead parity with $4,000+/mo Google Ads between months 4 and 6, then compounds below paid CPL every month afterward.',
  },
  {
    question: 'Should a local service business pause Google Ads while building SEO and AEO?',
    answer:
      'Usually no. Paid search and Google Local Services Ads produce immediate calls in week one, while technical SEO, Google Map Pack authority, and Answer Engine Optimization build owned organic traffic that reduces your paid dependency over time. Running both together with tight tracking lowers blended acquisition cost fastest.',
  },
  {
    question: 'Why does Cost Per Lead stay flat or rise in Google Ads over 12 months?',
    answer:
      'Google Ads operates as a live click auction. The instant you pause your daily spend, calls stop, and every new local competitor bidding in Monmouth County or Palm Beach County pushes click prices higher. Organic rankings, reviews, and AI citations accumulate into owned equity you keep.',
  },
  {
    question: 'How does 24/7 AI Voice change the break-even math for both SEO and Google Ads?',
    answer:
      'If your front desk or field crew misses 30% to 45% of inbound phone calls during peak hours or after 5:00 PM, your real Cost Per Booked Job is nearly double your Cost Per Click report. Answering in under two rings and texting back missed calls in under 60 seconds immediately improves ROI across every traffic source.',
  },
]

export const metadata = buildPageMetadata({
  path: '/tools/seo-vs-ppc-roi-calculator',
  title: 'SEO vs. Google Ads ROI Break-Even Calculator | Lion Heart',
  description:
    'Compare 12-month Google Ads CPC costs against $995/mo autonomous SEO, AEO, and GEO compounding leads for NJ and FL service businesses. Free calculator.',
  image: hero.publicPath,
  imageAlt: hero.alt,
})

export default function SeoVsPpcCalculatorPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Google Ads CPC vs. Organic SEO & AEO Break-Even Calculator',
        description:
          'Compare 12-month Google Ads CPC costs against $995/mo autonomous SEO, AEO, and GEO compounding leads for NJ and FL service businesses. Free calculator.',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${pageUrl}#app` },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        speakable: buildSpeakableSchema(['h1', '#direct-answer p', '.lh-prose p:first-of-type']),
      },
      {
        '@type': 'WebApplication',
        '@id': `${pageUrl}#app`,
        name: 'Google Ads CPC vs. Organic SEO & AEO Break-Even Calculator',
        url: pageUrl,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        provider: { '@id': `${SITE_URL}/#agency` },
        description:
          'Interactive 12-month calculator comparing Google Ads Cost Per Click spend against compounding organic SEO, AEO, and GEO lead generation.',
      },
      buildImageObjectSchema('hero-seo-vs-ppc-calculator', pageUrl),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Compare & Tools', item: `${SITE_URL}/compare` },
          { '@type': 'ListItem', position: 3, name: 'SEO vs. PPC ROI Calculator', item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: calcFaqs.map((f) => ({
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
          imageKey="hero-seo-vs-ppc-calculator"
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Compare', href: '/compare' },
            { label: 'SEO vs. PPC Calculator' },
          ]}
          eyebrow="FREE INTERACTIVE ROI TOOL · NJ & SOUTH FLORIDA MARKETS"
          title="Google Ads CPC vs. Organic SEO & AEO Break-Even Calculator"
          lead="Model month by month when a $995/mo autonomous SEO, AEO, and GEO growth engine beats $4,000+/mo rented Google Ads clicks across roofing, HVAC, dental, legal, and local trades."
          primaryCta={{ label: 'Run Free Live Site Audit →', href: '/#ai-audit' }}
          secondaryCta={{ label: 'Compare Full Agency Pricing', href: '/compare' }}
          riskReversal="100% free interactive model · Zero email gate · Built on real local CPC math"
        />

        <section id="direct-answer" className="border-b border-[#071a2f]/12 bg-[#faf8f4] py-8 sm:py-10">
          <div className="lh-wrap-narrow">
            <div className="rounded-xl border-l-4 border-[#0504aa] bg-white p-6 shadow-sm sm:p-7">
              <p className="lh-eyebrow">DIRECT ANSWER · RENTED CLICKS VS. OWNED EQUITY</p>
              <h2 className="mt-2 text-xl font-extrabold tracking-tight text-[#071a2f] sm:text-2xl">
                When Does Organic SEO and AEO Outperform Google Ads on Cost Per Lead?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#1c3145]">
                In competitive New Jersey and South Florida service niches where Google Ads clicks cost $45 to $145+, paid search delivers fast week-one calls at a fixed rented price that never builds equity. An autonomous $995/month SEO, AEO, and GEO system typically reaches blended Cost Per Lead break-even around months 4 to 6 and compounds lower acquisition costs across Google Maps, organic search, and ChatGPT citations all year.
              </p>
            </div>
          </div>
        </section>

        <section className="lh-section">
          <div className="lh-wrap">
            <SeoVsPpcCalculator />

            <div className="lh-prose mx-auto mt-14 max-w-3xl">
              <p className="lh-eyebrow">HOW TO READ YOUR BREAK-EVEN NUMBERS</p>
              <h2>Why High-CPC Local Markets Reward Hybrid Paid + Organic Systems</h2>
              <p>
                Service company owners across Monmouth County, NJ and Palm Beach County, FL frequently ask whether they should move 100% of their budget out of Google Ads into SEO or keep paying escalating click costs forever. Both extremes leave profit on the table.
              </p>
              <p>
                Google Ads and Google Local Services Ads buy immediate calendar velocity in weeks one through twelve while your technical site architecture, 20-mile local hub pages, Schema.org entity graphs, and Google Business Profile authority climb into top positions. Once organic Map Pack rankings and AI citations in ChatGPT, Perplexity, and Google AI Overviews begin generating steady zero-click-cost phone calls, you gain pricing power: you can dial back overpriced non-converting ad groups, protect margin on high-ticket installs, and never panic when a seasonal click auction spikes.
              </p>
              <h3>Three Operational Levers That Cut Break-Even Time in Half</h3>
              <ul>
                <li>
                  <strong>Fix landing page speed and mobile conversion first:</strong> Lifting landing page conversion rate from 5% to 9% on sub-second Next.js pages cuts both your Google Ads CPL and your SEO payback window nearly in half without adding a dollar of ad spend.
                </li>
                <li>
                  <strong>Add Microsoft (Bing) Ads alongside Google Ads:</strong> Older, affluent coastal NJ and South FL homeowners search on Windows and Edge daily at noticeably lower CPCs, while Bing indexing simultaneously strengthens ChatGPT Search visibility.
                </li>
                <li>
                  <strong>Eliminate voicemail leakage with 24/7 AI Voice:</strong> Answering inbound calls in under two rings and texting back hang-ups in under 60 seconds ensures paid and organic leads turn into booked appointments instead of calling the next listing.
                </li>
              </ul>
              <p>
                Want to see how this plays out in real campaigns? Review our verified{' '}
                <Link href="/showcase/aastro-roofing">AASTRO Roofing case study (+300% organic lift and over $50 lower paid CPA)</Link>{' '}
                or test your current missed-call leak with our{' '}
                <Link href="/services/ai-voice-receptionist">Missed-Call Revenue Calculator</Link>.
              </p>
            </div>
          </div>
        </section>

        <section className="lh-section-tint">
          <div className="lh-wrap-narrow">
            <p className="lh-eyebrow">CALCULATOR FAQ</p>
            <h2 className="lh-h2">Common Questions About SEO vs. Google Ads ROI</h2>
            <div className="lh-faq-list mt-6">
              {calcFaqs.map((faq, idx) => (
                <details key={faq.question} className="lh-faq" open={idx === 0}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <InlineAuditCapture
          contextLabel="SEO vs. PPC"
          defaultPlan="Autonomous SEO + AEO + GEO Engine ($995/mo)"
          sourceTag="seo-vs-ppc-calculator"
          heading="Want a Custom Break-Even Audit for Your Zip Codes?"
          subcopy="Send your website URL and target market. We will map your exact local Google Ads CPC waste, Map Pack gaps, and 12-month organic upside in a plain-English 15-minute review."
          ctaLabel="Get My Custom ROI Audit →"
        />

        <InterlinkMesh
          eyebrow="RELATED TOOLS & PROOF"
          heading="Audit Your Funnel and Compare Channels"
          links={[
            {
              href: '/showcase/aastro-roofing',
              tag: 'Verified Case Study',
              title: 'AASTRO Roofing: +300% SEO & -$50+ Paid CPA',
              description: 'See how unified SEO and paid search cut roofing acquisition cost in South Florida.',
            },
            {
              href: '/compare',
              tag: 'Pricing & Budget',
              title: 'Agency Comparison & 4-Channel Ad Calculator',
              description: 'Compare Lion Heart month-to-month plans against $5,000+ legacy retainers.',
            },
            {
              href: '/demos/ai-voice',
              tag: 'Interactive Demo',
              title: 'Live 24/7 Bilingual AI Voice Demo Hub',
              description: 'Inspect 6 real-world English and Spanish AI receptionist call flows.',
            },
          ]}
        />
      </main>
      <SiteFooter />
    </>
  )
}
