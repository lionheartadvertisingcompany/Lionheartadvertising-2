import { Suspense } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { buildPageMetadata, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage } from '@/lib/hero-images'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { ContactForm } from './contact-form'
import { SocialLinks } from '@/components/social-links'
import { GeoServiceMapEmbed } from '@/components/geo-service-map-embed'
import { FL_GEO_MAP, NJ_GEO_MAP } from '@/lib/geo-maps'
import { Phone, MapPin, Clock } from 'lucide-react'

const siteUrl = SITE_URL
const hero = getHeroImage('hero-contact')
const pageUrl = `${siteUrl}/contact`

export const metadata: Metadata = buildPageMetadata({
  path: '/contact',
  title: 'Contact Lion Heart Advertising | Atlantic Highlands NJ',
  description:
    'Call (732) 757-4841 or visit 66 West Washington Ave, Atlantic Highlands, NJ 07716. Request your free SEO, AEO, GEO & AI Voice audit today.',
  image: hero.publicPath,
  imageAlt: hero.alt,
})

const contactFaqs = [
  {
    question: 'What happens during the free 15-minute Lion Heart strategy audit?',
    answer:
      'We inspect your live Google Map Pack positions, ChatGPT/Perplexity citations, mobile Core Web Vitals, text-to-HTML ratio, and after-hours phone response before we ever get on the call: so you leave with a concrete, written ROI action plan and zero high-pressure sales pitch.',
  },
  {
    question: 'How fast do campaigns launch once we decide to move forward?',
    answer:
      'Our $499/mo AI Voice & Local Map Pack Rescue plan goes live in 5 business days on your existing phone number with zero downtime. Full $995/mo Autonomous SEO + AEO + GEO Next.js builds launch in 1 to 2 weeks.',
  },
  {
    question: 'Do we keep ownership of our website, domain, phone number, and Google Business Profile?',
    answer:
      'Yes, 100% from day one. Every engagement is strictly month-to-month with zero annual lock-in contracts and zero proprietary platform hostage fees. Your domain registrar, Next.js codebase repository, Google Business Profile, Google Search Console, Bing Webmaster Tools, and call logs remain directly under your business accounts.',
  },
]

export default function ContactPage() {
  const contactSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ContactPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Contact Lion Heart Advertising',
        isPartOf: { '@id': `${siteUrl}/#website` },
        mainEntity: { '@id': `${siteUrl}/#agency` },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
      },
      buildImageObjectSchema('hero-contact', pageUrl),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Contact Us', item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: contactFaqs.map((f) => ({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <SiteHeader />
      <main id="main-content">
        <PageHero
          imageKey="hero-contact"
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Contact' },
          ]}
          eyebrow="MONTH-TO-MONTH · LIVE IN 5 DAYS · 100% ASSET OWNERSHIP"
          title="Book Your Straight-Talking 15-Minute Strategy Audit"
          lead="Speak directly with our Atlantic Highlands, NJ and Delray Beach, FL engineers: and leave with exact Google Map Pack, ChatGPT citation, and missed-call revenue fixes."
          primaryCta={{ label: 'Start 30-Second Audit Request ↓', href: '#audit-request' }}
          secondaryCta={{ label: 'Or Call (732) 757-4841 Now', href: 'tel:7327574841', isTel: true }}
        />

        <section className="lh-section-tint">
          <div className="lh-wrap">
            <aside
              id="direct-answer"
              aria-label="Direct Answer Consultation Overview"
              className="mb-8 rounded-xl border border-[#071a2f]/14 border-l-4 border-l-[#0504aa] bg-white p-5 sm:p-6"
            >
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#7a631f]">
                DIRECT ANSWER · WHAT YOU GET FROM THIS 15-MINUTE AUDIT
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#1c3145] sm:text-base">
                Contact <strong className="text-[#071a2f]">Lion Heart Advertising</strong> at{' '}
                <strong className="text-[#071a2f]">(732) 757-4841</strong> or submit the 30-second 2-step form below to receive a live Google Map Pack, ChatGPT/Perplexity AEO, Core Web Vitals, and missed-call revenue teardown for your NJ, South FL, or national business. Plans start at <strong className="text-[#071a2f]">$499/mo</strong> (live in 5 business days) or <strong className="text-[#071a2f]">$995/mo</strong>, strictly month-to-month with 100% client code and domain ownership.
              </p>
            </aside>

            <div className="grid items-start gap-10 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-5">
                <div>
                  <p className="lh-eyebrow">DIRECT CHANNELS</p>
                  <h2 className="lh-h2">Reach Our Team Directly</h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#3f5368]">
                    Our Atlantic Highlands and Delray Beach strategists are available Monday through Friday, 9:00 AM to 5:00 PM EST: and our 24/7 AI Voice Receptionist handles inquiries live after hours and weekends.
                  </p>
                </div>

                <div className="lh-card space-y-5 p-6">
                  <div className="flex gap-3.5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#0504aa]/10 text-[#0504aa]">
                      <Phone className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#071a2f]">Direct Phone &amp; SMS Line</h3>
                      <p className="mt-0.5 text-sm text-[#3f5368]">
                        <a
                          href="tel:7327574841"
                          className="inline-flex min-h-[44px] items-center font-bold text-[#0504aa] hover:underline"
                        >
                          (732) 757-4841
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3.5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#0504aa]/10 text-[#0504aa]">
                      <MapPin className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#071a2f]">New Jersey Headquarters</h3>
                      <p className="mt-0.5 text-sm text-[#3f5368]">
                        66 West Washington Ave, Atlantic Highlands, NJ 07716
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3.5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#0504aa]/10 text-[#0504aa]">
                      <MapPin className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#071a2f]">Florida &amp; Newark Hubs</h3>
                      <p className="mt-0.5 text-sm text-[#3f5368]">
                        2235 Spring Harbor Drive, Delray Beach, FL 33445
                        <br />
                        86 Bloomfield Ave, Newark, NJ 07104
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3.5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#0504aa]/10 text-[#0504aa]">
                      <Clock className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#071a2f]">Operating Hours</h3>
                      <p className="mt-0.5 text-sm text-[#3f5368]">
                        Mon – Fri: 9:00 AM – 5:00 PM EST
                        <br />
                        After-Hours AI Voice &amp; SMS Rescue: 24/7
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-[#071a2f]/10 pt-5">
                    <h3 className="text-sm font-bold text-[#071a2f]">Official Social &amp; Entity Profiles</h3>
                    <SocialLinks variant="light" />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <Suspense fallback={<div className="lh-card p-8 text-sm text-[#33485c]">Loading 2-step audit form...</div>}>
                  <ContactForm />
                </Suspense>
              </div>
            </div>
          </div>
        </section>

        <section className="lh-section">
          <div className="lh-wrap-narrow">
            <article className="lh-prose">
              <p className="lh-eyebrow">WHAT TO EXPECT // ZERO-PRESSURE STRATEGY REVIEW</p>
              <h2>What Happens During Your 15-Minute Lion Heart Audit?</h2>
              <p>
                Most owners avoid agency contact forms because they dread sitting through a 60-minute hard-sell webinar with a commission salesperson who has never glanced at their website. We run the exact opposite play: we audit your live digital footprint <em>before</em> dialing so every minute gives you concrete numbers.
              </p>
              <ol>
                <li>
                  <strong>Live Google Map Pack &amp; 20-Mile Territory Audit:</strong> See exactly where you rank across <Link href="/locations/atlantic-highlands-nj">Atlantic Highlands</Link>, <Link href="/locations/middletown-nj">Middletown</Link>, <Link href="/locations/red-bank-nj">Red Bank</Link>, <Link href="/locations/rumson-fair-haven-nj">Rumson</Link>, <Link href="/locations/holmdel-hazlet-nj">Holmdel</Link>, or Delray Beach: and which competitors are stealing your calls.
                </li>
                <li>
                  <strong>ChatGPT, Perplexity &amp; Google AI Overview Citation Check:</strong> Inspect real buyer prompt outputs plus your live <code>robots.txt</code>, <code>llms.txt</code>, and JSON-LD schema health.
                </li>
                <li>
                  <strong>Speed, Text-to-HTML &amp; Missed-Call Revenue Math:</strong> Pinpoint mobile Core Web Vitals friction, form leaks, and after-hours voicemail losses in plain dollars.
                </li>
                <li>
                  <strong>Transparent Month-to-Month Plan:</strong> Leave with an honest written roadmap: whether that is our $499/mo <Link href="/services/ai-voice-receptionist">AI Voice &amp; Map Pack Rescue</Link>, our $995/mo <Link href="/services/aeo-geo-ai-search">Autonomous SEO + AEO + GEO Engine</Link>, or our free <Link href="/diy">DIY Outsourcing SOPs</Link>.
                </li>
              </ol>

              <h3>In-Person Consultations Across Monmouth County NJ &amp; South Florida</h3>
              <p>
                Because our New Jersey headquarters sits right at <strong>66 West Washington Ave in Atlantic Highlands, NJ 07716</strong>, two minutes off Route 36 near First Avenue, the Atlantic Highlands Municipal Harbor, and the Seastreak Ferry, we regularly meet local owners face-to-face across our 20-mile Monmouth County circumference. Whether your storefront or office is in <Link href="/locations/highlands-nj">Highlands</Link>, <Link href="/locations/middletown-nj">Middletown</Link>, <Link href="/locations/rumson-fair-haven-nj">Rumson and Fair Haven</Link>, <Link href="/locations/red-bank-nj">Red Bank</Link>, <Link href="/locations/holmdel-hazlet-nj">Holmdel and Hazlet</Link>, <Link href="/locations/shrewsbury-eatontown-tinton-falls-nj">Shrewsbury and Eatontown</Link>, <Link href="/locations/long-branch-nj">Long Branch</Link>, <Link href="/locations/keyport-aberdeen-matawan-nj">Keyport and Matawan</Link>, <Link href="/locations/colts-neck-marlboro-nj">Colts Neck and Marlboro</Link>, or <Link href="/locations/asbury-park-ocean-township-nj">Asbury Park and Ocean Township</Link>, you work directly with senior strategists who actually know your local roads and buyer demographics.
              </p>
              <p>
                In South Florida, our Delray Beach hub at <strong>2235 Spring Harbor Drive, Delray Beach, FL 33445</strong> brings the exact same direct-response accountability to Palm Beach County and Broward County businesses: and our Newark metro hub supports greater New York metro and national multi-location teams.
              </p>

              <h3>Three Optional Details That Sharpen Your Free 15-Minute Audit</h3>
              <p>
                You do not need a formal RFP or lengthy brief to talk with us: your live domain URL or Google Business Profile name is plenty to start. If you want exact dollar-for-dollar ROI projections on our very first call, it helps to share three quick numbers: (1) roughly what you currently pay agencies or paid search platforms each month, (2) your average revenue per new client or completed job, and (3) the three to five surrounding towns or zip codes where you want your phone ringing most. From there, we map out exact break-even math, realistic timelines, and a month-to-month launch schedule where you keep 100% ownership of your domain, Next.js codebase, ad accounts, and customer data from day one.
              </p>
              <p>
                Prefer to see how our technical engine scores your site before picking up the phone? Run our <Link href="/#ai-audit">Free Instant Live AI &amp; AEO Visibility Scanner</Link> on the homepage, read through our <Link href="/qa">12 Plain-English Agency Q&amp;As</Link>, or browse our <Link href="/blog">20 Strategy Field Guides</Link>.
              </p>

              <h3>Direct Accountability From Our Senior Engineering Desk</h3>
              <p>
                When you call (732) 757-4841 or submit the two-step request above, your inquiry goes straight to the senior team building your search architecture and AI phone workflows, never an overseas ticket queue or rotating junior account rep. Every client receives direct written deliverables: exact before-and-after Core Web Vitals telemetry, Google Map Pack grid positions across target zip codes, verified JSON-LD entity graph checks, live bilingual call-answering transcripts, and plain-English monthly cost-per-lead reporting tied directly to booked appointments and revenue.
              </p>
            </article>

            <div className="mt-14 border-t border-[#071a2f]/10 pt-12">
              <p className="lh-eyebrow">CONSULTATION FAQ</p>
              <h2 className="lh-h2">Quick Answers Before You Reach Out</h2>
              <div className="lh-faq-list mt-6">
                {contactFaqs.map((faq, idx) => (
                  <details key={faq.question} className="lh-faq" open={idx === 0}>
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="lh-section-tint">
          <div className="lh-wrap">
            <div className="max-w-3xl">
              <p className="lh-eyebrow">VERIFIED OFFICE TERRITORIES // GOOGLE MY MAPS</p>
              <h2 className="lh-h2">Interactive NJ &amp; South Florida Service-Area Maps</h2>
              <p className="mt-2 text-base leading-relaxed text-[#33485c]">
                Inspect our live 20-mile service rings anchored at our Atlantic Highlands, NJ headquarters and our Delray Beach, FL regional hub.
              </p>
            </div>
            <div className="mt-8 grid gap-8 lg:grid-cols-2">
              <GeoServiceMapEmbed map={NJ_GEO_MAP} compact />
              <GeoServiceMapEmbed map={FL_GEO_MAP} compact />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
