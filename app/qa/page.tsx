import type { Metadata } from 'next'
import Link from 'next/link'
import { buildPageMetadata, buildSpeakableSchema, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage } from '@/lib/hero-images'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { InterlinkMesh } from '@/components/interlink-mesh'

const siteUrl = SITE_URL
const hero = getHeroImage('hero-qa')
const pageUrl = `${siteUrl}/qa`

export const metadata: Metadata = buildPageMetadata({
  path: '/qa',
  title: 'SEO, AEO, GEO & AI Voice Marketing Q&A | Lion Heart',
  description:
    'Plain-English answers on SEO, AEO, GEO, 24/7 AI Voice reception, transparent pricing ($499–$995/mo), and Atlantic Highlands NJ timelines.',
  image: hero.publicPath,
  imageAlt: hero.alt,
})

const faqs = [
  {
    category: 'AI Search (AEO / GEO / AIO)',
    question: 'What is the real difference between SEO, AEO, GEO, and AIO?',
    answer:
      'SEO (Search Engine Optimization) ranks your website and Google Business Profile in traditional Google and Bing search results. AEO (Answer Engine Optimization) structures direct, factual answers and FAQ/Service schema so Google AI Overviews, Featured Snippets, Siri, and Alexa quote your business verbatim. GEO (Generative Engine Optimization) builds verifiable brand entities, local corridor authority, and original proof so ChatGPT Search, Perplexity, Gemini, and Claude recommend your company by name. AIO (AI Optimization) pairs machine-readable files like llms.txt and high text-to-HTML ratios with operational AI like our 24/7 bilingual AI Voice Receptionist and under-60-second missed-call text-back.',
  },
  {
    category: 'AI Search (AEO / GEO / AIO)',
    question: 'How do I get my Atlantic Highlands or Monmouth County business recommended by ChatGPT and Perplexity?',
    answer:
      'AI models reward unambiguous entity consensus: consistent Name, Address, and Phone (NAP) records across Google Business Profile, Bing Places, and authoritative directories, validated JSON-LD LocalBusiness and GeoCircle schema, 100%-parity llms.txt documentation, genuine 5-star review velocity, and substantive human-written pages answering real customer questions across towns like Atlantic Highlands, Red Bank, Middletown, Rumson, and Holmdel.',
  },
  {
    category: 'AI Voice & Lead Capture',
    question: 'How does the 24/7 AI Voice Receptionist and 60-second missed-call text-back work?',
    answer:
      'We connect cleanly to your existing business phone number using overflow and after-hours routing. Whenever your team is on another line, on a job site, with a patient, or closed after 5:00 PM, our natural-sounding bilingual (English and Spanish) AI Receptionist answers within two rings, qualifies the job, and books appointments straight into your calendar. If a caller hangs up mid-ring, an automated SMS reaches out in under 60 seconds so they never call the next competitor on Google Maps.',
  },
  {
    category: 'Pricing & Contracts',
    question: 'Why are your plans $499 to $995/month when other Red Bank and NJ agencies charge $5,000+?',
    answer:
      'Legacy agencies carry heavy account-management overhead and bill manually for repetitive chores like updating meta tags, nursing slow WordPress plugins, and printing monthly vanity PDFs. We automate 100% of that technical foundation inside clean Next.js code and autonomous SEO/AEO/GEO workflows, passing the savings straight to you on month-to-month terms starting at $499/mo (AI Voice & Map Pack Rescue) and $995/mo (Full Autonomous SEO + AEO + GEO Engine).',
  },
  {
    category: 'Pricing & Contracts',
    question: 'Do I have to sign a 6-month or 12-month contract? Who owns my website?',
    answer:
      'Never. Every Lion Heart Advertising plan is strictly month-to-month with zero lock-in contracts. You retain 100% ownership of your domain name, website code, Google Business Profile, phone numbers, and analytics accounts at all times.',
  },
  {
    category: 'Local SEO & Timelines',
    question: 'How long does it take to see real results from SEO, AEO, and local optimization?',
    answer:
      'Our 24/7 AI Voice Receptionist, under-60-second missed-call text-back, and Google Business Profile fixes capture recovered revenue within week one. Measurable Google Map Pack movement and early AI Overview/ChatGPT citations typically build across weeks 4 through 12, while competitive organic authority compounds steadily across months 3 through 12.',
  },
  {
    category: 'Local SEO & Timelines',
    question: 'What geographic areas around Atlantic Highlands, NJ do you serve?',
    answer:
      'From our New Jersey headquarters at 66 West Washington Ave, Atlantic Highlands, NJ 07716, we actively serve a 25-mile Monmouth, Middlesex, Ocean & Staten Island circumference: including Highlands, Middletown, Rumson, Fair Haven, Sea Bright, Red Bank, Holmdel, Hazlet, Keyport, Eatontown, Long Branch, Colts Neck, Marlboro, Asbury Park, Freehold, Manalapan, Belmar, Wall, Manasquan, Howell, Old Bridge, Woodbridge, Edison, East Brunswick, New Brunswick, Point Pleasant, Brick, and Staten Island: plus our Delray Beach, FL hub and nationwide clients.',
  },
  {
    category: 'Technical SEO',
    question: 'Why does text-to-HTML ratio and Next.js page speed matter for Semrush, Ahrefs & AIO?',
    answer:
      'Bloated drag-and-drop website builders wrap thin snippets of copy inside massive piles of nested divs, scripts, and heavy plugins: dropping text-to-HTML ratios below 10% and triggering Semrush and Core Web Vitals warnings. Lean Next.js architecture with semantic HTML5 delivers sub-second mobile speed and 15%–35%+ text-to-HTML density that search engines and LLMs parse smoothly.',
  },
  {
    category: 'Paid vs. Organic',
    question: 'What is the difference between SEO and SEM (Google Ads / Bing Ads)?',
    answer:
      'SEO earns unpaid organic visibility across Google Search, Google Maps, and AI Answer Engines: building long-term digital equity without paying per click. SEM bids on commercial keywords and Local Service Ads for immediate top placement. Pairing fast landing pages with targeted Google/Bing Ads delivers immediate cash flow while SEO, AEO, and GEO compound permanently underneath.',
  },
  {
    category: 'Lead Generation',
    question: 'What is "Content-Based Lead Generation" and why does it work better than cold pitches?',
    answer:
      'Instead of chasing cold prospects with intrusive robocalls, we publish genuinely useful human-written guides, ROI calculators, transparent pricing tiers, and live diagnostics like our Free AI Visibility Scanner. Buyers self-educate, verify your expertise immediately, and call already trusting your team.',
  },
  {
    category: 'Tracking & Transparency',
    question: 'How do you track ROI so I know my marketing is actually making money?',
    answer:
      'Every campaign tracks four tangible commercial KPIs: answered and rescued inbound phone calls, booked calendar appointments, Cost Per Lead (CPL) & Customer Acquisition Cost (CAC), and local Google Map Pack + AI search citation share.',
  },
  {
    category: 'DIY Option',
    question: 'Why does an advertising agency publish free DIY Outsourcing Guides?',
    answer:
      'Because we hate middleman arbitrage. Too many small businesses get overcharged for straightforward tasks like claiming a Google Map listing, clearing a Spam Likely phone flag, or auditing on-page headings. Our free DIY SOPs show you exactly how to tackle one-off tasks cleanly: and when you want an automated full-stack growth engine, you already know we shoot straight.',
  },
]

export default function QaPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faqpage`,
        url: pageUrl,
        name: 'Lion Heart Advertising Frequently Asked Questions',
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        speakable: buildSpeakableSchema(['h1', '.lh-faq summary', '.lh-faq p']),
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
      buildImageObjectSchema('hero-qa', pageUrl),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Q&A Help Center', item: pageUrl },
        ],
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <SiteHeader />
      <main id="main-content">
        <PageHero
          imageKey="hero-qa"
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Q&A Help Center' },
          ]}
          eyebrow="FAQ & AI SEARCH KNOWLEDGEBASE // 12 DIRECT ANSWERS"
          title="Straight Answers on SEO, AEO, GEO, AIO & Pricing"
          lead="Zero agency jargon, zero hidden retainer fine print. Everything Atlantic Highlands, Monmouth County, and South Florida owners ask before launching with Lion Heart Advertising."
          primaryCta={{ label: 'Run Free Live AI Audit ↗', href: '/#ai-audit' }}
          secondaryCta={{ label: 'Call (732) 757-4841', href: 'tel:7327574841', isTel: true }}
        />

        <section className="lh-section">
          <div className="lh-wrap-narrow">
            <div className="lh-prose mb-10">
              <h2>12 Plain-English Answers for Local &amp; B2B Business Owners</h2>
              <p>
                Every question below is fully visible in clean semantic HTML: backed 1:1 by <code>FAQPage</code> structured data for Google Rich Results and AI answer extraction.
              </p>
            </div>

            <div className="lh-faq-list">
              {faqs.map((faq, idx) => (
                <details key={faq.question} className="lh-faq" open={idx < 3}>
                  <summary>
                    <span>
                      <span className="mb-1 block font-mono text-[0.65rem] font-bold uppercase tracking-wider text-[#8c742b]">
                        {faq.category}
                      </span>
                      {faq.question}
                    </span>
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <InterlinkMesh
          eyebrow="CONTINUE EXPLORING"
          heading="Jump Straight Into Our Deep-Dive Guides"
          links={[
            {
              href: '/services/aeo-geo-ai-search',
              tag: 'From $995/mo',
              title: 'AEO, GEO & ChatGPT Citation Engine',
              description: 'Full Next.js + Schema + llms.txt + 24/7 AI Voice growth infrastructure.',
            },
            {
              href: '/blog',
              tag: '20 Field Guides',
              title: 'SEO, AEO, GEO & Lead Generation Blog',
              description: 'Read 20 long-form human-written playbooks mapped across all 10 services.',
            },
            {
              href: '/contact',
              tag: 'Direct Access',
              title: 'Book a Free 15-Minute Strategy Audit',
              description: 'Speak directly with our Atlantic Highlands NJ & Delray Beach FL strategists.',
            },
          ]}
        />
      </main>
      <SiteFooter />
    </>
  )
}
