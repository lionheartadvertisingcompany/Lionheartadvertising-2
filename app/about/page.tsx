import Link from 'next/link'
import { buildPageMetadata, buildSpeakableSchema, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage } from '@/lib/hero-images'
import { buildFounderPersonSchema, FOUNDER_ENTITY_ID, FOUNDER_PROFILE_CONFIG } from '@/lib/authors'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { InlineAuditCapture } from '@/components/inline-audit-capture'
import { InterlinkMesh } from '@/components/interlink-mesh'
import { YouTubeFacade } from '@/components/youtube-facade'
import { buildVideoObjectSchema, getYouTubeVideoForRoute } from '@/lib/youtube-videos'

const hero = getHeroImage('hero-agency')
const pageUrl = `${SITE_URL}/about`
const aboutVideo = getYouTubeVideoForRoute('/about')

const comparisonRows = [
  {
    traditional: 'Siloed SEO or ad campaigns disconnected from sales',
    lionHeart: 'End-to-end acquisition funnels integrated directly into your CRM',
  },
  {
    traditional: 'Manual lead follow-up that leaks revenue after hours',
    lionHeart: 'Custom n8n workflows, 24/7 AI Voice, and bots that qualify and route leads nonstop',
  },
  {
    traditional: 'Cookie-cutter templates that stall under Google updates',
    lionHeart: 'Full-stack, high-speed Next.js architecture built for Core Web Vitals and AEO',
  },
  {
    traditional: 'Vanity metrics focused on raw clicks and empty impressions',
    lionHeart: 'Pipeline, booked calls, lower CPA, and verifiable return on ad spend',
  },
]

const trackRecordStats = [
  {
    metric: '20,000+ Hours',
    label: 'Hands-On Leadership',
    detail:
      'Direct execution across digital marketing strategy, technical SEO, direct response, and operational systems engineering.',
  },
  {
    metric: '$0 to $1.8M',
    label: 'Scaled in 18 Months',
    detail:
      'Agency revenue built from scratch through repeatable SEO, Google Business Profile, link building, and web development SOPs.',
  },
  {
    metric: '1.9M+ Sq. Ft.',
    label: 'Commercial Property Leased',
    detail:
      'Directed commercial acquisition funnels and engineered custom property software that filled commercial and storage assets.',
  },
  {
    metric: '100% Capacity',
    label: 'Reached in 6 to 12 Months',
    detail:
      'Filled all 30 beds in a high-acquisition-cost market through disciplined SEO, PR outreach, content, and web conversion.',
  },
]

const growthSteps = [
  {
    num: '01',
    title: 'Audit & Architecture',
    desc: 'We tear down your current search visibility, Core Web Vitals speed, Map Pack coverage, conversion leaks, and CRM workflows to pinpoint the fastest path to qualified revenue.',
  },
  {
    num: '02',
    title: 'Build & Automate',
    desc: 'We deploy conversion-engineered Next.js pages, white-hat SEO and AEO/GEO foundations, and automated GoHighLevel, n8n, and 24/7 AI Voice lead-capture systems.',
  },
  {
    num: '03',
    title: 'Scale & Compound',
    desc: 'We track every lead from first search click or AI citation to closed deal, compounding your organic authority while lowering acquisition costs month over month.',
  },
]

const regionalOffices = [
  {
    badge: 'SOUTH FLORIDA HUB · PALM BEACH COUNTY',
    city: 'Delray Beach & West Palm Beach, FL',
    addr: '2235 Spring Harbor Drive, Delray Beach, FL 33445',
    desc: 'Serving West Palm Beach, Delray Beach, Boca Raton, Boynton Beach, Wellington, and North Broward County with local SEO, AEO, and custom AI systems.',
  },
  {
    badge: 'NEW JERSEY HQ · MONMOUTH COUNTY',
    city: 'Atlantic Highlands, NJ',
    addr: '66 West Washington Ave, Atlantic Highlands, NJ 07716',
    desc: 'Founded July 18, 2009 near First Avenue and Route 36, serving our 25-mile Monmouth, Middlesex, Ocean County, and Staten Island circumference.',
  },
  {
    badge: 'NORTH JERSEY METRO OFFICE',
    city: 'Newark, NJ',
    addr: '86 Bloomfield Ave, Newark, NJ 07104',
    desc: 'Metropolitan New York and Northern New Jersey B2B growth consulting, earned Digital PR, and custom full-stack engineering.',
  },
]

const agencyFaqs = [
  {
    question: 'Where is Lion Heart Advertising located, and who do you work with?',
    answer:
      'Lion Heart Advertising operates from Palm Beach County, Florida (2235 Spring Harbor Drive, Delray Beach, FL 33445 serving West Palm Beach and South Florida) and our founding headquarters in Atlantic Highlands, New Jersey (66 West Washington Ave, Atlantic Highlands, NJ 07716), plus our Newark metro office. We partner with local, regional, and national B2B and service-based businesses looking to scale qualified lead flow and automate sales operations.',
  },
  {
    question: 'How is Lion Heart Advertising different from a standard SEO agency?',
    answer:
      'In addition to technical SEO, earned link building, AEO/GEO, and Google Ads, we engineer the backend infrastructure (custom Next.js websites, GoHighLevel funnels, n8n automation workflows, and 24/7 AI voice bots) so every new visitor and phone call converts into a tracked opportunity.',
  },
  {
    question: 'Do you use white-hat SEO practices?',
    answer:
      'Yes. Every campaign follows strict white-hat technical SEO, verifiable E-E-A-T authority building, and clean semantic HTML5 architecture designed to survive Google core updates and earn named citations in ChatGPT, Perplexity, Gemini, and Google AI Overviews.',
  },
  {
    question: 'Do you lock clients into long-term agency contracts?',
    answer:
      'No. Our core plans run month-to-month starting at $499/mo for 24/7 AI Voice & Local Map Pack Rescue and $995/mo for the Autonomous SEO + AEO + GEO Engine, alongside our $1,995 one-time 14-Day Launch Sprint. You keep 100% ownership of your domain, codebase, ad accounts, and CRM data.',
  },
  {
    question: 'Who leads strategy and systems architecture at Lion Heart Advertising?',
    answer:
      'Strategy and technical architecture are led directly by founder Peter DiMaira, a growth marketing executive, technical SEO specialist, and systems automation architect with over 20,000 hands-on hours scaling agencies and client revenue pipelines.',
  },
]

export const metadata = buildPageMetadata({
  path: '/about',
  title: 'About Lion Heart Advertising | SEO, Lead Gen & AI Systems',
  description:
    'Lion Heart Advertising combines white-hat SEO, AEO, lead generation, and custom AI automation to build predictable revenue systems in FL and NJ.',
  image: hero.publicPath,
  imageAlt: hero.alt,
})

export default function AboutPage() {
  const founderSchema = buildFounderPersonSchema()
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'About Lion Heart Advertising',
        description:
          'Lion Heart Advertising combines technical SEO, Answer Engine Optimization (AEO), high-ROI lead generation, and custom GoHighLevel, n8n, and AI workflow automation.',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${SITE_URL}/#agency` },
        about: { '@id': FOUNDER_ENTITY_ID },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        ...(aboutVideo ? { video: { '@id': `${pageUrl}#video` } } : {}),
        speakable: buildSpeakableSchema(['h1', '#direct-answer p', '.lh-prose p:first-of-type']),
      },
      ...(founderSchema ? [founderSchema] : []),
      buildImageObjectSchema('hero-agency', pageUrl),
      ...(aboutVideo ? [buildVideoObjectSchema(aboutVideo, pageUrl)] : []),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'About Lion Heart Advertising', item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: agencyFaqs.map((f) => ({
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
          imageKey="hero-agency"
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'About Us' },
          ]}
          eyebrow="ABOUT LION HEART ADVERTISING · WEST PALM BEACH, FL & ATLANTIC HIGHLANDS, NJ"
          title="We Don’t Just Run Campaigns. We Engineer Predictable Revenue Systems."
          lead="Lion Heart Advertising combines technical SEO, high-ROI lead generation, and custom AI workflow automation to turn your digital presence into a measurable, scalable acquisition machine."
          primaryCta={{ label: 'Book Free Growth Strategy Call →', href: '/contact?plan=free-audit' }}
          secondaryCta={{ label: 'Meet Founder Peter DiMaira', href: '/founder' }}
          riskReversal="15-minute actionable breakdown · No long-term lock-ins · Built on transparent data"
        />

        {/* Top-30% Answer-First AEO Block */}
        <section id="direct-answer" className="border-b border-[#071a2f]/12 bg-[#faf8f4] py-8 sm:py-10">
          <div className="lh-wrap-narrow">
            <div className="rounded-xl border-l-4 border-[#0504aa] bg-white p-6 shadow-sm sm:p-7">
              <p className="lh-eyebrow">ENTITY OVERVIEW · ANSWER-FIRST SUMMARY</p>
              <h2 className="mt-2 text-xl font-extrabold tracking-tight text-[#071a2f] sm:text-2xl">
                What Does Lion Heart Advertising Do?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#1c3145]">
                Lion Heart Advertising is a growth marketing and systems automation agency operating across Palm Beach County (West Palm Beach and Delray Beach, Florida) and Monmouth County (Atlantic Highlands, New Jersey), founded by{' '}
                <Link
                  href="/founder"
                  className="font-bold text-[#0504aa] underline decoration-[#0504aa]/40 underline-offset-4 hover:text-[#071a2f]"
                >
                  {FOUNDER_PROFILE_CONFIG.name}
                </Link>
                . We help growth-focused businesses capture high-intent demand through white-hat Search Engine Optimization (SEO), Answer Engine Optimization (AEO), paid acquisition, and custom CRM and AI automation built on GoHighLevel, n8n, 24/7 AI Voice, and full-stack Next.js web engineering.
              </p>
            </div>
          </div>
        </section>

        {/* Proven Leadership Track Record Strip */}
        <section className="lh-section-navy py-12 sm:py-14">
          <div className="lh-wrap">
            <div className="max-w-2xl">
              <p className="lh-eyebrow-gold">PROVEN LEADERSHIP TRACK RECORD</p>
              <h2 className="lh-h2-light">
                Built by Operators Who Have Scaled Agencies and Pipelines Firsthand
              </h2>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {trackRecordStats.map((item) => (
                <div
                  key={item.metric}
                  className="rounded-xl border border-white/15 bg-white/[0.04] p-6"
                >
                  <p className="whitespace-nowrap font-mono text-2xl font-extrabold tracking-tight text-[#e8b84b] xl:text-[1.75rem]">
                    {item.metric}
                  </p>
                  <p className="mt-1.5 text-sm font-bold uppercase tracking-wider text-white">
                    {item.label}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* The Lion Heart Difference: Comparison + Narrative */}
        <section className="lh-section">
          <div className="lh-wrap">
            <div className="max-w-3xl">
              <p className="lh-eyebrow">THE LION HEART DIFFERENCE</p>
              <h2 className="lh-h2">Why Do Most Traditional Marketing Agencies Fail?</h2>
              <div className="lh-prose mt-4">
                <p>
                  Most marketing agencies hand you vanity traffic, disconnected landing pages, and a bloated monthly retainer, leaving your sales team to chase unqualified leads manually while after-hours phone calls roll straight to voicemail. Lion Heart Advertising operates at the intersection of growth marketing and systems architecture.
                </p>
                <p>
                  Every engagement follows three operational principles: first, eliminate existing conversion leaks (slow mobile load times, broken contact forms, missed after-hours calls, and unverified Google Business Profiles) before increasing ad spend; second, own 100% of your company assets including domains, GitHub repositories, Vercel hosting, Google Analytics, Search Console, Bing Webmaster Tools, and CRM pipelines with zero agency hostage agreements; and third, verify every launch through automated 4-pillar technical SEO, AIO, AEO, and GEO audits plus live mobile and desktop browser inspection before publishing.
                </p>
                <p>
                  Since July 18, 2009, we have paired direct-response discipline with modern full-stack software engineering. Instead of billing $5,000 to $15,000 per month for routine WordPress babysitting and opaque PDF reports, we automate the technical foundation (100/100 Core Web Vitals Next.js builds, connected Schema.org JSON-LD entity graphs, 100%-parity llms.txt documentation, n8n workflows, GoHighLevel pipelines, and 24/7 bilingual AI Voice reception) so your budget goes straight into booked jobs, qualified pipeline, and compounding search authority.
                </p>
              </div>
            </div>

            {/* Responsive High-Contrast Comparison Table */}
            <div className="mt-9 overflow-x-auto rounded-xl border border-[#071a2f]/18 bg-white shadow-sm">
              <table className="w-full min-w-[320px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#071a2f]/15 bg-[#071a2f] text-white">
                    <th className="px-5 py-4 font-mono text-xs font-bold uppercase tracking-wider text-white/85">
                      Traditional Agencies
                    </th>
                    <th className="px-5 py-4 font-mono text-xs font-bold uppercase tracking-wider text-[#e8b84b]">
                      Lion Heart Advertising
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#071a2f]/12 text-sm sm:text-base">
                  {comparisonRows.map((row) => (
                    <tr key={row.traditional} className="align-top">
                      <td className="px-5 py-4 text-[#3f5368]">{row.traditional}</td>
                      <td className="bg-[#faf8f4] px-5 py-4 font-semibold text-[#071a2f]">
                        {row.lionHeart}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Founder Spotlight Band Linking Directly to /founder */}
            {aboutVideo && (
              <div className="mt-10 max-w-4xl">
                <YouTubeFacade video={aboutVideo} headingLevel="h3" className="my-0" />
              </div>
            )}

            <div className="mt-12 grid items-center gap-8 rounded-xl border border-[#071a2f]/15 bg-[#faf8f4] p-6 sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                  {FOUNDER_PROFILE_CONFIG.headshotPath && (
                    <figure className="shrink-0">
                      <picture>
                        <source srcSet={FOUNDER_PROFILE_CONFIG.headshotPath} type="image/webp" />
                        <img
                          src={FOUNDER_PROFILE_CONFIG.headshotJpgPath}
                          alt={FOUNDER_PROFILE_CONFIG.headshotAlt}
                          width={FOUNDER_PROFILE_CONFIG.headshotWidth}
                          height={FOUNDER_PROFILE_CONFIG.headshotHeight}
                          loading="lazy"
                          decoding="async"
                          className="size-28 rounded-xl border-2 border-[#071a2f]/20 object-cover object-top shadow-sm sm:size-36"
                        />
                      </picture>
                      <figcaption className="mt-1.5 text-center font-mono text-[0.68rem] font-semibold text-[#4a6075]">
                        Peter DiMaira
                      </figcaption>
                    </figure>
                  )}
                  <div>
                    <p className="lh-eyebrow">LEADERSHIP &amp; E-E-A-T ACCOUNTABILITY</p>
                    <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-[#071a2f]">
                      Led by Founder {FOUNDER_PROFILE_CONFIG.name}
                    </h3>
                    <p className="mt-1 font-mono text-xs font-bold uppercase tracking-wider text-[#7a631f]">
                      Digital Marketing Specialist · Technical SEO &amp; AI Systems Architect
                    </p>
                    <p className="mt-3 text-base leading-relaxed text-[#1c3145]">
                      Every search architecture, automation workflow, and conversion system deployed by Lion Heart Advertising draws on Peter DiMaira&apos;s 20,000+ hours scaling agencies, directing commercial real estate lead engines, and shipping production GoHighLevel, n8n, Node.js, Flutter, and Next.js infrastructure across South Florida and New Jersey.
                    </p>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <Link href="/founder" className="lh-btn-primary">
                    Read Peter DiMaira&apos;s Full Track Record →
                  </Link>
                  <a
                    href={FOUNDER_PROFILE_CONFIG.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer me"
                    className="lh-text-link"
                  >
                    Connect on LinkedIn ↗
                  </a>
                  <a
                    href={FOUNDER_PROFILE_CONFIG.xUrl}
                    target="_blank"
                    rel="noopener noreferrer me"
                    className="lh-text-link"
                  >
                    Follow on X (@peterdimaira) ↗
                  </a>
                </div>
              </div>

              <aside className="rounded-lg border border-[#071a2f]/12 bg-white p-5 lg:col-span-4">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a631f]">
                  VERIFIED AGENCY BENCHMARKS
                </p>
                <dl className="mt-4 space-y-3 text-sm">
                  {[
                    { label: 'Founded', val: 'July 18, 2009 (17+ Yrs)' },
                    { label: 'Organic Rank Lift', val: '+300% (AASTRO)' },
                    { label: 'Paid CPA Drop', val: '> $50 / Conversion' },
                    { label: 'Google Rating', val: '5.0 ★ (7 Reviews)' },
                    { label: 'Contract Lock-In', val: 'Zero (Month-to-Month)' },
                    { label: 'Asset Ownership', val: '100% Domain & Code' },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="flex items-center justify-between gap-3 border-b border-[#071a2f]/10 pb-2.5 last:border-0 last:pb-0"
                    >
                      <dt className="text-[#3f5368]">{stat.label}</dt>
                      <dd className="font-bold text-[#0504aa]">{stat.val}</dd>
                    </div>
                  ))}
                </dl>
              </aside>
            </div>
          </div>
        </section>

        {/* 3-Step Plan: How We Build Your Growth Engine */}
        <section className="lh-section-tint">
          <div className="lh-wrap">
            <div className="max-w-2xl">
              <p className="lh-eyebrow">OUR 3-STEP SYSTEM</p>
              <h2 className="lh-h2">How Do We Build Your Growth Engine?</h2>
              <p className="mt-3 text-base leading-relaxed text-[#33485c]">
                No mystery retainers or 90-day onboarding stalls. Every engagement follows three clear engineering milestones built around booked revenue.
              </p>
            </div>

            <ol className="mt-10 grid gap-6 md:grid-cols-3">
              {growthSteps.map((s) => (
                <li key={s.num} className="lh-card p-6 sm:p-7">
                  <span className="inline-flex size-11 items-center justify-center rounded-xl bg-[#071a2f] font-mono text-sm font-bold text-[#e8b84b]">
                    {s.num}
                  </span>
                  <h3 className="mt-4 text-xl font-extrabold text-[#071a2f]">{s.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#33485c]">{s.desc}</p>
                </li>
              ))}
            </ol>

            {/* Verified Physical Hubs */}
            <div className="mt-14">
              <p className="lh-eyebrow">VERIFIED REGIONAL OPERATIONS</p>
              <h2 className="lh-h2">Two Coastal Hubs, Zero Anonymous Ticket Queues</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#33485c]">
                Whether you serve clients around{' '}
                <Link href="/locations/west-palm-beach-palm-beach-fl" className="font-semibold text-[#0504aa] underline underline-offset-4">
                  West Palm Beach
                </Link>
                ,{' '}
                <Link href="/locations/delray-beach-fl" className="font-semibold text-[#0504aa] underline underline-offset-4">
                  Delray Beach
                </Link>
                ,{' '}
                <Link href="/locations/boca-raton-fl" className="font-semibold text-[#0504aa] underline underline-offset-4">
                  Boca Raton
                </Link>
                ,{' '}
                <Link href="/locations/atlantic-highlands-nj" className="font-semibold text-[#0504aa] underline underline-offset-4">
                  Atlantic Highlands
                </Link>
                , or{' '}
                <Link href="/locations/red-bank-nj" className="font-semibold text-[#0504aa] underline underline-offset-4">
                  Red Bank
                </Link>
                , you get direct access to senior strategists at{' '}
                <a href="tel:7327574841" className="font-bold text-[#0504aa] underline underline-offset-4">
                  (732) 757-4841
                </a>
                .
              </p>

              <div className="mt-6 grid gap-6 md:grid-cols-3">
                {regionalOffices.map((office) => (
                  <div key={office.city} className="lh-card p-6">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a631f]">
                      {office.badge}
                    </span>
                    <h3 className="mt-2 text-lg font-extrabold text-[#071a2f]">{office.city}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#33485c]">{office.desc}</p>
                    <p className="mt-4 border-t border-[#071a2f]/10 pt-3 text-xs font-semibold text-[#071a2f]">
                      {office.addr}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Visible Semantic FAQ Accordion */}
        <section className="lh-section">
          <div className="lh-wrap-narrow">
            <p className="lh-eyebrow">FREQUENTLY ASKED QUESTIONS</p>
            <h2 className="lh-h2">Common Questions About Lion Heart Advertising</h2>
            <div className="lh-faq-list mt-6">
              {agencyFaqs.map((faq, idx) => (
                <details key={faq.question} className="lh-faq" open={idx === 0}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom 2-Step Conversion Band */}
        <InlineAuditCapture
          contextLabel="Growth & Systems"
          defaultPlan="Free Growth & Systems Audit"
          sourceTag="about-page-bottom"
          heading="Ready to Turn Traffic Into Automated Revenue?"
          subcopy="Stop stitching together freelancers, bloated agencies, and broken CRMs. Get a clear roadmap built by an operator who has scaled agencies and client pipelines from the ground up."
          ctaLabel="Get My Free Growth Audit →"
          riskReversal="15-minute actionable breakdown · No long-term lock-ins · Built on transparent data"
        />

        <InterlinkMesh
          eyebrow="EXPLORE FURTHER"
          heading="Inspect Our Leadership, Services & Proof"
          links={[
            {
              href: '/editorial-standards',
              tag: 'Publishing Standards',
              title: 'Editorial Standards & Live Proof Ledger',
              description: 'Inspect our Core Web Vitals verification, human-voice review rules, and 24-hour corrections policy.',
            },
            {
              href: '/reports/2027-nj-fl-local-ai-seo-benchmark',
              tag: '2027 Field Study',
              title: 'NJ & FL Local AI & Technical SEO Benchmark',
              description: 'Original live crawl telemetry across 63 Monmouth County NJ and Palm Beach FL service sites.',
            },
            {
              href: '/founder',
              tag: 'Founder Profile',
              title: 'Peter DiMaira: Founder & Chief Growth Architect',
              description: 'Review 20,000+ hours of verified SEO, agency scaling, and AI automation milestones.',
            },
          ]}
        />
      </main>
      <SiteFooter />
    </>
  )
}
