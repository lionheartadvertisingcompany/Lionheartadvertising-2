import Link from 'next/link'
import { atlanticHighlandsLocations, delrayBeachLocations } from '@/lib/locations-data'
import { allIndustries } from '@/lib/industries-data'

const homeFaqs = [
  {
    question: 'What is the difference between SEO, AEO, GEO, and AIO for a local New Jersey or Florida business?',
    answer:
      'SEO gets your website and Google Business Profile ranked in traditional Google and Bing search results. AEO (Answer Engine Optimization) structures direct, factual answers so Google AI Overviews and voice assistants quote your company immediately. GEO (Generative Engine Optimization) builds local entity proof, reviews, and original regional authority so ChatGPT, Perplexity, and Gemini recommend your business by name. AIO (AI Optimization) makes your codebase machine-readable through clean text-to-HTML ratios, connected JSON-LD schema, and llms.txt while deploying 24/7 bilingual AI Voice and 60-second missed-call text-back so leads actually book.',
  },
  {
    question: 'Where is Lion Heart Advertising located, and which NJ and FL towns do you serve?',
    answer:
      'We operate two verified coastal hubs: our New Jersey headquarters at 66 West Washington Ave, Atlantic Highlands, NJ 07716 (serving 20 hubs across a 25-mile Monmouth, Middlesex, Ocean & Staten Island circumference from Red Bank, Middletown, and Holmdel to Freehold, Belmar, Edison, Brick, and Staten Island) and our South Florida hub at 2235 Spring Harbor Drive, Delray Beach, FL 33445 (serving 12 Palm Beach & North Broward hubs).',
  },
  {
    question: 'Why does Lion Heart Advertising start at $499/month when Red Bank and Monmouth County agencies charge $5,000+?',
    answer:
      'Legacy agencies carry big overhead and bill manual hours for repetitive on-page SEO, reporting, and WordPress plugin maintenance. We automate that entire technical foundation inside fast Next.js architecture and pair it with our 24/7 AI Voice Receptionist, keeping pricing transparent at $499/month or $995/month with zero lock-in contracts.',
  },
  {
    question: 'Will a 24/7 AI Voice Receptionist sound natural to local Monmouth County callers?',
    answer:
      'Yes. We tune your AI receptionist’s voice, pacing, and intake flow specifically to your business: fluent in both English and Spanish. It answers in under two rings when your line is busy or after 5:00 PM, gathers job or appointment details, books straight into your calendar, and triggers an under-60-second missed-call SMS text-back.',
  },
  {
    question: 'Do we own our website, domain, and content if we ever decide to stop?',
    answer:
      'Yes, 100%. Every plan is strictly month-to-month. You retain full ownership of your domain, website codebase, Google Business Profile, and analytics accounts with zero hostage fees.',
  },
]

export function MonmouthEditorial() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: homeFaqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  }

  return (
    <section id="monmouth-guide" className="lh-section-tint">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="lh-wrap-narrow">
        <article className="lh-prose">
          <p className="lh-eyebrow">
            08: LOCAL FIELD GUIDE · ATLANTIC HIGHLANDS, NJ &amp; DELRAY BEACH, FL
          </p>
          <h2>
            The Straight-Talking Guide to SEO, AEO, GEO, and AIO Around Atlantic Highlands, New Jersey
          </h2>
          <p>
            If you own a business anywhere within twenty miles of our headquarters at{' '}
            <strong>66 West Washington Ave in Atlantic Highlands, NJ 07716</strong>, you have likely noticed a major shift over the past eighteen months. Even companies that paid a Red Bank or Middletown agency $4,000 a month for &ldquo;traditional SEO&rdquo; are watching clicks flatten: while sharper local competitors show up everywhere at once: top of the Google Map Pack, quoted directly inside Google AI Overviews, recommended by name inside ChatGPT and Perplexity, and answering the phone on ring two at 8:00 PM.
          </p>
          <p>
            After over 17 years running direct-response advertising, search engineering, and conversion campaigns across New Jersey and Florida, we rebuilt Lion Heart Advertising around one brutally practical premise: <strong>stop billing business owners manual retainers for technical work software handles cleanly, and unify discovery plus 24/7 phone capture in one fast Next.js machine.</strong>
          </p>

          <blockquote>
            <strong>Direct Answer for Busy Owners:</strong> Skip juggling four separate vendors for WordPress maintenance, SEO, a $1,500 AEO audit, and an answering service. Lion Heart unifies fast Next.js architecture, automated SEO/AEO/GEO/AIO, and a 24/7 bilingual AI Voice Receptionist starting at $499 to $995/month: month-to-month, zero lock-in.
          </blockquote>

          <h3>How Do the Four Search Layers Work Without Agency Jargon?</h3>
          <ul>
            <li>
              <strong>SEO (Search Engine Optimization):</strong> Lean semantic HTML5, sub-second mobile Core Web Vitals, 15%+ text-to-HTML ratios, clean internal links, and a spotless Google Business Profile radiating across Monmouth County.
            </li>
            <li>
              <strong>AEO (Answer Engine Optimization):</strong> Clear, candid answers to pricing, timeline, and territory questions backed by validated <code>FAQPage</code>, <code>Service</code>, and <code>Offer</code> JSON-LD so Google AI Overviews and voice assistants quote you verbatim.
            </li>
            <li>
              <strong>GEO (Generative Engine Optimization):</strong> Verifiable entity consensus, original human-written regional expertise, proven case studies (+300% organic rank lift, &gt;$50 CPA drop), and earned Digital PR so ChatGPT, Perplexity, and Gemini name your company first.
            </li>
            <li>
              <strong>AIO (AI Optimization &amp; 24/7 Call Capture):</strong> Open AI crawler policies, 100%-parity <code>llms.txt</code> documentation, and a 24/7 bilingual AI Voice Receptionist + under-60-second missed-call SMS text-back so every high-intent lead books live.
            </li>
          </ul>

          <h3>25-Mile NJ/NY &amp; 20-Mile South Florida Circumferences</h3>
          <p>
            In New Jersey, we anchor at 66 West Washington Ave: spanning <Link href="/locations/highlands-nj">Highlands (07732)</Link>, <Link href="/locations/rumson-fair-haven-nj">Rumson &amp; Fair Haven</Link>, <Link href="/locations/red-bank-nj">Red Bank</Link>, <Link href="/locations/holmdel-hazlet-nj">Holmdel</Link>, <Link href="/locations/freehold-manalapan-nj">Freehold &amp; Manalapan</Link>, <Link href="/locations/woodbridge-edison-nj">Woodbridge &amp; Edison</Link>, and <Link href="/locations/staten-island-ny">Staten Island</Link>. In South Florida, our hub at 2235 Spring Harbor Drive in <Link href="/locations/delray-beach-fl">Delray Beach (33445)</Link> radiates across <Link href="/locations/boca-raton-fl">Boca Raton</Link>, <Link href="/locations/boynton-beach-fl">Boynton Beach</Link>, <Link href="/locations/wellington-royal-palm-beach-fl">Wellington</Link>, and <Link href="/locations/west-palm-beach-palm-beach-fl">West Palm Beach</Link>. Open any regional or industry directory below:
          </p>
        </article>

        {/* Clean Expandable Hairline Directories (100% SSR Crawlable, Zero Mobile Scroll Bloat) */}
        <div className="lh-faq-list mt-8">
          <details className="lh-faq">
            <summary>Atlantic Highlands, NJ 25-Mile Area Guides (20 NJ/NY Hubs)</summary>
            <div className="pb-6">
              <div className="grid grid-cols-1 gap-x-6 border-t border-[#071a2f]/10 sm:grid-cols-2 md:grid-cols-3">
                {atlanticHighlandsLocations.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`/locations/${loc.slug}`}
                    className="flex min-h-11 items-center justify-between gap-2 border-b border-[#071a2f]/10 py-2 text-sm hover:text-[#0504aa]"
                  >
                    <span className="font-bold text-[#071a2f]">{loc.name}</span>
                    <span className="font-mono text-xs text-[#7a631f]">{loc.zipCodes[0]}</span>
                  </Link>
                ))}
              </div>
              <div className="mt-3">
                <Link href="/locations#atlantic-highlands-nj" className="lh-text-link">
                  View Full NJ/NY Map Directory →
                </Link>
              </div>
            </div>
          </details>

          <details className="lh-faq">
            <summary>Delray Beach, FL 20-Mile Area Guides (12 South FL Towns)</summary>
            <div className="pb-6">
              <div className="grid grid-cols-1 gap-x-6 border-t border-[#071a2f]/10 sm:grid-cols-2 md:grid-cols-3">
                {delrayBeachLocations.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`/locations/${loc.slug}`}
                    className="flex min-h-11 items-center justify-between gap-2 border-b border-[#071a2f]/10 py-2 text-sm hover:text-[#0504aa]"
                  >
                    <span className="font-bold text-[#071a2f]">{loc.name}</span>
                    <span className="font-mono text-xs text-[#7a631f]">{loc.zipCodes[0]}</span>
                  </Link>
                ))}
              </div>
              <div className="mt-3">
                <Link href="/locations#delray-beach-fl" className="lh-text-link">
                  View Full South Florida Directory →
                </Link>
              </div>
            </div>
          </details>

          <details className="lh-faq">
            <summary>AI Service Industry Blueprints ({allIndustries.length} High-ROI Niches)</summary>
            <div className="pb-6">
              <div className="grid grid-cols-1 gap-x-6 border-t border-[#071a2f]/10 sm:grid-cols-2 md:grid-cols-3">
                {allIndustries.map((ind) => (
                  <Link
                    key={ind.slug}
                    href={`/industries/${ind.slug}`}
                    className="flex min-h-11 items-center justify-between gap-2 border-b border-[#071a2f]/10 py-2 text-sm hover:text-[#0504aa]"
                  >
                    <span className="font-bold text-[#071a2f]">{ind.shortName}</span>
                    <span className="font-mono text-xs text-[#7a631f]">{ind.avgTicketRange}</span>
                  </Link>
                ))}
              </div>
              <div className="mt-3">
                <Link href="/industries" className="lh-text-link">
                  Explore All {allIndustries.length} Industry Blueprints →
                </Link>
              </div>
            </div>
          </details>
        </div>

        <div className="mt-14 pt-4">
          <p className="lh-eyebrow">DIRECT ANSWERS · FREQUENTLY ASKED QUESTIONS</p>
          <h3 className="lh-h2">Common Questions About Lion Heart Advertising</h3>
          <div className="lh-faq-list mt-6">
            {homeFaqs.map((faq, idx) => (
              <details key={faq.question} className="lh-faq" open={idx === 0}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
