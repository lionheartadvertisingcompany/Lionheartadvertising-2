import type { Metadata } from 'next'
import Link from 'next/link'
import { buildPageMetadata, buildSpeakableSchema, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage } from '@/lib/hero-images'
import { allIndustries } from '@/lib/industries-data'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { GeoPicture } from '@/components/geo-picture'
import { InlineAuditCapture } from '@/components/inline-audit-capture'
import { InterlinkMesh } from '@/components/interlink-mesh'

const hero = getHeroImage('hero-industries')
const pageUrl = `${SITE_URL}/industries`

export const metadata: Metadata = buildPageMetadata({
  path: '/industries',
  title: 'AI-Driven Marketing & Automation for 23 Service Industries',
  description:
    'Autonomous SEO, AEO, GEO, Next.js web builds & 24/7 bilingual AI Voice built for 23 high-LTV service niches across NJ, South FL & nationwide.',
  image: hero.publicPath,
  imageAlt: hero.alt,
})

const industryHubFaqs = [
  {
    question: 'Why are service-based companies the best fit for an AI-driven backend?',
    answer:
      'Local service businesses win or lose on two operational levers: showing up first across Google Maps and AI search when a high-intent customer needs help, and answering the phone live before the caller dials a competitor. Automating technical SEO/AEO/GEO, 24/7 bilingual AI Voice answering, under-60-second missed-call SMS rescue, CRM quote reactivation, and 5-star review velocity lets one lean service team out-execute competitors twice their size.',
  },
  {
    question: 'Which specific service industries see the fastest ROI from Lion Heart Advertising?',
    answer:
      'Emergency and high-ticket home trades (roofing, HVAC, plumbing, electrical/generators/solar, water/fire/mold restoration, remodeling/impact windows/pools), appointment-driven healthcare practices (dental/implants, med-spas, chiropractic, PT, medical, veterinary), legal & professional firms, marine/yacht/auto shops, commercial B2B trades, and coastal hospitality see immediate payback: often from a single recovered call.',
  },
  {
    question: 'Does AI replace our team or handle the repetitive backend marketing and call work?',
    answer:
      'AI handles the repetitive backend heavy lifting 24/7: technical SEO/AEO/GEO hygiene, Schema/llms.txt parity, answering overflow and after-hours calls in English and Spanish, texting back missed calls in under 60 seconds, reactivating stale quotes, and gathering Google reviews: so your human crew focuses strictly on closing estimates and delivering great service.',
  },
  {
    question: 'Do niche AI campaigns cover both Monmouth County, NJ and Delray Beach / South Florida?',
    answer:
      'Yes. Every niche system pairs cleanly with our dual 20-mile geo-circumferences anchored at 66 West Washington Ave, Atlantic Highlands, NJ 07716 and 2235 Spring Harbor Drive, Delray Beach, FL 33445, as well as multi-location regional and national service territories.',
  },
]

export default function IndustriesPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'AI-Driven SEO, AEO, GEO & 24/7 Voice Automation for Service Industries',
        description:
          'Autonomous AI backend marketing, 25-mile Local SEO, ChatGPT GEO citations, and 24/7 bilingual AI Voice reception for 23 high-LTV service industries.',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        speakable: buildSpeakableSchema(['h1', '.lh-prose p:first-of-type']),
      },
      buildImageObjectSchema('hero-industries', pageUrl),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Service Industries', item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: industryHubFaqs.map((f) => ({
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
          imageKey="hero-industries"
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Service Industries' },
          ]}
          eyebrow="AI-DRIVEN SERVICE NICHES // BACKEND AUTOMATION + GEO DOMINANCE"
          title="AI-Driven Growth Systems Built for Service Companies"
          lead="When AI runs your entire backend: autonomous SEO, AEO, GEO, 100/100 Next.js web speed, 24/7 bilingual AI Voice answering, 60-second SMS rescue, CRM quote follow-up, and 5-star review velocity: high-value service businesses scale without adding agency retainers or office payroll."
          primaryCta={{ label: 'Run Free Niche AI & AEO Scan ↗', href: '/#ai-audit' }}
          secondaryCta={{ label: 'Call (732) 757-4841', href: 'tel:7327574841', isTel: true }}
        />

        {/* 23 Priority Service Niches Grid */}
        <section className="lh-section-tint">
          <div className="lh-wrap">
            <div className="max-w-3xl">
              <p className="lh-eyebrow">23 HIGH-ROI SERVICE VERTICALS // PLAYBOOKS &amp; AI BACKEND WORKFLOWS</p>
              <h2 className="lh-h2">Select Your Service Industry Blueprint</h2>
              <p className="mt-3 text-base text-[#3f5368]">
                Every vertical below pairs custom 24/7 AI backend automation with hyper-local Map Pack and ChatGPT authority across our{' '}
                <Link href="/locations" className="font-semibold text-[#0504aa] hover:underline">
                  Atlantic Highlands, NJ &amp; Delray Beach, FL 25-mile circumferences
                </Link>
                , starting at $499/mo month-to-month.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {allIndustries.map((ind) => (
                <article
                  key={ind.slug}
                  className="lh-card lh-card-hover flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    <Link
                      href={`/industries/${ind.slug}`}
                      className="block aspect-[16/9] w-full overflow-hidden bg-[#061526]"
                    >
                      <GeoPicture
                        imageKey={ind.heroImageKey}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                    </Link>
                    <div className="p-6 pb-0">
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[0.66rem] font-bold">
                        <span className="uppercase text-[#7a631f]">{ind.badge}</span>
                      </div>
                      <h3 className="mt-2.5 text-xl font-bold leading-snug text-[#071a2f]">
                        <Link href={`/industries/${ind.slug}`} className="hover:text-[#0504aa]">
                          {ind.name}
                        </Link>
                      </h3>
                      <p className="mt-1.5 font-mono text-[0.72rem] font-semibold text-[#0504aa]">
                        {`Avg Value: ${ind.avgTicketRange}`}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#3f5368]">
                        {ind.heroLead}
                      </p>
                    </div>
                  </div>
                  <div className="p-6 pt-5">
                    <Link
                      href={`/industries/${ind.slug}`}
                      className="text-sm font-bold text-[#0504aa] hover:text-[#c24e10]"
                    >
                      {`Explore ${ind.shortName} AI Playbook\u00A0↗`}
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Long-Form Human-Written AI Backend Playbook */}
        <section className="lh-section">
          <div className="lh-wrap-narrow">
            <article className="lh-prose">
              <p className="lh-eyebrow">WHY AI-DRIVEN SERVICE COMPANIES WIN // BACKEND ARCHITECTURE</p>
              <h2>How Putting AI on the Backend Turns Local Service Companies Into Compounding Machines</h2>
              <p>
                Most local service companies hit an invisible growth ceiling around one to five million dollars in revenue: not because they lack skill in the field, clinic, or courtroom, but because manual front-office and marketing bottlenecks break down under volume. Phones ring while crews are on jobs or front desks are checking in patients. Unclosed quotes sit forgotten in spreadsheets for ninety days. Websites bloat on old WordPress plugins while Google AI Overviews, ChatGPT, and Perplexity quietly steer high-intent local buyers to newer, machine-readable competitors.
              </p>
              <p>
                Lion Heart Advertising was rebuilt from the ground up to flip that operating model for service-based businesses. Instead of billing $5,000 to $15,000 monthly retainers for junior agency account managers to manually tweak meta tags, we deploy an integrated, autonomous AI backend that executes six revenue-critical workflows around the clock:
              </p>
              <ol>
                <li>
                  <strong>Autonomous Technical SEO, AEO, GEO &amp; AIO:</strong> Sub-second Next.js web architecture scoring near 100/100 on mobile Core Web Vitals, high text-to-HTML ratios, EXIF/XMP geo-tagged WebP photography, connected Schema.org JSON-LD graphs, and 100%-parity <code>llms.txt</code> indexing so Google, Bing, ChatGPT, Perplexity, and Gemini verify and recommend your brand by name.
                </li>
                <li>
                  <strong>24/7 Bilingual AI Voice Reception &amp; Triage:</strong> Natural English and Spanish AI voice reception answering unlimited simultaneous calls in under two rings: eliminating hold music, lunch-hour drop-offs, storm-season chaos, and after-hours voicemail leaks completely.
                </li>
                <li>
                  <strong>Under-60-Second Missed-Call SMS Rescue:</strong> Instant automated two-way texting whenever a caller hangs up or prefers messaging: capturing street addresses, service photos, insurance info, or appointment preferences before they dial competitor #2 on Google Maps.
                </li>
                <li>
                  <strong>Direct Live Calendar &amp; Dispatch Booking:</strong> Pre-qualified estimates, patient visits, legal consultations, and emergency dispatches land straight onto your team’s schedule with zero manual phone tag.
                </li>
                <li>
                  <strong>Automated CRM Quote &amp; Database Reactivation:</strong> Polite, intelligent SMS and email follow-up revives unclosed 30-to-90-day estimates, seasonal tune-ups, dental recalls, and injectable touch-ups automatically from leads you already paid to earn.
                </li>
                <li>
                  <strong>Automated 5-Star Google Review Velocity:</strong> Every completed job or happy visit triggers a frictionless Google review sequence: permanently widening your Map Pack lead across a 20-mile radius around Atlantic Highlands, NJ, Delray Beach, FL, or any target territory.
                </li>
              </ol>

              <blockquote>
                <strong>The Service-Company ROI Math:</strong> In call-driven service niches, roofing, HVAC, plumbing, restoration, impact glass, dental implants, med-spas, law, marine, and commercial B2B, recovering just <strong>one single job or client per month</strong> that would have bounced off voicemail pays for 3x to 25x the entire $499–$995/mo month-to-month investment.
              </blockquote>

              <h3>Complete Spectrum of Service Businesses Scaled by Our AI Backend</h3>
              <ul>
                <li>
                  <strong>Emergency &amp; High-Ticket Home Trades:</strong> Roofing, storm restoration, HVAC, plumbing, drain/septic, electrical, standby generators, solar/battery, water/fire/mold mitigation, impact windows, kitchen/bath remodeling, custom pools, tree care, garage doors, pest control, fencing, junk removal, and moving companies.
                </li>
                <li>
                  <strong>Healthcare, Dental &amp; Wellness Practices:</strong> General/cosmetic/implant dentists, orthodontists, med-spas, dermatologists, plastic surgeons, chiropractors, physical therapists, orthopedics, optometry/audiology, urgent care, concierge physicians, behavioral health, senior care, and veterinary clinics.
                </li>
                <li>
                  <strong>Legal, Financial &amp; Professional Services:</strong> Personal injury, family law, criminal defense, estate planning, real estate/maritime attorneys, CPA firms, tax resolution, independent insurance agencies, mortgage brokers, and wealth advisors.
                </li>
                <li>
                  <strong>Coastal Marine, Automotive &amp; Commercial B2B:</strong> Marine mechanics, seawall/dock contractors, yacht management, marinas, European/independent auto repair, collision/ceramic coating, commercial janitorial, commercial HVAC/roofing, paving, security cabling, Managed IT (MSPs), real estate brokerages, equestrian estates, and waterfront hospitality venues.
                </li>
              </ul>
            </article>

            <div className="mt-14 border-t border-[#071a2f]/10 pt-12">
              <p className="lh-eyebrow">NICHE AUTOMATION FAQ // AEO</p>
              <h2 className="lh-h2">Common Questions From Service Business Owners</h2>
              <div className="lh-faq-list mt-6">
                {industryHubFaqs.map((faq, idx) => (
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
          eyebrow="CORE AI ENGINES & GEO COVERAGE"
          heading="Connect Your Niche Playbook to Our Dual-Coast Geo Hubs"
          links={[
            {
              href: '/services/ai-voice-receptionist',
              tag: 'From $499/mo',
              title: '24/7 Bilingual AI Voice Receptionist & Missed-Call Calculator',
              description: 'Calculate your exact monthly voicemail leak and activate ring-two AI call capture in 5 days.',
            },
            {
              href: '/services/aeo-geo-ai-search',
              tag: 'From $995/mo',
              title: 'Autonomous SEO, AEO, GEO & ChatGPT Citation Engine',
              description: 'Become the #1 named recommendation in ChatGPT, Perplexity, Gemini, and Google AI Overviews.',
            },
            {
              href: '/locations',
              tag: '32 Town Hubs',
              title: 'Atlantic Highlands, NJ (25-Mi) & Delray Beach, FL (20-Mi) Circumferences',
              description: 'Pair niche AI backend automation with hyper-local Map Pack dominance across NJ and South FL.',
            },
          ]}
        />

        <InlineAuditCapture
          contextLabel="Service Industry"
          defaultPlan="AI Voice & Map Pack Rescue ($499/mo)"
          sourceTag="industries-hub"
        />
      </main>
      <SiteFooter />
    </>
  )
}
