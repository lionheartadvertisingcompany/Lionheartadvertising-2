import type { Metadata } from 'next'
import Link from 'next/link'
import { Phone, ArrowUpRight } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

const siteUrl = 'https://lionheartadvertising.com'

export const metadata: Metadata = {
  title: 'SEO, AEO, GEO, AIO & AI Voice Marketing Q&A | Lion Heart Advertising',
  description:
    'Plain-English answers on Search Engine Optimization (SEO), Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), 24/7 AI Voice reception, pricing, and Atlantic Highlands / Monmouth County timelines.',
  alternates: { canonical: `${siteUrl}/qa` },
}

const faqs = [
  {
    category: 'AI Search (AEO / GEO / AIO)',
    question: 'What is the real difference between SEO, AEO, GEO, and AIO?',
    answer:
      'SEO (Search Engine Optimization) focuses on ranking your website and Google Business Profile in traditional Google and Bing search results. AEO (Answer Engine Optimization) structures direct, factual answers and FAQ/Service schema so Google AI Overviews, Featured Snippets, Siri, and Alexa quote your business immediately. GEO (Generative Engine Optimization) builds verifiable brand entities, local corridor authority, and original proof so ChatGPT Search, Perplexity, Gemini, and Claude recommend your company by name. AIO (AI Optimization) pairs machine-readable files like llms.txt and clean text-to-HTML ratios with operational AI like our 24/7 bilingual AI Voice Receptionist and under-60-second missed-call text-back.',
  },
  {
    category: 'AI Search (AEO / GEO / AIO)',
    question: 'How do I get my Atlantic Highlands or Monmouth County business recommended by ChatGPT and Perplexity?',
    answer:
      'AI models do not recommend businesses based on thin keyword stuffing. They look for clear entity consensus: consistent Name, Address, and Phone (NAP) records across Google Business Profile and authoritative directories, validated JSON-LD LocalBusiness and GeoCircle schema, clean llms.txt documentation, genuine 5-star review velocity, and substantive human-written pages answering real customer questions about pricing, timelines, and local service areas across towns like Atlantic Highlands, Red Bank, Middletown, Rumson, and Holmdel.',
  },
  {
    category: 'AI Voice & Lead Capture',
    question: 'How does the 24/7 AI Voice Receptionist and 60-second missed-call text-back work?',
    answer:
      'We connect seamlessly to your existing business phone number using overflow and after-hours routing. Whenever your team is on another line, on a job site, with a patient, or closed after 5:00 PM, our natural-sounding bilingual (English and Spanish) AI Receptionist answers within two rings, greets the caller in your brand voice, answers common questions, qualifies the job, and books appointments directly into your calendar. If a caller hangs up before finishing, an automated SMS reaches out in under 60 seconds so they never call the next competitor on Google Maps.',
  },
  {
    category: 'Pricing & Contracts',
    question: 'Why are your plans $499 to $995/month when other Red Bank and NJ agencies charge $5,000+?',
    answer:
      'Legacy creative and marketing agencies carry expensive account-management overhead and bill manually for repetitive technical chores like updating meta tags, nursing slow WordPress plugins, and assembling monthly PDF reports. We automate 100% of that technical foundation inside clean Next.js code and autonomous SEO/AEO/GEO workflows, passing the savings straight to you on transparent month-to-month terms starting at $499/month (AI Voice & Local Map Pack Rescue) and $995/month (Full Autonomous SEO + AEO + GEO Engine).',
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
      'Our 24/7 AI Voice Receptionist, under-60-second missed-call text-back, and Google Business Profile fixes start capturing recovered revenue within the very first week. Measurable Google Map Pack movement and early AI Overview/ChatGPT citations typically build across weeks 4 through 12, while competitive organic authority and compounding inbound volume scale steadily across months 3 through 12.',
  },
  {
    category: 'Local SEO & Timelines',
    question: 'What geographic areas around Atlantic Highlands, NJ do you serve?',
    answer:
      'From our New Jersey headquarters at 66 West Washington Ave, Atlantic Highlands, NJ 07716, we actively serve a 20-mile Monmouth County circumference—including Highlands, Middletown, Leonardo, Belford, Navesink, Port Monmouth, Rumson, Fair Haven, Sea Bright, Monmouth Beach, Red Bank, Little Silver, Shrewsbury, Holmdel, Hazlet, Keyport, Aberdeen, Matawan, Eatontown, Tinton Falls, Long Branch, West Long Branch, Colts Neck, Marlboro, Freehold, and Asbury Park—plus our Delray Beach, FL hub and nationwide clients.',
  },
  {
    category: 'Technical SEO',
    question: 'Why does text-to-HTML ratio and Next.js page speed matter for SEO and AIO?',
    answer:
      'Bloated drag-and-drop website builders wrap tiny snippets of copy inside massive piles of nested divs, scripts, and heavy plugins. That slows mobile load times and drops your text-to-HTML ratio below 10%, forcing search crawlers and LLM scrapers to wade through noise. Clean Next.js architecture with lightweight semantic markup delivers near-instant mobile speed (100/100 Core Web Vitals target) and clear, high-density text that search engines and AI models parse effortlessly.',
  },
  {
    category: 'Paid vs. Organic',
    question: 'What is the difference between SEO and SEM (Google Ads / Bing Ads)?',
    answer:
      'SEO earns unpaid organic visibility across Google Search, Google Maps, and AI Answer Engines—building long-term digital equity that continues generating leads without paying per click. SEM (Search Engine Marketing) bids on commercial keywords and Local Service Ads for immediate top-of-page placement. The smartest local operators use fast, conversion-optimized landing pages so SEM generates immediate cash flow while SEO, AEO, and GEO compound permanently underneath.',
  },
  {
    category: 'Lead Generation',
    question: 'What is "Content-Based Lead Generation" and why does it work better than cold pitches?',
    answer:
      'Instead of chasing cold prospects with intrusive robocalls or generic banners, we publish genuinely helpful human-written guides, local calculators, transparent pricing breakdowns, and interactive diagnostics (like our Free Instant AI Visibility Scanner). Buyers self-educate, see your authority immediately, and reach out already trusting your team—resulting in higher close rates and dramatically lower Cost Per Acquisition.',
  },
  {
    category: 'Tracking & Transparency',
    question: 'How do you track ROI so I know my marketing is actually making money?',
    answer:
      'We hate vanity metrics. Every campaign tracks tangible business outcomes: answered and rescued inbound phone calls, booked calendar appointments, Cost Per Lead (CPL), Customer Acquisition Cost (CAC), local Google Map Pack grid positions across your target zip codes, and verified AI search citations.',
  },
  {
    category: 'DIY Option',
    question: 'Why does an advertising agency publish free DIY Outsourcing Guides?',
    answer:
      'Because we despise agency middleman markups. Too many small businesses get overcharged for simple tasks like claiming a Google Map listing, cleaning a flagged phone number, or running an on-page audit. If you want to handle smaller tasks directly using vetted freelancers, our free DIY guides show you exactly how—and when you are ready for an enterprise AI-first growth engine, you already know we shoot straight.',
  },
]

export default function QaPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FAQPage',
        '@id': `${siteUrl}/qa#faqpage`,
        url: `${siteUrl}/qa`,
        name: 'Lion Heart Advertising Frequently Asked Questions',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Q&A Help Center', item: `${siteUrl}/qa` },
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
      <main className="min-h-screen bg-background pt-16 pb-20 text-foreground lg:pt-24">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-[#8c742b]/30 bg-gradient-to-br from-[#0b132b] via-[#0b3655] to-[#0504aa] py-16 text-white lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#dd9933]">
                FAQ &amp; AI SEARCH KNOWLEDGEBASE
              </span>
              <h1 className="mt-4 text-balance text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Straight Answers on SEO, AEO, GEO, AIO &amp; Pricing
              </h1>
              <p className="mt-6 text-pretty text-lg leading-relaxed text-white/85">
                No agency jargon, no hidden retainer fine print. Everything Atlantic Highlands, Monmouth County, and South Florida business owners ask before launching with Lion Heart Advertising.
              </p>
            </div>
          </div>
        </section>

        {/* Full Indexable Semantic FAQ Directory */}
        <section className="py-16 lg:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="lh-prose mb-12">
              <p>
                Whether you are comparing traditional Red Bank and Boca Raton retainers against our month-to-month AI growth model, wondering how ChatGPT and Google AI Overviews decide which local company to cite, or evaluating a 24/7 bilingual AI Voice Receptionist for your office line, we wrote out straight, transparent answers to the twelve questions we hear most often. Every answer below is fully visible to both human readers and search engines—no hidden content behind click traps.
              </p>
            </div>

            <dl className="space-y-6">
              {faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-[#0504aa]/15 bg-[#f6f7f9] p-6 sm:p-7"
                >
                  <p className="font-mono text-[0.68rem] font-bold uppercase tracking-widest text-[#8c742b]">
                    {faq.category}
                  </p>
                  <dt className="mt-2 text-xl font-bold leading-snug text-[#0504aa]">
                    {faq.question}
                  </dt>
                  <dd className="mt-3 text-base leading-relaxed text-[#0b3655]/90">
                    {faq.answer}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-14 flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#0b3655] p-8 text-white sm:flex-row">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#dd9933]">
                  STILL HAVE A SPECIFIC QUESTION?
                </p>
                <p className="mt-1 text-xl font-bold">
                  Talk directly with our Atlantic Highlands, NJ team.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="tel:7327574841"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20"
                >
                  <Phone className="size-4 text-[#dd9933]" />
                  (732) 757-4841
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#ec7834] px-6 py-3 text-sm font-bold text-white hover:bg-[#d4621f]"
                >
                  Book a Strategy Call
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
