import Link from 'next/link'
import { buildPageMetadata, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage } from '@/lib/hero-images'
import { buildFounderPersonSchema } from '@/lib/authors'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { InterlinkMesh } from '@/components/interlink-mesh'

const hero = getHeroImage('hero-agency')
const pageUrl = `${SITE_URL}/agency`

const steps = [
  {
    num: '01',
    title: 'Situation Analysis & Live Technical Audit',
    desc: 'We benchmark your Monmouth County or South Florida competitors across Google Maps, ChatGPT, Perplexity, mobile Core Web Vitals, and carrier missed-call leaks before touching a single dollar of budget.',
  },
  {
    num: '02',
    title: 'Commercial Intent & Territory Mapping',
    desc: 'We separate high-margin transactional searches from vanity clicks and map your exact 20-mile service circumference so every page captures ready-to-buy local prospects.',
  },
  {
    num: '03',
    title: 'Hard Commercial KPIs (CPL, CAC & Call Capture)',
    desc: 'We anchor accountability strictly on Cost Per Qualified Lead, booked phone calls, Customer Acquisition Cost, and verified AI citations: never empty vanity impressions.',
  },
  {
    num: '04',
    title: 'Autonomous Technical & AI Architecture',
    desc: 'We deploy lean Next.js speed, connected Schema.org entity graphs, 100%-parity llms.txt documentation, geo-EXIF photography, and 24/7 bilingual AI Voice reception.',
  },
  {
    num: '05',
    title: 'Human-Led Brand Authority & Digital PR',
    desc: 'With repetitive maintenance automated cleanly, senior strategists focus on earned backlinks, AP press coverage, commercial video, and conversion copy.',
  },
  {
    num: '06',
    title: 'Closed-Loop 30-Day ROI Reviews',
    desc: 'Every month we inspect live call logs, Map Pack geogrids, GSC/Bing indexing, and closed revenue: earning your renewal month-to-month with zero lock-in contracts.',
  },
]

const agencyFaqs = [
  {
    question: 'How long has Lion Heart Advertising been in business?',
    answer:
      'Lion Heart Advertising was founded on July 18, 2009: bringing over 17 years of proven agency execution and 50+ years of collective senior marketing, direct-response, and engineering experience across New Jersey and Florida.',
  },
  {
    question: 'Where are your physical offices located?',
    answer:
      'Our New Jersey headquarters is at 66 West Washington Ave, Atlantic Highlands, NJ 07716. We also operate our Florida hub at 2235 Spring Harbor Drive, Delray Beach, FL 33445 and our Newark metro office at 86 Bloomfield Ave, Newark, NJ 07104.',
  },
  {
    question: 'Why did Lion Heart move away from traditional $5,000+/month retainers?',
    answer:
      'Legacy retainers bill business owners senior agency rates for manual on-page tweaks, WordPress plugin babysitting, and monthly PDF printouts. Automating that entire technical foundation inside Next.js and pairing it with 24/7 AI call capture lets us deliver better performance at $499 to $995/mo with zero long-term contracts.',
  },
]

export const metadata = buildPageMetadata({
  path: '/agency',
  title: 'About Lion Heart Advertising | Atlantic Highlands NJ',
  description:
    'Founded in 2009: Lion Heart Advertising in Atlantic Highlands, NJ & Delray Beach, FL delivers SEO, AEO, GEO & 24/7 AI Voice with zero lock-in.',
  image: hero.publicPath,
  imageAlt: hero.alt,
})

export default function AgencyPage() {
  const founderSchema = buildFounderPersonSchema()
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'About Lion Heart Advertising',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${SITE_URL}/#agency` },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
      },
      ...(founderSchema ? [founderSchema] : []),
      buildImageObjectSchema('hero-agency', pageUrl),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'About Our Agency', item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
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
            { label: 'Agency' },
          ]}
          eyebrow="FOUNDED 2009 // ATLANTIC HIGHLANDS, NJ & DELRAY BEACH, FL"
          title="17+ Years of Direct-Response Discipline Meets Autonomous AI"
          lead="We built Lion Heart Advertising across kitchen tables, job-site trailers, clinics, and boardrooms: and tore up the bloated $5,000/month retainer model for good."
          primaryCta={{ label: 'Book a 15-Min Strategy Call ↗', href: '/contact' }}
          secondaryCta={{ label: 'Inspect Client Case Studies', href: '/showcase' }}
        />

        <section className="lh-section">
          <div className="lh-wrap">
            <div className="grid items-start gap-12 lg:grid-cols-12">
              <article className="lh-prose lg:col-span-7">
                <p className="lh-eyebrow">OUR MISSION // REAL ACCOUNTABILITY</p>
                <h2>Marketing Is Either a Measurable Profit Engine or Dead Weight</h2>
                <p>
                  We operate our New Jersey headquarters at <strong>66 West Washington Ave in Atlantic Highlands, NJ 07716</strong>, right off Route 36 near First Avenue and the Seastreak Ferry, alongside our Florida hub at <strong>2235 Spring Harbor Drive in Delray Beach, FL 33445</strong> and our Newark metro office. Over 17+ years in business and 50+ years of collective senior experience, watching traditional agencies lock local owners into $5,000 to $15,000 monthly contracts for repetitive busywork convinced us to engineer a far cleaner model.
                </p>
                <p>
                  Today, we automate 100% of the repetitive technical stack: On-Page SEO, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), AI Optimization (AIO), 100/100 Core Web Vitals Next.js builds, and 24/7 bilingual AI Voice + under-60-second missed-call text-back: keeping monthly pricing transparent at $499 to $995/mo with zero lock-in contracts and 100% client ownership.
                </p>
                <p>
                  Whether you serve neighbors in{' '}
                  <Link href="/locations/atlantic-highlands-nj">Atlantic Highlands</Link>,{' '}
                  <Link href="/locations/highlands-nj">Highlands</Link>,{' '}
                  <Link href="/locations/middletown-nj">Middletown</Link>,{' '}
                  <Link href="/locations/rumson-fair-haven-nj">Rumson &amp; Fair Haven</Link>,{' '}
                  <Link href="/locations/red-bank-nj">Red Bank</Link>,{' '}
                  <Link href="/locations/holmdel-hazlet-nj">Holmdel &amp; Hazlet</Link>, or Palm Beach County, you get direct phone access to senior strategists at{' '}
                  <a href="tel:7327574841">(732) 757-4841</a>—never an anonymous ticket queue.
                </p>
                <h3>Why Human Senior Accountability Still Matters in an AI-First Era</h3>
                <p>
                  Automation is extraordinary at speed, consistency, structured data hygiene, 24/7 call pickup, and instant SMS rescue: and terrible at genuine local judgment, positioning courage, and real relationships. Every Lion Heart client gets both halves working in lockstep: clean Next.js and AI engineering that passes Google Search Console, Bing Webmaster Tools, Semrush, and Ahrefs cleanly, guided by experienced New Jersey and Florida marketing veterans who explain every single KPI in plain English, protect your margins, and hand you 100% ownership of every domain, codebase, and customer record we build. Ready to compare your current marketing spend against real month-to-month accountability? Call <a href="tel:7327574841">(732) 757-4841</a> or stop by our Atlantic Highlands headquarters anytime.
                </p>
              </article>

              <aside className="lh-card p-7 lg:col-span-5">
                <p className="lh-eyebrow">BY THE NUMBERS</p>
                <h3 className="mt-2 text-2xl font-extrabold text-[#071a2f]">
                  Verified Agency Benchmarks
                </h3>
                <dl className="mt-6 space-y-4">
                  {[
                    { label: 'Founded', val: 'July 18, 2009 (17+ Yrs)' },
                    { label: 'Collective Team Experience', val: '50+ Years' },
                    { label: 'Proven Organic Rank Increase', val: '+300% (AASTRO)' },
                    { label: 'Verified Paid CPA Reduction', val: '> $50 / Conversion' },
                    { label: 'Contract Lock-In Required', val: 'Zero (Month-to-Month)' },
                    { label: 'Client Asset Ownership', val: '100% Domain & Code' },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="flex items-center justify-between gap-4 border-b border-[#071a2f]/10 pb-3 last:border-0 last:pb-0"
                    >
                      <dt className="text-sm text-[#3f5368]">{stat.label}</dt>
                      <dd className="text-sm font-bold text-[#0504aa]">{stat.val}</dd>
                    </div>
                  ))}
                </dl>
              </aside>
            </div>

            {/* Regional Offices */}
            <div className="mt-16 grid gap-6 md:grid-cols-3">
              {[
                {
                  badge: 'NEW JERSEY HQ',
                  city: 'Atlantic Highlands, NJ',
                  addr: '66 West Washington Ave, Atlantic Highlands, NJ 07716',
                  desc: 'Flagship headquarters serving our 20-mile Monmouth County, Bayshore, Two River, and Jersey Shore circumference.',
                },
                {
                  badge: 'SOUTH FLORIDA HUB',
                  city: 'Delray Beach, FL',
                  addr: '2235 Spring Harbor Drive, Delray Beach, FL 33445',
                  desc: 'Southern operations serving Palm Beach & Broward County contractors, medical clinics, hospitality, and B2B brands.',
                },
                {
                  badge: 'NORTH JERSEY METRO',
                  city: 'Newark, NJ',
                  addr: '86 Bloomfield Ave, Newark, NJ 07104',
                  desc: 'Metropolitan New York & Northern New Jersey enterprise consulting, Digital PR, and custom AI development.',
                },
              ].map((office) => (
                <div key={office.city} className="lh-card-tint p-6">
                  <span className="font-mono text-[0.68rem] font-bold uppercase tracking-wider text-[#8c742b]">
                    {office.badge}
                  </span>
                  <h3 className="mt-2 text-xl font-bold text-[#071a2f]">{office.city}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3f5368]">{office.desc}</p>
                  <p className="mt-4 border-t border-[#071a2f]/10 pt-3 text-xs font-semibold text-[#071a2f]">
                    {office.addr}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6-Step Process */}
        <section className="lh-section-tint">
          <div className="lh-wrap">
            <div className="max-w-2xl">
              <p className="lh-eyebrow">STRUCTURED EXECUTION</p>
              <h2 className="lh-h2">Our 6-Step Marketing &amp; AI Engineering Methodology</h2>
            </div>

            <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {steps.map((s) => (
                <li key={s.num} className="lh-card p-6">
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-[#071a2f] font-mono text-sm font-bold text-[#dd9933]">
                    {s.num}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#071a2f]">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3f5368]">{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="lh-section">
          <div className="lh-wrap-narrow">
            <p className="lh-eyebrow">AGENCY FAQ</p>
            <h2 className="lh-h2">Common Questions About Working With Lion Heart</h2>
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

        <InterlinkMesh
          eyebrow="EXPLORE FURTHER"
          heading="See Our Methodology in Action"
          links={[
            {
              href: '/showcase',
              tag: 'Verified Proof',
              title: 'Client Case Studies & Turnarounds',
              description: 'Inspect +300% organic rank increases and $50+ paid CPA drops across NJ & FL.',
            },
            {
              href: '/services',
              tag: '10 Services',
              title: 'Full AI & Digital Marketing Portfolio',
              description: 'Compare our $499/mo AI Voice plan, $995/mo Growth Engine, and custom services.',
            },
            {
              href: '/blog/human-voice-content-clusters-beating-generic-ai-slop',
              tag: 'Editorial Guide',
              title: 'Human-Voice Content vs. Generic AI Slop',
              description: 'Why authentic local clarity wins Google E-E-A-T and ChatGPT citations.',
            },
          ]}
        />
      </main>
      <SiteFooter />
    </>
  )
}
