import type { Metadata } from 'next'
import Link from 'next/link'
import { buildPageMetadata, buildSpeakableSchema, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage } from '@/lib/hero-images'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { InlineAuditCapture } from '@/components/inline-audit-capture'
import { InterlinkMesh } from '@/components/interlink-mesh'
import { YouTubeFacade } from '@/components/youtube-facade'
import { buildVideoObjectSchema, getYouTubeVideoForRoute } from '@/lib/youtube-videos'

const pageUrl = `${SITE_URL}/services/aeo-geo-ai-search`
const hero = getHeroImage('hero-aeo-geo')
const pageVideo = getYouTubeVideoForRoute('/services/aeo-geo-ai-search')

export const metadata: Metadata = buildPageMetadata({
  path: '/services/aeo-geo-ai-search',
  title: 'AEO, GEO & ChatGPT Citation Optimization | Lion Heart',
  description:
    'Rank inside ChatGPT, Perplexity, Gemini & Google AI Overviews. Automated AEO, GEO, Schema & llms.txt for NJ & South FL from $995/mo.',
  image: hero.publicPath,
  imageAlt: hero.alt,
})

const faqs = [
  {
    question: 'Why do other agencies charge $1,500 for an AEO audit and $5,000+ for setup while Lion Heart includes it?',
    answer:
      'Boutique AEO agencies still treat Answer Engine Optimization as a manual consulting project: billing $1,500 for a PDF audit and $4,000–$7,000 for schema implementation. We engineered AEO, GEO, Schema.org entity graphs, and llms.txt directly into our automated Next.js stack so you get the live audit free and the entire ongoing growth engine for $995/month with zero lock-in.',
  },
  {
    question: 'Which AI search engines and answer platforms does this optimize for?',
    answer:
      'We engineer your entity architecture for every major discovery surface simultaneously: Google Search & Google AI Overviews, ChatGPT Search (OpenAI / OAI-SearchBot & Bing Webmaster index), Perplexity AI (PerplexityBot), Google Gemini, Anthropic Claude (ClaudeBot), and Microsoft Copilot.',
  },
  {
    question: 'Does AEO and GEO replace traditional Google SEO and Google Maps?',
    answer:
      'No: they amplify each other. The exact signals that earn ChatGPT and Perplexity recommendations (clean semantic HTML, strong 15%+ text-to-HTML ratios, fast Core Web Vitals, accurate Google Business Profile citations, and genuine human-written long-form expertise) are the exact same signals that push you to the top of Google Search and the local Map Pack.',
  },
  {
    question: 'Why is Bing Webmaster Tools and IndexNow critical for ChatGPT visibility?',
    answer:
      'ChatGPT Search and Microsoft Copilot rely heavily on Bing’s search index and live web retrieval. Submitting clean XML sitemaps and triggering IndexNow instant indexing alongside Google Search Console dramatically speeds up how fast AI platforms pick up your new service pages and local offers.',
  },
  {
    question: 'How do you prove our business is showing up inside AI answers?',
    answer:
      'We track your real-world visibility across curated buyer prompts in your local territory (Atlantic Highlands, Middletown, Red Bank, Rumson, Holmdel, or Delray Beach), alongside live Google Search Console impressions, Bing Webmaster indexing, and actual inbound calls captured.',
  },
]

export default function AeoGeoAiSearchPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Answer Engine (AEO) & Generative Engine (GEO) Optimization',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${pageUrl}#service` },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        ...(pageVideo ? { video: { '@id': `${pageUrl}#video` } } : {}),
        speakable: buildSpeakableSchema(['h1', '#direct-answer p', '.lh-prose blockquote']),
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'Answer Engine Optimization (AEO), Generative Engine Optimization (GEO) & AI Optimization (AIO)',
        provider: { '@id': `${SITE_URL}/#agency` },
        image: { '@id': `${pageUrl}#primaryimage` },
        areaServed: ['Atlantic Highlands, NJ', 'Monmouth County, NJ', 'Delray Beach, FL', 'United States'],
        offers: {
          '@type': 'Offer',
          name: 'Autonomous SEO + AEO + GEO Growth Engine',
          price: '995.00',
          priceCurrency: 'USD',
          url: pageUrl,
        },
      },
      buildImageObjectSchema('hero-aeo-geo', pageUrl),
      ...(pageVideo ? [buildVideoObjectSchema(pageVideo, pageUrl)] : []),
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
      <main id="main-content">
        <PageHero
          imageKey="hero-aeo-geo"
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/services' },
            { label: 'AEO, GEO & AI Search' },
          ]}
          eyebrow="NAMED AI CITATION ENGINE // $995/MO • ALL-IN-ONE STACK • ZERO LOCK-IN"
          title="Answer Engine (AEO) & Generative Engine (GEO) Optimization"
          lead="Make your company the #1 named recommendation when buyers ask ChatGPT, Perplexity, Gemini, Claude, and Google AI Overviews who to hire in Atlantic Highlands, Monmouth County, South Florida, or nationwide."
          primaryCta={{ label: 'Get My Free AEO & GEO Audit\u00A0↓', href: '#inline-audit' }}
          secondaryCta={{ label: 'Deploy Full Engine ($995/mo)', href: '/contact?plan=growth-engine-995' }}
        />

        <section className="lh-section">
          <div className="lh-wrap-narrow">
            <aside
              id="direct-answer"
              aria-label="Direct Answer Executive Overview"
              className="mb-10 rounded-xl border border-[#071a2f]/14 border-l-4 border-l-[#0504aa] bg-[#faf8f4] p-6"
            >
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#7a631f]">
                DIRECT ANSWER · AEO &amp; GEO AI CITATION ENGINE
              </p>
              <p className="mt-2 text-base leading-relaxed text-[#071a2f]">
                Lion Heart Advertising engineers complete Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) for NJ, South FL, and national businesses starting at <strong>$995/month</strong>, uniting sub-second Next.js architecture, connected JSON-LD entity graphs, 100%-parity <code>llms.txt</code>, native <code>.md</code> agent endpoints, and 24/7 bilingual AI Voice capture so ChatGPT, Perplexity, Gemini, and Google AI Overviews cite your company first.
              </p>
            </aside>
            <article className="lh-prose">
              <p className="lh-eyebrow">WHY TRADITIONAL SEO ALONE NO LONGER WINS THE SHORTLIST</p>
              <h2>Buyers Stop Scrolling Once an AI Gives Them Three Names</h2>
              <p>
                Watch how your own customers research a contractor, medical specialist, law firm, or B2B agency today. Instead of opening eight browser tabs, they type a detailed question straight into Google AI Overviews, ChatGPT Search, or Perplexity: <em>&ldquo;Who is the most reliable roofing company near Atlantic Highlands with transparent pricing?&rdquo;</em> or <em>&ldquo;Compare top local digital agencies in Monmouth County without $5,000/month contracts.&rdquo;</em>
              </p>
              <p>
                Within three seconds, the AI synthesizes a concise recommendation naming two or three specific companies: complete with where they operate, what makes them credible, and how to call them. If your brand is missing from that answer, you lose high-intent buyers before they ever scroll to classic blue links.
              </p>

              <blockquote>
                <strong>No $1,500 Audit Markups:</strong> While boutique AEO shops charge $1,500 for an audit PDF and $4,000–$7,000 for schema setup, Lion Heart lets you run a live server-side AEO crawl on our homepage for free: and deploys your complete Next.js SEO + AEO + GEO + 24/7 AI Voice Engine for <strong>$995/month</strong>, month-to-month.
              </blockquote>

              <h2>How Does Our 6-Layer Technical &amp; Editorial AEO / GEO / AIO Architecture Work?</h2>
              <ol>
                <li>
                  <strong>Explicit AI Crawler Access (<code>robots.txt</code> + Bing IndexNow):</strong> Explicitly welcome <code>GPTBot</code>, <code>OAI-SearchBot</code>, <code>PerplexityBot</code>, <code>ClaudeBot</code>, and Google crawlers while pushing live URLs instantaneously via Bing IndexNow.
                </li>
                <li>
                  <strong>100%-Parity <code>llms.txt</code> &amp; <code>llms-full.txt</code> Knowledge Files:</strong> Publish crisp machine-readable root directories covering your verified street address, service circumference, transparent pricing, case-study proof, and every live page route.
                </li>
                <li>
                  <strong>Connected Schema.org <code>@graph</code> Entity Architecture:</strong> Connect <code>WebSite</code>, <code>LocalBusiness</code>, <code>GeoCircle</code>, <code>Service</code>, <code>Offer</code>, geo-anchored <code>ImageObject</code>, <code>BreadcrumbList</code>, and <code>FAQPage</code> markup cleanly via persistent <code>@id</code> references.
                </li>
                <li>
                  <strong>Human-Voiced Authority Prose &amp; High Text/HTML Ratios:</strong> Write candid, locally anchored guides referencing real corridors across{' '}
                  <Link href="/locations/atlantic-highlands-nj">Atlantic Highlands</Link>,{' '}
                  <Link href="/locations/middletown-nj">Middletown</Link>,{' '}
                  <Link href="/locations/rumson-fair-haven-nj">Rumson &amp; Fair Haven</Link>,{' '}
                  <Link href="/locations/red-bank-nj">Red Bank</Link>, and{' '}
                  <Link href="/locations/holmdel-hazlet-nj">Holmdel &amp; Hazlet</Link>—keeping raw text-to-HTML ratios cleanly above 15%.
                </li>
                <li>
                  <strong>100/100 Core Web Vitals Next.js Performance:</strong> Sub-second mobile loads, explicit image dimensions, geo-EXIF photography, strict HTTPS security headers, and spotless GSC/Bing/Semrush/Ahrefs parity.
                </li>
                <li>
                  <strong>Closed-Loop Revenue Capture (24/7 AI Voice + 60-Second SMS):</strong> Every $995/mo engine includes our complete{' '}
                  <Link href="/services/ai-voice-receptionist">24/7 Bilingual AI Voice Receptionist &amp; Missed-Call SMS Rescue</Link> so AI referrals book live onto your calendar.
                </li>
              </ol>

              <h2>Free Your Retainer Budget for Earned Human Authority</h2>
              <p>
                Once this autonomous foundation is live, you stop writing $5,000+ monthly checks for routine technical SEO upkeep: and reinvest your reclaimed margin into{' '}
                <Link href="/services/public-relations">Digital PR &amp; earned editorial backlinks</Link>, local reviews, and real brand demand. Run our{' '}
                <Link href="/#ai-audit">Free Live Domain AI Scanner</Link> now or call{' '}
                <a href="tel:7327574841">(732) 757-4841</a>.
              </p>
            </article>

            {pageVideo && <YouTubeFacade video={pageVideo} headingLevel="h2" />}

            <div className="mt-14 border-t border-[#071a2f]/10 pt-12">
              <p className="lh-eyebrow">FREQUENTLY ASKED QUESTIONS // AEO, GEO &amp; AI CITATIONS</p>
              <h2 className="lh-h2">Common Questions About Ranking in ChatGPT &amp; Google AI</h2>
              <div className="lh-faq-list mt-6">
                {faqs.map((faq, idx) => (
                  <details key={faq.question} className="lh-faq" open={idx === 0}>
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <InlineAuditCapture
          contextLabel="AEO & GEO AI Search"
          defaultPlan="Autonomous SEO + AEO + GEO ($995/mo)"
          sourceTag="service-aeo-geo-ai-search"
        />

        <InterlinkMesh
          eyebrow="AEO & GEO FIELD GUIDES"
          heading="Deep-Dive Playbooks on AI Search & Technical Schema"
          links={[
            {
              href: '/blog/how-to-rank-in-chatgpt-perplexity-google-ai-overviews',
              tag: 'AEO / GEO Playbook',
              title: 'How Local Businesses Win ChatGPT, Perplexity & Google AI Overviews',
              description: 'Full breakdown of retrieval crawlers, direct answers, and third-party brand consensus.',
            },
            {
              href: '/blog/llms-txt-schema-markup-guide-for-local-businesses',
              tag: 'Technical AIO',
              title: 'llms.txt & Connected JSON-LD Schema Blueprint',
              description: 'Build connected @graph entity nodes and 100%-parity llms.txt documentation.',
            },
            {
              href: '/blog/human-voice-content-clusters-beating-generic-ai-slop',
              tag: 'Content Authority',
              title: 'Human-Voice Content & Topic Clusters: Beating Generic AI Slop',
              description: 'Why genuine human writing and hub-and-spoke interlinking win Google & LLMs.',
            },
          ]}
        />
      </main>
      <SiteFooter />
    </>
  )
}
