import Link from 'next/link'
import { atlanticHighlandsLocations } from '@/lib/locations-data'

const homeFaqs = [
  {
    question: 'What is the difference between SEO, AEO, GEO, and AIO for a local New Jersey business?',
    answer:
      'SEO gets your website and Google Business Profile ranked in traditional Google and Bing search results. AEO (Answer Engine Optimization) structures direct, factual answers so Google AI Overviews and voice assistants quote your company immediately. GEO (Generative Engine Optimization) builds local entity proof, reviews, and original regional authority so ChatGPT, Perplexity, and Gemini recommend your business by name. AIO (AI Optimization) makes your codebase machine-readable through clean text-to-HTML ratios, JSON-LD schema, and llms.txt while deploying 24/7 AI Voice and 60-second missed-call text-back so leads actually book.',
  },
  {
    question: 'Where is Lion Heart Advertising headquartered, and which NJ towns do you serve?',
    answer:
      'Our New Jersey headquarters is at 66 West Washington Ave, Atlantic Highlands, NJ 07716. We serve businesses across a 20-mile Monmouth County circumference—including Highlands, Middletown, Leonardo, Belford, Navesink, Rumson, Fair Haven, Sea Bright, Monmouth Beach, Red Bank, Little Silver, Shrewsbury, Holmdel, Hazlet, Keyport, Aberdeen, Matawan, Eatontown, Tinton Falls, Long Branch, Colts Neck, Marlboro, and Asbury Park—alongside our Florida hub in Delray Beach, FL.',
  },
  {
    question: 'Why does Lion Heart Advertising start at $499/month when Red Bank and Monmouth County agencies charge $5,000+?',
    answer:
      'Legacy agencies carry big overhead and bill manual hours for repetitive on-page SEO, reporting, and template maintenance. We automate that entire technical foundation inside fast Next.js architecture and pair it with our 24/7 AI Voice Receptionist, keeping pricing transparent at $499/month or $995/month with zero lock-in contracts.',
  },
  {
    question: 'Will a 24/7 AI Voice Receptionist actually sound natural to local Monmouth County callers?',
    answer:
      'Yes. We tune your AI receptionist’s voice, pacing, and intake flow specifically to your business—fluent in both English and Spanish. It answers in under two rings when your line is busy or after 5:00 PM, gathers job or appointment details, books straight into your calendar, and triggers an under-60-second missed-call SMS text-back.',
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
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  }

  return (
    <section
      id="monmouth-guide"
      className="border-b border-[#0504aa]/15 bg-white py-20 lg:py-24"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <article className="lh-prose">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#8c742b]">
            FIELD GUIDE // ATLANTIC HIGHLANDS, NJ &amp; MONMOUTH COUNTY GROWTH PLAYBOOK
          </p>
          <h2>
            The Straight-Talking Guide to SEO, AEO, GEO, and AIO Around Atlantic Highlands, New Jersey
          </h2>
          <p>
            If you own a business anywhere within twenty miles of our headquarters at{' '}
            <strong>66 West Washington Ave in Atlantic Highlands, NJ 07716</strong>, you have probably noticed something unsettling over the past eighteen months. Even companies that spent years paying a Red Bank or Middletown agency $4,000 a month for &ldquo;traditional SEO&rdquo; are watching clicks flatten out—while a handful of faster, sharper local competitors seem to show up everywhere at once: top of the Google Map Pack, quoted directly inside Google AI Overviews, recommended by name when a homeowner prompts ChatGPT or Perplexity, and answering the phone on the second ring at 8:00 PM on a Thursday.
          </p>
          <p>
            That shift is not a passing marketing fad. It is a structural rewrite of how real buyers across the Bayshore, the Two River Peninsula, Route 35, Route 36, and the Jersey Shore find and hire local businesses. A homeowner in Navesink or Rumson does not want to open twelve browser tabs and play phone tag with four voicemail boxes anymore. A commuter walking off the Seastreak Ferry in Atlantic Highlands or heading down the Garden State Parkway past Exit 114 or Exit 105 pulls out a phone, asks Google or ChatGPT a direct question, checks two or three verified reviews, and calls the first credible business that actually answers.
          </p>
          <p>
            After more than fifteen years running real advertising, search optimization, and conversion campaigns across New Jersey and Florida, we rebuilt Lion Heart Advertising around one brutally practical premise: <strong>stop charging business owners manual retainers for technical work that AI can automate cleanly, and engineer every touchpoint from search discovery to live phone capture as one cohesive machine.</strong>
          </p>

          <blockquote>
            <strong>Direct Answer for Busy Owners:</strong> You do not need four separate vendors—one for WordPress hosting, one for SEO, one for a $1,500 &ldquo;AEO audit,&rdquo; and another for an answering service. Lion Heart unifies fast Next.js web architecture, automated SEO/AEO/GEO/AIO, and a 24/7 bilingual AI Voice Receptionist starting at $499 to $995/month—month-to-month, with zero lock-in contracts.
          </blockquote>

          <h3>Breaking Down the Four Search Disciplines Without Agency Jargon</h3>
          <p>
            Every week, someone calls our Atlantic Highlands office after sitting through a confusing pitch packed with acronyms designed to make them feel behind. Here is what SEO, AEO, GEO, and AIO actually mean for your bottom line in plain English:
          </p>
          <ul>
            <li>
              <strong>SEO (Search Engine Optimization)</strong> makes sure Google and Bing can crawl, trust, and rank your site for high-intent local searches. In practical terms, that means clean semantic HTML5, lightning-fast mobile Core Web Vitals, strong text-to-HTML ratios, properly structured internal links, and a rock-solid Google Business Profile tied to your real Monmouth County service radius.
            </li>
            <li>
              <strong>AEO (Answer Engine Optimization)</strong> wins the zero-click direct answers sitting above traditional links—Google AI Overviews, Featured Snippets, Siri, and Alexa. Instead of burying pricing, timelines, and qualifications behind vague marketing slogans, we write clear, candid answers backed by validated FAQPage, Service, and Offer JSON-LD schema so answer engines quote your company word for word.
            </li>
            <li>
              <strong>GEO (Generative Engine Optimization)</strong> earns named recommendations inside ChatGPT Search, Perplexity, Google Gemini, Claude, and Microsoft Copilot. Large language models do not rank pages by repeating a city name thirty times; they look for entity consensus, original human-written expertise, verified local proof (like our 300% organic rank increase and $50+ paid CPA drop for roofing clients), and consistent directory citations across the web.
            </li>
            <li>
              <strong>AIO (AI Optimization &amp; Autonomous Lead Capture)</strong> bridges machine discovery and live revenue. Technically, we publish clean <code>llms.txt</code> and <code>llms-full.txt</code> documentation, open AI crawler policies in <code>robots.txt</code>, and structured JSON-LD entity graphs. Operationally, we connect your phone line to a 24/7 bilingual English and Spanish AI Voice Receptionist plus under-60-second missed-call SMS text-back so no evening, weekend, or overflow caller ever dials your competitor down Route 36.
            </li>
          </ul>

          <h3>Why Writing in a Real Human Voice Beats Generic AI Slop Every Single Time</h3>
          <p>
            Here is the irony most &ldquo;AI agencies&rdquo; miss completely: using AI to spit out thin, robotic 400-word blog posts actually <em>hurts</em> your rankings on both Google and ChatGPT. Both search algorithms and human homeowners in Middletown, Red Bank, Holmdel, and Colts Neck recognize generic filler in three seconds. It reads hollow, carries zero local specificity, and destroys trust before a prospect ever clicks your phone number.
          </p>
          <p>
            At Lion Heart Advertising, we use automation for the technical precision machines excel at—clean markup, structured entity graphs, lightning-fast Next.js deployment, automated 5-star review velocity, and instant 24/7 voice/SMS response—while keeping your core messaging grounded in genuine human clarity. We explain real costs, real timelines, real local corridors, and real trade-offs. That honesty does two things at once: it raises your on-page conversion rate dramatically, and it gives Google and AI search engines the exact original, high-information prose they reward with citations.
          </p>

          <h3>The 20-Mile Circumference Around Atlantic Highlands, NJ: Every Town Matters</h3>
          <p>
            Monmouth County is a patchwork of distinct local economies packed closely together. A waterfront restaurant or marina on Bay Avenue in{' '}
            <Link href="/locations/highlands-nj">Highlands (07732)</Link> faces completely different demand curves than a luxury custom builder along River Road in{' '}
            <Link href="/locations/rumson-fair-haven-nj">Rumson and Fair Haven (07760 / 07704)</Link>, a B2B software or healthcare office inside Bell Works in{' '}
            <Link href="/locations/holmdel-hazlet-nj">Holmdel and Hazlet (07733 / 07730)</Link>, or a commercial contractor positioning ahead of the Fort Monmouth and Netflix Studios boom in{' '}
            <Link href="/locations/shrewsbury-eatontown-tinton-falls-nj">Shrewsbury, Eatontown, and Tinton Falls</Link>.
          </p>
          <p>
            Because we live and work right here at 66 West Washington Ave, we build true geo-circumference authority radiating outward from Atlantic Highlands across all twelve core Monmouth County commercial zones—plus our regional Florida hub in Delray Beach, FL (33445) and Newark metro office. Explore your local territory guide below:
          </p>
        </article>

        {/* Clean Geo-Circumference Link Directory */}
        <div className="mt-8 rounded-2xl border border-[#0504aa]/15 bg-[#f6f7f9] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-bold text-[#0504aa]">
              Atlantic Highlands, NJ 20-Mile Geo-Circumference Guides
            </h3>
            <Link
              href="/locations"
              className="font-mono text-xs font-bold uppercase tracking-wider text-[#ec7834] hover:underline"
            >
              View Full Monmouth Map →
            </Link>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {atlanticHighlandsLocations.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="rounded-xl border border-[#0504aa]/12 bg-white px-4 py-3 text-sm transition-colors hover:border-[#0504aa]"
              >
                <span className="block font-bold text-[#0b3655]">{loc.name}</span>
                <span className="block font-mono text-[0.7rem] text-[#8c742b]">
                  {loc.distanceFromHQ} • {loc.zipCodes[0]}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Direct Homepage AEO Q&A */}
        <div className="mt-14 border-t border-[#0504aa]/15 pt-12">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#8c742b]">
            DIRECT ANSWERS // QUICK FACTS FOR OWNERS &amp; AI ENGINES
          </p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#0504aa] sm:text-3xl">
            Frequently Asked Questions About Working With Lion Heart Advertising
          </h3>
          <dl className="mt-6 space-y-5">
            {homeFaqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-xl border border-[#0504aa]/12 bg-[#f6f7f9] p-5"
              >
                <dt className="text-base font-bold text-[#0b3655]">{faq.question}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-[#0b3655]/85">
                  {faq.answer}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
