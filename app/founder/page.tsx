import Link from 'next/link'
import { buildPageMetadata, buildSpeakableSchema, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage } from '@/lib/hero-images'
import { buildFounderPersonSchema, FOUNDER_ENTITY_ID, FOUNDER_PROFILE_CONFIG } from '@/lib/authors'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { InlineAuditCapture } from '@/components/inline-audit-capture'
import { InterlinkMesh } from '@/components/interlink-mesh'
import { VerifiedCredentialsGrid } from '@/components/verified-credentials-grid'

const hero = getHeroImage('loc-west-palm-beach-palm-beach-fl')
const pageUrl = `${SITE_URL}/founder`

const careerMilestones = [
  {
    period: '2023 to Present',
    role: 'Lead Systems & Automation Architect',
    organization: 'Summit Media',
    impact: 'Custom AI Workflows, n8n & GoHighLevel API Architecture',
    summary:
      'Partnered with high-growth client portfolios (including Antigravity and Codex) to design and deploy integrated business systems, custom software, n8n AI workflows, and GoHighLevel sales funnels connected via external APIs.',
  },
  {
    period: '2019 to 2023',
    role: 'Co-Founder & Managing Partner of Marketing',
    organization: 'Simply The Best Digital · Boca Raton, FL',
    impact: 'Scaled Agency From $0 to $1.8M Annual Revenue in 18 Months',
    summary:
      'Co-founded and scaled the Boca Raton agency from $0 to $1.8M in annual revenue within 18 months, building repeatable SOPs across web development, on-page SEO, Google Business Profile optimization, and white-hat link building for hundreds of client accounts.',
  },
  {
    period: '2016 to 2019',
    role: 'Head of Marketing',
    organization: 'The Pugliese Company',
    impact: '1.9M+ Sq. Ft. Commercial Property Leased + Custom App Build',
    summary:
      'Directed commercial lead generation that leased over 1.9 million square feet of commercial property, built the digital acquisition pipeline for Safe and Secure Self Storage, and engineered "Real Find," a custom property localization app in Flutter and Node.js.',
  },
  {
    period: '2016',
    role: 'Online Marketing Director',
    organization: 'Bright Futures Treatment Center',
    impact: '100% Facility Capacity (30 Beds Filled) in 6 to 12 Months',
    summary:
      'Reached 100% facility capacity (30 beds filled) within 6 to 12 months in one of the highest-CAC markets in digital advertising through focused SEO, authoritative content, PR outreach, and conversion-focused web execution.',
  },
  {
    period: '2011 to 2016',
    role: 'Associate / Executive Producer',
    organization: 'How2Media',
    impact: 'National Television Digital Presence & Reputation',
    summary:
      'Managed SEO, local citations, WordPress development, and online reputation management for the national television program World’s Greatest.',
  },
]

const technicalStack = [
  {
    pillar: 'Search & Acquisition',
    items: [
      'Technical SEO & Site Architecture',
      'Answer Engine Optimization (AEO) & GEO',
      'White-Hat Link Building & Digital PR',
      'Google Business Profile (GBP) Optimization',
      'Google Ads, Local Services Ads & Paid Search',
      'Conversion Rate Optimization (CRO)',
    ],
  },
  {
    pillar: 'AI & Automation Architecture',
    items: [
      'n8n Multi-Step AI Workflow Automation',
      'GoHighLevel (GHL) CRM & Funnel Engineering',
      'Custom 24/7 AI Voice & Chat Bot Deployment',
      'External Webhook & REST API Integrations',
      'Automated Speed-to-Lead & Database Reactivation',
      'Closed-Loop Call & Pipeline Attribution',
    ],
  },
  {
    pillar: 'Full-Stack Engineering',
    items: [
      'Node.js Backend Services & API Design',
      'Next.js High-Speed Semantic Web Architecture',
      'Flutter Cross-Platform Application Development',
      'Custom Business Portals & Internal Tools',
      'Core Web Vitals & Schema.org Entity Graphs',
      'Clean Modular Code With 100% Client Ownership',
    ],
  },
]

const educationCredentials = [
  {
    degree: 'B.A. in Digital Media Arts',
    institution: 'Digital Media Arts College',
    location: 'Boca Raton, FL',
  },
  {
    degree: 'A.S. in Computer Science',
    institution: 'Brookdale Community College',
    location: 'Holmdel, NJ',
  },
  {
    degree: 'A.A. in Communications',
    institution: 'Brookdale Community College',
    location: 'Holmdel, NJ',
  },
  {
    degree: 'Certification in Audio Engineering & Music Promotion',
    institution: 'Institute of Audio Research',
    location: 'New York, NY',
  },
]

const founderFaqs = [
  {
    question: 'Who is Peter DiMaira?',
    answer:
      'Peter DiMaira is the Founder and Chief Growth Architect of Lion Heart Advertising. Based in Palm Beach County (West Palm Beach and Delray Beach, FL) with roots in Monmouth County, NJ, he brings over 20,000 hands-on hours across technical SEO, Answer Engine Optimization (AEO), full-stack software engineering, and AI/CRM workflow automation.',
  },
  {
    question: 'What measurable business growth has Peter DiMaira led?',
    answer:
      'Peter co-founded and scaled Simply The Best Digital in Boca Raton from $0 to $1.8M in annual revenue in 18 months, directed commercial marketing at The Pugliese Company that leased over 1.9 million square feet of commercial space, reached 100% capacity (30 beds filled) at Bright Futures Treatment Center within 6 to 12 months, and engineered custom n8n, GoHighLevel, Node.js, and Flutter systems across high-growth client portfolios.',
  },
  {
    question: 'What technical stack does Peter deploy for Lion Heart Advertising clients?',
    answer:
      'Peter builds integrated acquisition engines combining technical SEO, AEO/GEO entity schema, Google Business Profile optimization, paid search, custom Next.js and Node.js web engineering, GoHighLevel CRM pipelines, n8n AI workflows, and 24/7 bilingual AI Voice agents.',
  },
  {
    question: 'Can business owners work directly with Peter on their growth roadmap?',
    answer:
      'Yes. You can request a free 15-minute Growth & Systems Strategy Call on this page or call (732) 757-4841 to review your current search visibility, conversion leaks, and CRM automation bottlenecks directly with our team.',
  },
]

export const metadata = buildPageMetadata({
  path: '/founder',
  title: 'Peter DiMaira | Founder of Lion Heart | SEO & AI Architect',
  description:
    'Meet Peter DiMaira, Founder of Lion Heart Advertising—growth executive, SEO specialist & AI architect with 20,000+ hours scaling revenue.',
  image: hero.publicPath,
  imageAlt: FOUNDER_PROFILE_CONFIG.headshotAlt,
})

export default function FounderPage() {
  const founderSchema = buildFounderPersonSchema({ includeCredentials: true })
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Peter DiMaira | Founder of Lion Heart Advertising',
        description:
          'Official founder profile for Peter DiMaira, growth marketing executive, technical SEO specialist, and AI systems automation architect.',
        dateModified: '2026-12-21',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': FOUNDER_ENTITY_ID },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        speakable: buildSpeakableSchema(['h1', '#direct-answer p', '.lh-prose p:first-of-type']),
      },
      ...(founderSchema ? [founderSchema] : []),
      buildImageObjectSchema('loc-west-palm-beach-palm-beach-fl', pageUrl),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'About Us', item: `${SITE_URL}/about` },
          { '@type': 'ListItem', position: 3, name: 'Peter DiMaira', item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: founderFaqs.map((f) => ({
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
          imageKey="loc-west-palm-beach-palm-beach-fl"
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'About Us', href: '/about' },
            { label: 'Peter DiMaira' },
          ]}
          eyebrow="FOUNDER & CHIEF GROWTH ARCHITECT"
          title="Peter DiMaira"
          lead="Growth Marketing Executive · Technical SEO Specialist · Systems & AI Automation Architect"
          primaryCta={{ label: 'Book a Strategy Call With Peter →', href: '/contact?plan=free-audit' }}
          secondaryCta={{
            label: 'Connect with Peter DiMaira on LinkedIn ↗',
            href: FOUNDER_PROFILE_CONFIG.linkedinUrl,
            external: true,
          }}
          riskReversal="20,000+ hours in growth marketing, SEO & AI systems · West Palm Beach, FL & Atlantic Highlands, NJ"
        />

        {/* Top-30% Answer-First Bio + Executive Portrait / Identity Anchor */}
        <section id="direct-answer" className="border-b border-[#071a2f]/12 bg-[#faf8f4] py-10 sm:py-12">
          <div className="lh-wrap">
            <div className="grid items-start gap-8 lg:grid-cols-12">
              {/* Executive Portrait Slot (Renders Real Photo Once Uploaded, Clean Architectural Card Until Then) */}
              <div className="lg:col-span-4">
                <div className="overflow-hidden rounded-xl border border-[#071a2f]/15 bg-[#071a2f] text-white shadow-sm">
                  {FOUNDER_PROFILE_CONFIG.headshotPath ? (
                    <figure>
                      <picture>
                        <source srcSet={FOUNDER_PROFILE_CONFIG.headshotPath} type="image/webp" />
                        <img
                          src={FOUNDER_PROFILE_CONFIG.headshotJpgPath}
                          alt={FOUNDER_PROFILE_CONFIG.headshotAlt}
                          width={FOUNDER_PROFILE_CONFIG.headshotWidth}
                          height={FOUNDER_PROFILE_CONFIG.headshotHeight}
                          decoding="async"
                          className="aspect-square w-full object-cover object-top"
                        />
                      </picture>
                      <figcaption className="border-t border-white/10 bg-[#071a2f] px-5 py-2.5 text-center font-mono text-xs font-bold uppercase tracking-wider text-[#e8b84b]">
                        Peter DiMaira · Digital Marketing Specialist
                      </figcaption>
                    </figure>
                  ) : (
                    <div
                      role="img"
                      aria-label={FOUNDER_PROFILE_CONFIG.headshotAlt}
                      className="flex aspect-[4/3.6] flex-col items-center justify-center bg-[radial-gradient(circle_at_top,#12355b_0%,#071a2f_72%)] px-6 text-center"
                    >
                      <div className="flex size-24 items-center justify-center rounded-full border-2 border-[#e8b84b]/70 bg-[#071a2f] font-serif text-4xl font-normal tracking-wide text-[#e8b84b] shadow-inner">
                        PD
                      </div>
                      <p className="mt-4 font-mono text-xs font-bold uppercase tracking-widest text-[#e8b84b]">
                        VERIFIED FOUNDER PROFILE
                      </p>
                      <p className="mt-1 text-lg font-extrabold text-white">
                        {FOUNDER_PROFILE_CONFIG.name}
                      </p>
                      <p className="mt-0.5 text-xs text-white/80">
                        West Palm Beach, FL · Monmouth County, NJ
                      </p>
                    </div>
                  )}
                  <div className="space-y-3 border-t border-white/12 p-5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono uppercase tracking-wider text-white/75">Role</span>
                      <span className="font-bold text-white">Founder &amp; Architect</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono uppercase tracking-wider text-white/75">Experience</span>
                      <span className="font-bold text-[#e8b84b]">20,000+ Hours</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono uppercase tracking-wider text-white/75">Agency</span>
                      <Link
                        href="/about"
                        className="inline-flex min-h-11 items-center font-bold text-white underline underline-offset-4 hover:text-[#e8b84b]"
                      >
                        Lion Heart Advertising
                      </Link>
                    </div>
                    <div className="space-y-2.5 pt-2">
                      <a
                        href={FOUNDER_PROFILE_CONFIG.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer me"
                        className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-[#e8b84b]/60 bg-white/[0.06] px-4 py-2.5 text-sm font-bold text-[#e8b84b] transition-colors hover:bg-[#e8b84b] hover:text-[#071a2f]"
                      >
                        Verify on LinkedIn ↗
                      </a>
                      <a
                        href={FOUNDER_PROFILE_CONFIG.xUrl}
                        target="_blank"
                        rel="noopener noreferrer me"
                        className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-white/25 bg-white/[0.04] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:border-[#e8b84b] hover:text-[#e8b84b]"
                      >
                        Follow on X (@peterdimaira) ↗
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Answer-First Entity Definition & Story */}
              <div className="space-y-6 lg:col-span-8">
                <div className="rounded-xl border-l-4 border-[#0504aa] bg-white p-6 shadow-sm sm:p-7">
                  <p className="lh-eyebrow">ENTITY DEFINITION · ANSWER-FIRST BIO</p>
                  <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#071a2f]">
                    Who Is Peter DiMaira?
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#1c3145]">
                    Peter DiMaira is the Founder of{' '}
                    <Link
                      href="/about"
                      className="font-bold text-[#0504aa] underline decoration-[#0504aa]/40 underline-offset-4 hover:text-[#071a2f]"
                    >
                      Lion Heart Advertising
                    </Link>
                    , a West Palm Beach-based growth marketing executive, technical SEO specialist, and systems automation architect with over 20,000 hours of hands-on experience. He is known for bridging advanced search engine optimization, full-stack software development, and AI workflow automation, including co-founding and scaling a digital marketing agency from $0 to $1.8M in annual revenue in 18 months.
                  </p>
                </div>

                <article className="lh-prose rounded-xl border border-[#071a2f]/12 bg-white p-6 sm:p-7">
                  <p className="lh-eyebrow">WHY LION HEART EXISTS</p>
                  <h2>The Story Behind Lion Heart Advertising</h2>
                  <p>
                    After more than a decade leading marketing departments, scaling a seven-figure agency, and building custom software from scratch, Peter saw the same bottleneck repeat across hundreds of businesses: companies were paying for traffic, but their websites were not engineered to convert and their internal systems could not scale the follow-up.
                  </p>
                  <p>
                    Lion Heart Advertising was built to eliminate that gap. Instead of separating marketing strategy from technical execution, Peter combines white-hat search visibility, direct-response conversion architecture, and custom AI and CRM automation under one roof, giving business owners across Palm Beach County, Monmouth County, and nationwide the exact operational playbook that drives lean, compounding profit.
                  </p>
                  <h3>How Peter Connects Search Authority, Conversion Speed, and AI Automation</h3>
                  <p>
                    Most local service businesses and B2B teams lose half of their paid and organic demand between two disconnected silos. Their web vendor publishes slow templates with broken heading structure and weak entity data, while their office staff misses inbound phone calls during peak service windows and leaves web forms sitting cold for hours. Peter engineers both halves as one closed loop.
                  </p>
                  <p>
                    On the acquisition front, every site ships on fast Next.js code with clean semantic HTML5, Answer Engine Optimization (AEO) summary blocks, connected Schema.org JSON-LD graphs, verified Google Business Profile alignment, and white-hat authority content written for real human buyers. On the conversion and fulfillment front, custom GoHighLevel pipelines, n8n workflow automations, REST API integrations, and 24/7 bilingual AI Voice receptionists answer calls in under two rings, qualify prospects, book calendar appointments, and log every lead directly inside the client CRM.
                  </p>
                  <p>
                    Having worked from both coasts of his career in New Jersey (including Brookdale Community College in Holmdel and Monmouth County local business corridors) and South Florida (Boca Raton, Delray Beach, and West Palm Beach across Palm Beach County), Peter builds systems that business owners actually own. Clients keep 100% control of their domains, custom codebases, ad accounts, analytics properties, and customer databases with zero long-term lock-in contracts and transparent month-to-month accountability.
                  </p>
                  <h3>Empirical Verification, Live Webmaster Telemetry, and Direct Accountability</h3>
                  <p>
                    Rather than relying on recycled agency slide decks or vanity traffic graphs, Peter runs Lion Heart Advertising on direct technical verification. Every client build and internal publication is audited against live Google Search Console coverage, Bing Webmaster Tools crawl diagnostics, IndexNow push verification, Core Web Vitals thresholds, and real inbound call recordings before a campaign is considered complete.
                  </p>
                  <p>
                    That same research mindset drives our regional benchmark audits across Monmouth County, NJ and Palm Beach County, FL. By measuring real local competitor sites on mobile speed, structured entity data, answer-engine readiness, and live phone response times, Peter shows business owners exactly where revenue leaks occur and the exact technical sequence required to capture booked jobs without bloated monthly retainers.
                  </p>
                  <p>
                    To back practical field work with independently audited platform credentials, Peter maintains fourteen active third-party certifications: four Microsoft Advertising Credly-verified badges (Microsoft Advertising Certified Expert plus Search, Display and Video, and Retail) and ten Semrush Academy certifications spanning AI Search OS, AI Visibility Essentials, AI Visibility Toolkit Crash Course, Technical SEO and AI Search Essentials, On-Page SEO and AI Search Essentials, Local SEO Essentials, Off-Page SEO and AI Search Essentials, Content Marketing Essentials for SEO and AI Search, Keyword Research Essentials, and SEO Essentials with Semrush. Every credential links directly to its public Credly or Skilljar verification page below so prospective clients, journalists, and search quality raters can confirm active standing in one click.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* Verified Career Milestones & Impact */}
        <section className="lh-section">
          <div className="lh-wrap">
            <div className="max-w-3xl">
              <p className="lh-eyebrow">DOCUMENTED OPERATING HISTORY</p>
              <h2 className="lh-h2">
                What Verified Career Milestones and Revenue Results Has Peter Delivered?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#33485c]">
                Every system we deploy at Lion Heart Advertising comes from real commercial, agency, and production software accountability.
              </p>
            </div>

            <ol className="mt-9 space-y-5">
              {careerMilestones.map((item, idx) => (
                <li
                  key={item.organization}
                  className="lh-card grid gap-4 p-6 sm:p-7 lg:grid-cols-12 lg:items-start"
                >
                  <div className="lg:col-span-4">
                    <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a631f]">
                      {String(idx + 1).padStart(2, '0')} · {item.period}
                    </p>
                    <h3 className="mt-1.5 text-lg font-extrabold text-[#071a2f]">{item.role}</h3>
                    <p className="mt-1 text-sm font-semibold text-[#0504aa]">{item.organization}</p>
                  </div>
                  <div className="lg:col-span-8">
                    <p className="inline-block rounded-md border border-[#071a2f]/12 bg-[#faf8f4] px-3 py-1 font-mono text-xs font-bold text-[#071a2f]">
                      {item.impact}
                    </p>
                    <p className="mt-3 text-base leading-relaxed text-[#1c3145]">
                      {item.summary}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Core Technical & Growth Stack + Education */}
        <section className="lh-section-tint">
          <div className="lh-wrap">
            <div className="max-w-2xl">
              <p className="lh-eyebrow">ENGINEERING &amp; GROWTH CAPABILITIES</p>
              <h2 className="lh-h2">Core Technical &amp; Growth Stack</h2>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {technicalStack.map((group) => (
                <div key={group.pillar} className="lh-card p-6">
                  <h3 className="text-lg font-extrabold text-[#071a2f]">{group.pillar}</h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#1c3145]">
                    {group.items.map((skill) => (
                      <li key={skill} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 size-2 shrink-0 rounded-full bg-[#c24e10]"
                        />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Verified Third-Party Certifications */}
            <VerifiedCredentialsGrid />

            {/* Education & Credentials */}
            <div className="mt-14">
              <p className="lh-eyebrow">ACADEMIC &amp; TECHNICAL FOUNDATION</p>
              <h2 className="lh-h2">Academic Education</h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {educationCredentials.map((cred) => (
                  <div key={cred.degree} className="lh-card p-5">
                    <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a631f]">
                      {cred.location}
                    </p>
                    <h3 className="mt-2 text-base font-extrabold text-[#071a2f]">
                      {cred.degree}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#33485c]">{cred.institution}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Visible Semantic FAQ Accordion */}
        <section className="lh-section">
          <div className="lh-wrap-narrow">
            <p className="lh-eyebrow">FOUNDER Q&amp;A</p>
            <h2 className="lh-h2">Common Questions About Peter DiMaira</h2>
            <div className="lh-faq-list mt-6">
              {founderFaqs.map((faq, idx) => (
                <details key={faq.question} className="lh-faq" open={idx === 0}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Founder Conversion CTA Band */}
        <InlineAuditCapture
          contextLabel="Founder Strategy"
          defaultTown="West Palm Beach, FL"
          defaultPlan="Strategy Call With Peter DiMaira"
          sourceTag="founder-page-bottom"
          heading="Work Directly With the Architect Behind the Strategy"
          subcopy="Whether you need to dominate local and national search, prepare your brand for AI answer engines, or automate your entire lead-to-close pipeline, let us map out your next stage of growth."
          ctaLabel="Book a Call With Peter →"
          riskReversal="15-minute actionable breakdown · Direct founder review · Zero long-term lock-in"
          secondaryLink={{
            label: 'Follow Peter DiMaira on LinkedIn ↗',
            href: FOUNDER_PROFILE_CONFIG.linkedinUrl,
            external: true,
          }}
        />

        <InterlinkMesh
          eyebrow="CONTINUE EXPLORING"
          heading="See the Systems Peter & Lion Heart Build"
          links={[
            {
              href: '/reports/2027-nj-fl-local-ai-seo-benchmark',
              tag: 'Primary Research',
              title: '2027 NJ & FL Local AI & SEO Benchmark',
              description: 'Original live crawl study led by Peter DiMaira auditing 63 active NJ and South FL local service websites.',
            },
            {
              href: '/editorial-standards',
              tag: 'Verification Policy',
              title: 'Editorial Standards & Live Proof Ledger',
              description: 'See our publishingPrinciples, Core Web Vitals proof, human-voice checks, and 24-hour corrections policy.',
            },
            {
              href: '/tools/llms-txt-schema-checker',
              tag: 'Free Public Tool',
              title: 'llms.txt & Schema Citation Readiness Checker',
              description: 'Inspect any domain for llms.txt, 7 AI bot rules, and connected JSON-LD E-E-A-T entities free.',
            },
          ]}
        />
      </main>
      <SiteFooter />
    </>
  )
}
