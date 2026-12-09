import type { Metadata } from 'next'
import Link from 'next/link'
import { buildPageMetadata, SITE_URL } from '@/lib/seo'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

const pageUrl = `${SITE_URL}/services/aeo-geo-ai-search`

export const metadata: Metadata = buildPageMetadata({
  path: '/services/aeo-geo-ai-search',
  title: 'AEO, GEO & ChatGPT Citation Optimization | Lion Heart',
  description:
    'Rank inside ChatGPT, Perplexity, Gemini & Google AI Overviews. Automated AEO, GEO, Schema & llms.txt for Atlantic Highlands NJ & FL from $995/mo.',
  image: '/assets/service-seo-ranking.jpg',
  imageAlt: 'Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), and ChatGPT Search visibility by Lion Heart Advertising',
})

const faqs = [
  {
    question: 'Why do other agencies charge $1,500 for an AEO audit and $5,000+ for setup while Lion Heart includes it?',
    answer:
      'Boutique AEO agencies still treat Answer Engine Optimization as a manual consulting project—billing $1,500 for a PDF audit and $4,000–$7,000 for schema implementation. We engineered AEO, GEO, Schema.org entity graphs, and llms.txt directly into our automated Next.js stack so you get the live audit free and the entire ongoing growth engine for $995/month with zero lock-in.',
  },
  {
    question: 'Which AI search engines and answer platforms does this optimize for?',
    answer:
      'We engineer your entity architecture for every major discovery surface simultaneously: Google Search & Google AI Overviews, ChatGPT Search (OpenAI / OAI-SearchBot & Bing Webmaster index), Perplexity AI (PerplexityBot), Google Gemini, Anthropic Claude (ClaudeBot), and Microsoft Copilot.',
  },
  {
    question: 'Does AEO and GEO replace traditional Google SEO and Google Maps?',
    answer:
      'No—they amplify each other. The exact signals that earn ChatGPT and Perplexity recommendations (clean semantic HTML, strong text-to-HTML ratios, fast Core Web Vitals, accurate Google Business Profile citations, and genuine human-written long-form expertise) are the exact same signals that push you to the top of Google Search and the local Map Pack.',
  },
  {
    question: 'Why is Bing Webmaster Tools and IndexNow critical for ChatGPT visibility?',
    answer:
      'ChatGPT Search and Microsoft Copilot rely heavily on Bing’s search index and live web retrieval. Submitting clean XML sitemaps and triggering IndexNow instant indexing alongside Google Search Console dramatically speeds up how fast AI platforms pick up your new service pages and local offers.',
  },
  {
    question: 'How do you prove our business is showing up inside AI answers?',
    answer:
      'We track your real-world visibility across curated buyer prompts in your local territory (for example, Atlantic Highlands, Middletown, Red Bank, Rumson, Holmdel, or Delray Beach), alongside live Google Search Console impressions, Bing Webmaster indexing, and actual inbound calls captured.',
  },
]

export default function AeoGeoAiSearchPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'Answer Engine Optimization (AEO), Generative Engine Optimization (GEO) & AI Optimization (AIO)',
        provider: { '@id': `${SITE_URL}/#agency` },
        areaServed: ['Atlantic Highlands, NJ', 'Monmouth County, NJ', 'Delray Beach, FL', 'United States'],
        offers: {
          '@type': 'Offer',
          name: 'Autonomous SEO + AEO + GEO Growth Engine',
          price: '995.00',
          priceCurrency: 'USD',
          url: pageUrl,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
          { '@type': 'ListItem', position: 3, name: 'AEO, GEO & AI Search', item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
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
      <main className="min-h-screen bg-background pt-16 pb-20 text-foreground lg:pt-24">
        <section className="border-b border-[#8c742b]/30 bg-gradient-to-br from-[#0b132b] via-[#0b3655] to-[#0504aa] py-16 text-white lg:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 font-mono text-xs text-white/75">
              <Link href="/" className="hover:text-[#dd9933]">Home</Link>
              <span>/</span>
              <Link href="/services" className="hover:text-[#dd9933]">Services</Link>
              <span>/</span>
              <span className="text-[#dd9933]">AEO, GEO &amp; AI Search</span>
            </nav>

            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#dd9933]">
              NAMED AI CITATION ENGINE // $995/MO • ALL-IN-ONE STACK • ZERO LOCK-IN
            </p>
            <h1 className="mt-4 text-balance text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Answer Engine (AEO) &amp; Generative Engine (GEO) Optimization
            </h1>
            <p className="mt-6 max-w-3xl text-pretty text-lg leading-relaxed text-white/85">
              Make your company the #1 named recommendation when buyers ask ChatGPT, Perplexity, Gemini, Claude, and Google AI Overviews who to hire in Atlantic Highlands, Monmouth County, South Florida, or nationwide.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/#ai-audit"
                className="rounded-full bg-[#ec7834] px-7 py-3.5 text-sm font-bold text-white shadow hover:bg-[#d4621f]"
              >
                Run Free Live Domain AEO Scan ↗
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20"
              >
                Deploy Full Engine ($995/mo)
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <article className="lh-prose">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#8c742b]">
                WHY TRADITIONAL SEO ALONE NO LONGER WINS THE SHORTLIST
              </p>
              <h2>Buyers Stop Scrolling Once an AI Gives Them Three Names</h2>
              <p>
                Watch how your own customers research a contractor, medical specialist, law firm, or B2B agency today. Instead of opening eight tabs and digging through keyword-stuffed brochure pages, they type a detailed question straight into Google AI Overviews, ChatGPT Search, or Perplexity: <em>&ldquo;Who is the most reliable roofing company near Atlantic Highlands with transparent pricing?&rdquo;</em> or <em>&ldquo;Compare top local digital agencies in Monmouth County without $5,000/month contracts.&rdquo;</em>
              </p>
              <p>
                Within three seconds, the AI synthesizes a concise recommendation naming two or three specific companies—complete with why they stand out, where they operate, and how to contact them. If your brand is absent from that synthesized answer, you lose high-intent buyers before they ever reach the traditional search listings below the fold.
              </p>

              <blockquote>
                <strong>No $1,500 Audit Markups:</strong> While boutique AEO shops charge $1,500 just for an audit and $4,000–$7,000 for schema setup, Lion Heart lets you run a live server-side AEO crawl right on our homepage for free—and deploys your complete Next.js SEO + AEO + GEO + 24/7 AI Voice Growth Engine for <strong>$995/month</strong>, month-to-month.
              </blockquote>

              <h2>Our Six-Point Technical &amp; Editorial AEO / GEO / AIO Architecture</h2>
              <p>
                Large language models and answer engines do not guess which businesses to recommend—they evaluate machine-readable trust signals combined with genuinely authoritative human writing. Every Lion Heart Autonomous Growth Engine deploys all six layers cleanly:
              </p>
              <ol>
                <li>
                  <strong>Explicit AI Crawler Access (<code>robots.txt</code> + Bing IndexNow):</strong> Many legacy WordPress security plugins accidentally throttle or block <code>GPTBot</code>, <code>OAI-SearchBot</code>, <code>PerplexityBot</code>, and <code>ClaudeBot</code>. We explicitly welcome both traditional search engines and verified AI crawlers, while wiring Bing IndexNow so ChatGPT Search discovers updates immediately.
                </li>
                <li>
                  <strong>Machine-Readable Knowledge Files (<code>llms.txt</code> &amp; <code>llms-full.txt</code>):</strong> We publish clean, structured markdown directories at the root of your domain summarizing your verified street address, service circumference, transparent pricing, case-study proof, and core FAQs so LLMs never hallucinate outdated facts about your company.
                </li>
                <li>
                  <strong>Connected Schema.org <code>@graph</code> Entity Architecture:</strong> Rather than dropping isolated plugin snippets, we connect <code>WebSite</code>, <code>LocalBusiness</code>, <code>GeoCoordinates</code>, <code>GeoCircle</code>, <code>Service</code>, <code>Offer</code>, <code>BreadcrumbList</code>, and <code>FAQPage</code> markup via clean <code>@id</code> references verified against Google Rich Results and Schema.org standards.
                </li>
                <li>
                  <strong>Human-Voiced Long-Form Authority Prose &amp; Clean Text/HTML Ratios:</strong> AI platforms actively down-weight shallow, generic AI-spun templates. We write candid, specific long-form guides anchored in real local geography—referencing real corridors across{' '}
                  <Link href="/locations/atlantic-highlands-nj">Atlantic Highlands</Link>,{' '}
                  <Link href="/locations/middletown-nj">Middletown</Link>,{' '}
                  <Link href="/locations/rumson-fair-haven-nj">Rumson &amp; Fair Haven</Link>,{' '}
                  <Link href="/locations/red-bank-nj">Red Bank</Link>,{' '}
                  <Link href="/locations/holmdel-hazlet-nj">Holmdel &amp; Hazlet</Link>, and Delray Beach—while keeping raw Text-to-HTML ratios clean so crawlers extract maximum signal with minimal markup noise.
                </li>
                <li>
                  <strong>100/100 Core Web Vitals Next.js Performance:</strong> Sub-second mobile loads, explicit image dimensions (zero Cumulative Layout Shift), strict HTTPS security headers, and clean canonical/OpenGraph parity passing Google Search Console, Bing Webmaster Tools, Semrush, and Ahrefs with zero technical warnings.
                </li>
                <li>
                  <strong>Closed-Loop Revenue Capture (24/7 AI Voice + 60-Second SMS):</strong> Every $995/month Autonomous Growth Engine includes our complete{' '}
                  <Link href="/services/ai-voice-receptionist">24/7 Bilingual AI Voice Receptionist &amp; Missed-Call SMS Rescue</Link>, so every prospect who finds you via Google or ChatGPT gets answered live and booked straight onto your calendar.
                </li>
              </ol>

              <h2>Built to Free Your Budget for Earned Human Authority</h2>
              <p>
                Once this autonomous foundation is live, you stop writing $5,000+ monthly checks for routine technical SEO upkeep. Keep the margin—or invest a portion into high-trust Digital PR, verified local reviews, and real editorial backlinks that lock in permanent market dominance. Run our{' '}
                <Link href="/#ai-audit">Free Live Domain AI Scanner</Link> now or call our Atlantic Highlands headquarters directly at{' '}
                <a href="tel:7327574841">(732) 757-4841</a>.
              </p>
            </article>

            <div className="mt-16 border-t border-[#0504aa]/15 pt-14">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#8c742b]">
                FREQUENTLY ASKED QUESTIONS // AEO, GEO &amp; AI CITATIONS
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0504aa]">
                Common Questions About Ranking in ChatGPT &amp; Google AI
              </h2>
              <dl className="mt-8 space-y-5">
                {faqs.map((faq) => (
                  <div key={faq.question} className="rounded-2xl border border-[#0504aa]/15 bg-[#f6f7f9] p-6">
                    <dt className="text-lg font-bold text-[#0b3655]">{faq.question}</dt>
                    <dd className="mt-2.5 text-sm leading-relaxed text-[#0b3655]/85">{faq.answer}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
