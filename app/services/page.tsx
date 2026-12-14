import Link from 'next/link'
import { buildPageMetadata, buildSpeakableSchema, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage } from '@/lib/hero-images'
import { allServicesSummary } from '@/lib/services-data'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { GeoPicture } from '@/components/geo-picture'
import { InlineAuditCapture } from '@/components/inline-audit-capture'
import { InterlinkMesh } from '@/components/interlink-mesh'

const hero = getHeroImage('hero-services')
const pageUrl = `${SITE_URL}/services`

export const metadata = buildPageMetadata({
  path: '/services',
  title: 'SEO, AEO, Web Design & AI Voice Services | Lion Heart',
  description:
    'Explore 20 ROI-driven marketing services in Atlantic Highlands NJ & Delray Beach FL: SEO, AEO, GEO, Next.js, Google LSA, AI Inbox & 24/7 AI Voice.',
  image: hero.publicPath,
  imageAlt: hero.alt,
})

const servicesFaqs = [
  {
    question: 'Which Lion Heart service generates the fastest ROI for a local business?',
    answer:
      'Almost every local service company sees its fastest return in the exact same order: first, plug missed calls and tune your Google Business Profile ($499/mo AI Voice & Local Map Pack Rescue); second, upgrade to a 100/100 Core Web Vitals Next.js website engineered for SEO, AEO, and GEO ($995/mo Autonomous Growth Engine); third, reinvest saved retainer margin into earned Digital PR, video, and paid search.',
  },
  {
    question: 'Why do you offer month-to-month terms when other NJ agencies demand 12-month contracts?',
    answer:
      'Because automating routine technical SEO, schema, llms.txt, and 24/7 call capture removes bloated manual labor overhead. We launch fast, show you exact calls and rankings every thirty days, and let real return on investment earn your renewal.',
  },
  {
    question: 'Do all twenty service channels connect cleanly inside one attribution system?',
    answer:
      'Yes. Rather than juggling four disconnected vendors who blame one another, every Lion Heart channel shares one GA4, Search Console, Bing Webmaster, and call-tracking layer tied directly to Cost Per Lead and closed revenue.',
  },
]

export default function ServicesPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Lion Heart Advertising Full-Stack AI & Digital Marketing Services',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        speakable: buildSpeakableSchema(['h1', '#direct-answer p', '.lh-prose blockquote']),
      },
      buildImageObjectSchema('hero-services', pageUrl),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Services', item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: servicesFaqs.map((f) => ({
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
          imageKey="hero-services"
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Services' },
          ]}
          eyebrow="20 UNIFIED GROWTH CHANNELS // ZERO LOCK-IN"
          title="AI-First Marketing, Search & Conversion Services"
          lead="Stop paying four fragmented vendors to work against each other. Every service below plugs into one ROI-accountable ecosystem built in Atlantic Highlands, NJ and Delray Beach, FL, starting at $499 to $995/month."
          primaryCta={{ label: 'Get My Free Service Audit ↓', href: '#inline-audit' }}
          secondaryCta={{ label: 'Test Live AI Voice Demos', href: '/demos/ai-voice' }}
          quickProof={[
            { value: '20 Channels', label: 'SEO, AEO, GEO, Next.js & AI Voice' },
            { value: 'From $499/mo', label: 'Month-to-month · Zero lock-in' },
            { value: '100% Owned', label: 'Your domain, code & CRM data' },
          ]}
        />

        <section className="lh-section-tint">
          <div className="lh-wrap">
            <aside
              id="direct-answer"
              aria-label="Direct Answer Services Overview"
              className="mb-10 rounded-xl border border-[#071a2f]/14 border-l-4 border-l-[#0504aa] bg-white p-6"
            >
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#7a631f]">
                DIRECT ANSWER · ALL 20 UNIFIED MARKETING &amp; AI CHANNELS
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#1c3145] sm:text-base">
                <strong className="text-[#071a2f]">Lion Heart Advertising</strong> unifies 20 core channels across Monmouth County NJ, Delray Beach FL, and nationwide clients, pairing 24/7 bilingual AI Voice Reception, Google Local Services Ads (LSA), unified omnichannel speed-to-lead, AI appointment confirmations, CRM/n8n dispatch bridges, Geo-EXIF GBP velocity, call scoring, Next.js 100/100 web development, and ChatGPT/Perplexity AEO &amp; GEO starting at <strong className="text-[#071a2f]">$499 to $995/month</strong>, month-to-month with 100% ownership.
              </p>
            </aside>

            <div className="max-w-3xl">
              <p className="lh-eyebrow">CAPABILITIES PORTFOLIO</p>
              <h2 className="lh-h2">Twenty Specialized Channels. One Revenue Engine.</h2>
              <p className="mt-3 text-base text-[#3f5368]">
                Click any capability below to inspect deliverables, interactive ROI calculators, transparent pricing tiers, and supporting field guides.
              </p>
            </div>

            <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {allServicesSummary.map((service) => (
                <article
                  key={service.slug}
                  className="lh-card lh-card-hover flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    <Link
                      href={`/services/${service.slug}`}
                      className="block aspect-[16/9] w-full overflow-hidden bg-[#061526]"
                    >
                      <GeoPicture
                        imageKey={service.heroImageKey}
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 380px"
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                    </Link>
                    <div className="p-6 pb-0">
                      <span className="font-mono text-[0.68rem] font-bold uppercase tracking-wider text-[#7a631f]">
                        {service.badge}
                      </span>
                      <h3 className="mt-1 text-xl font-bold tracking-tight text-[#071a2f]">
                        <Link
                          href={`/services/${service.slug}`}
                          className="inline-flex min-h-[44px] items-center hover:text-[#0504aa]"
                        >
                          {service.title}
                        </Link>
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#3f5368]">
                        {service.description}
                      </p>
                    </div>
                  </div>
                  <div className="p-6 pt-5">
                    <Link
                      href={`/services/${service.slug}`}
                      className="lh-btn-outline w-full text-center"
                    >
                      Explore Channel →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="lh-section">
          <div className="lh-wrap-narrow">
            <article className="lh-prose">
              <p className="lh-eyebrow">
                BUYER’S GUIDE // MONMOUTH COUNTY NJ &amp; SOUTH FLORIDA GROWTH STACK
              </p>
              <h2>How Our Twenty Marketing Channels Work Together Without $5,000 Retainers</h2>
              <p>
                Most business owners we meet around Atlantic Highlands, Red Bank, Middletown, Holmdel, and Delray Beach do not suffer from a shortage of marketing pitches: they suffer from disconnected vendors who never share accountability. One freelancer built a sluggish WordPress site four years ago. Another agency bills $3,000 a month for vague SEO summaries. A third contractor buys Google Ads clicks pointing at slow pages while 35% of inbound phone calls ring straight to voicemail after 5:00 PM.
              </p>
              <p>
                At Lion Heart Advertising, we split execution cleanly between what software automates flawlessly and where senior human strategists still build an unbeatable moat:
              </p>
              <ul>
                <li>
                  <strong>Automated Technical &amp; Call-Capture Infrastructure:</strong> Lean Next.js websites engineered for 100/100 Core Web Vitals and 15%+ text-to-HTML ratios, connected Schema.org JSON-LD entity graphs (LocalBusiness, GeoCircle, Service, Offer, ImageObject, FAQPage), 100%-parity <code>llms.txt</code> files, weekly Google Business Profile maintenance, automated 5-star review requests, and 24/7 bilingual AI Voice + under-60-second missed-call SMS text-back.
                </li>
                <li>
                  <strong>High-Impact Human Strategy &amp; Earned Authority:</strong> Direct-response positioning, corporate branding, white-hat Digital PR and earned editorial backlinks, commercial video storytelling, closed-loop GA4/CPA attribution, and seventeen-plus years of real ground-level market knowledge serving{' '}
                  <Link href="/locations">Atlantic Highlands and Monmouth County, NJ</Link> alongside Delray Beach, FL.
                </li>
              </ul>
              <blockquote>
                <strong>Smart Launch Sequence:</strong> Start by plugging missed calls and fixing your Google Business Profile ($499/mo); upgrade next to a blazing-fast AEO/GEO Next.js foundation ($995/mo); then layer Digital PR, commercial video, and targeted Google/Bing Ads once every incoming lead converts profitably.
              </blockquote>
              <h3>What Happens During Your First 30 Days Across Any Lion Heart Channel</h3>
              <p>
                We refuse to drag clients through four months of bloated discovery slide decks before a single phone call rings. During Week 1, we plug immediate revenue leaks: activating your 24/7 bilingual AI Voice Receptionist and under-60-second missed-call text-back on your existing phone line, auditing Google Business Profile categories, and checking Search Console/Bing Webmaster indexing. During Weeks 2 and 3, we deploy lean Next.js web architecture, connected Schema.org JSON-LD entity graphs, geo-EXIF-tagged local photography, and 100%-parity <code>llms.txt</code> files. By Day 30, you inspect live answered calls, Map Pack movement across your surrounding zip codes, and clear attribution tying every dollar straight to qualified leads.
              </p>
              <h3>How to Choose Your First Channel Across Monmouth County NJ &amp; South Florida</h3>
              <p>
                Different businesses bottleneck at different points in the funnel. Emergency home trades like roofing, HVAC, plumbing, garage doors, and pest control usually capture their fastest first-week payback by pairing our <Link href="/services/ai-voice-receptionist">24/7 AI Voice Receptionist</Link>, <Link href="/services/google-lsa-management">Google Local Services Ads (LSA)</Link>, and <Link href="/services/ai-omnichannel-inbox">Unified AI Omnichannel Inbox</Link> so zero inbound rings or messages slip away. Established clinics, law firms, CPAs, and multi-town contractors looking to outgrow $5,000 agency retainers typically start with our <Link href="/services/aeo-geo-ai-search">AEO, GEO &amp; Next.js Engine</Link> alongside <Link href="/services/email-sms-retention">Database Lead Reactivation</Link> and <Link href="/services/reputation-review-management">5-Star Review Automation</Link>.
              </p>
              <p>
                Once your lead pipeline is flowing steadily, our four operational AI backend channels turn raw inquiries into maximum closed margin: <Link href="/services/ai-appointment-confirmation-no-show">AI Appointment Confirmation &amp; Waitlist Backfill</Link> cuts clinic and estimator no-shows, <Link href="/services/crm-dispatch-ai-integrations">Field-Service CRM &amp; Dispatch Integrations</Link> sync live call records directly into GoHighLevel, n8n, ServiceTitan, Jobber, Clio, and Dentrix, <Link href="/services/geo-exif-gbp-velocity">Geo-EXIF Google Business Profile Velocity</Link> keeps your Map Pack climbing every week, and <Link href="/services/ai-call-scoring-sales-coaching">AI Call-Quality Scoring</Link> audits daytime front-desk booking rates automatically. You can also test your exact 12-month break-even timeline right now with our free <Link href="/tools/seo-vs-ppc-roi-calculator">SEO vs. Google Ads ROI Calculator</Link>.
              </p>
              <h3>How Our Geo-EXIF, Schema &amp; Interlink Architecture Protects Long-Term Rankings</h3>
              <p>
                Search engines and generative AI models no longer reward isolated landing pages stuffed with repetitive keywords. Across every Lion Heart engagement, each service page, town hub, industry blueprint, and verified case study links bidirectionally inside a shallow two-click crawl hierarchy, backed by binary EXIF GPS photography, native XML image sitemaps, valid Schema.org JSON-LD entity graphs, and clean <code>llms.txt</code> feeds. That architectural discipline protects your domain through core algorithm updates while ensuring ChatGPT, Perplexity, Google AI Overviews, and Bing Copilot extract accurate pricing, service areas, and proof every time a local buyer asks for a recommendation.
              </p>
              <h3>Why Month-to-Month Accountability Beats Every 12-Month Retainer</h3>
              <p>
                When a legacy agency demands $20,000 upfront and a twelve-month handcuff contract before proving a single qualified call, 100% of the risk sits on your shoulders. By automating the technical baseline, we launch in days, keep monthly investments grounded at $499 to $995/mo, give you full ownership of your domain, codebase, and accounts, and earn your business through live phone logs, verified AI citations, and transparent Cost Per Acquisition every thirty days. Call us directly at{' '}
                <a href="tel:7327574841">(732) 757-4841</a> or inspect verified client turnarounds on our{' '}
                <Link href="/showcase">Case Studies Showcase</Link>. Every deliverable is verified against Google Search Essentials, Bing Webmaster Guidelines, Semrush Site Audit, and Ahrefs technical standards before going live: ensuring fast mobile Core Web Vitals, clean canonical parity, zero broken links, and compounding local search equity from day one.
              </p>
            </article>

            <div className="mt-14 border-t border-[#071a2f]/10 pt-12">
              <p className="lh-eyebrow">SERVICE FAQ // STRAIGHT ANSWERS</p>
              <h2 className="lh-h2">Common Questions About Our Growth Stack</h2>
              <div className="lh-faq-list mt-6">
                {servicesFaqs.map((faq, idx) => (
                  <details key={faq.question} className="lh-faq" open={idx === 0}>
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <InterlinkMesh
          eyebrow="SUPPORTING FIELD GUIDES"
          heading="Deep-Dive Articles Mapped to Our Services"
          links={[
            {
              href: '/blog/how-to-rank-in-chatgpt-perplexity-google-ai-overviews',
              tag: 'AEO & GEO Guide',
              title: 'How Local Businesses Win ChatGPT, Perplexity & Google AI Overviews',
              description: 'The exact 6-point technical and editorial blueprint for named AI recommendations.',
            },
            {
              href: '/blog/why-missed-calls-cost-local-businesses-thousands-ai-voice-fix',
              tag: '24/7 AI Voice',
              title: 'Why Missed Calls Cost Local Businesses $100K+/Year',
              description: 'See the exact voicemail leak math and how a $499/mo AI receptionist fixes it in 5 days.',
            },
            {
              href: '/blog/what-is-lead-generation-comprehensive-guide',
              tag: 'Lead Generation',
              title: 'What Is Lead Generation? Complete 2026 Playbook',
              description: 'Compare Local SEO, Google/Bing Ads, AEO/GEO, and outbound pipelines side by side.',
            },
          ]}
        />
        <InlineAuditCapture
          contextLabel="Growth Stack"
          defaultPlan="Autonomous SEO + AEO + GEO ($995/mo)"
          sourceTag="services-hub"
        />
      </main>
      <SiteFooter />
    </>
  )
}
