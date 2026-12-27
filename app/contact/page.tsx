import { Suspense } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { buildPageMetadata, buildSpeakableSchema, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage } from '@/lib/hero-images'
import { FOUNDER_ENTITY_ID, FOUNDER_PROFILE_CONFIG } from '@/lib/authors'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { ContactForm } from './contact-form'
import { SocialLinks } from '@/components/social-links'
import { GeoServiceMapEmbed } from '@/components/geo-service-map-embed'
import { FL_GEO_MAP, NJ_GEO_MAP } from '@/lib/geo-maps'
import { Phone, Mail, MapPin, Clock, ExternalLink, ShieldCheck } from 'lucide-react'

const siteUrl = SITE_URL
const hero = getHeroImage('hero-contact')
const pageUrl = `${siteUrl}/contact`

const NJ_GBP_CID_URL = 'https://www.google.com/maps?cid=16598263531711260387'
const FL_GBP_CID_URL = 'https://www.google.com/maps?cid=10573428901201471003'
const CONTACT_EMAIL = 'lionheartadvertisingcompany@gmail.com'

export const metadata: Metadata = buildPageMetadata({
  path: '/contact',
  title: 'Contact Lion Heart Advertising | NJ & FL Offices & Audit',
  description:
    'Contact Lion Heart Advertising at (732) 757-4841 or lionheartadvertisingcompany@gmail.com. Verified NJ HQ & Delray Beach FL hub. Free 15-min audit.',
  image: hero.publicPath,
  imageAlt: hero.alt,
})

const verifiedOffices = [
  {
    id: 'nj-hq',
    badge: 'NEW JERSEY HEADQUARTERS · EST. 2009',
    name: 'Atlantic Highlands, NJ HQ',
    street: '66 West Washington Ave',
    cityStateZip: 'Atlantic Highlands, NJ 07716',
    coords: '40.4079, -74.0343',
    radius: '25-Mile Circumference (Monmouth, Middlesex, Ocean & Staten Island)',
    gbpUrl: NJ_GBP_CID_URL,
    gbpLabel: 'Verify NJ HQ on Google Maps ↗',
    hubPath: '/locations/atlantic-highlands-nj',
    hubLabel: 'Explore Atlantic Highlands Hub →',
  },
  {
    id: 'fl-hub',
    badge: 'SOUTH FLORIDA REGIONAL HUB',
    name: 'Delray Beach & West Palm Beach, FL',
    street: '2235 Spring Harbor Drive',
    cityStateZip: 'Delray Beach, FL 33445',
    coords: '26.4465, -80.0956',
    radius: '20-Mile Circumference (Palm Beach & North Broward County)',
    gbpUrl: FL_GBP_CID_URL,
    gbpLabel: 'Verify FL Hub on Google Maps ↗',
    hubPath: '/locations/delray-beach-fl',
    hubLabel: 'Explore Delray Beach Hub →',
  },
  {
    id: 'newark-metro',
    badge: 'NORTH JERSEY & NY METRO OFFICE',
    name: 'Newark Metro Consulting Office',
    street: '86 Bloomfield Ave',
    cityStateZip: 'Newark, NJ 07104',
    coords: '40.7529, -74.1695',
    radius: 'Northern NJ, NY Metro & Nationwide Enterprise Teams',
    gbpUrl: NJ_GBP_CID_URL,
    gbpLabel: 'View Agency Maps Profile ↗',
    hubPath: '/locations',
    hubLabel: 'Browse All 32 Service Areas →',
  },
]

const contactFaqs = [
  {
    question: 'What is the fastest way to contact Lion Heart Advertising directly?',
    answer:
      'Call or text (732) 757-4841 for immediate response (answered live Monday through Friday 9:00 AM to 5:00 PM EST and by our bilingual English/Spanish 24/7 AI Voice Receptionist after hours), email lionheartadvertisingcompany@gmail.com, or submit the 30-second 2-step audit request form on this page.',
  },
  {
    question: 'Where are Lion Heart Advertising offices located?',
    answer:
      'Our verified New Jersey headquarters is at 66 West Washington Ave, Atlantic Highlands, NJ 07716 (serving a 25-mile Monmouth, Middlesex, Ocean, and Staten Island circumference). Our verified South Florida hub is at 2235 Spring Harbor Drive, Delray Beach, FL 33445 (serving West Palm Beach, Boca Raton, Boynton Beach, and Palm Beach/North Broward County), alongside our Newark metro office at 86 Bloomfield Ave, Newark, NJ 07104.',
  },
  {
    question: 'What happens during the free 15-minute Lion Heart strategy audit?',
    answer:
      'We inspect your live Google Map Pack positions, ChatGPT and Perplexity citations, mobile Core Web Vitals, text-to-HTML ratio, and after-hours phone response before dialing so you leave with a concrete, written ROI action plan and zero high-pressure sales pitch.',
  },
  {
    question: 'How fast do campaigns launch once we decide to move forward?',
    answer:
      'Our $499/mo AI Voice & Local Map Pack Rescue plan goes live in 5 business days on your existing phone number with zero downtime. Full $995/mo Autonomous SEO + AEO + GEO Next.js builds and our $1,995 14-Day Launch Sprint deploy in 1 to 2 weeks.',
  },
  {
    question: 'Do we keep ownership of our website, domain, phone number, and Google Business Profile?',
    answer:
      'Yes, 100% from day one. Every engagement is strictly month-to-month with zero annual lock-in contracts and zero proprietary platform hostage fees. Your domain registrar, Next.js codebase repository, Google Business Profile, Google Search Console, Bing Webmaster Tools, and CRM records stay directly under your business accounts.',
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
        name: 'Contact Lion Heart Advertising | NJ & FL Offices & Free Strategy Audit',
        description:
          'Official Contact Us page for Lion Heart Advertising: direct phone (732) 757-4841, verified email, Atlantic Highlands NJ HQ, Delray Beach FL hub, Newark NJ office, hours, and 15-minute audit booking.',
        isPartOf: { '@id': `${siteUrl}/#website` },
        mainEntity: { '@id': `${siteUrl}/#agency` },
        about: { '@id': FOUNDER_ENTITY_ID },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        speakable: buildSpeakableSchema(['h1', '#direct-answer p', '.lh-prose p:first-of-type']),
      },
      {
        '@type': 'LocalBusiness',
        additionalType: 'https://en.wikipedia.org/wiki/Advertising_agency',
        '@id': `${siteUrl}/#office-nj`,
        name: 'Lion Heart Advertising (New Jersey Headquarters)',
        description:
          'Lion Heart Advertising New Jersey Headquarters in Atlantic Highlands, NJ (07716) serving a 25-mile Monmouth, Middlesex, Ocean, and Staten Island radius with SEO, AEO, GEO, Next.js web design, and 24/7 AI Voice.',
        url: pageUrl,
        logo: `${siteUrl}/assets/logo-main.png`,
        image: { '@id': `${pageUrl}#primaryimage` },
        telephone: '+1-732-757-4841',
        email: CONTACT_EMAIL,
        priceRange: '$$',
        parentOrganization: { '@id': `${siteUrl}/#agency` },
        hasMap: [NJ_GBP_CID_URL, NJ_GEO_MAP.viewerUrl],
        address: {
          '@type': 'PostalAddress',
          streetAddress: '66 West Washington Ave',
          addressLocality: 'Atlantic Highlands',
          addressRegion: 'NJ',
          postalCode: '07716',
          addressCountry: 'US',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 40.4079,
          longitude: -74.0343,
        },
        areaServed: {
          '@type': 'GeoCircle',
          geoMidpoint: { '@type': 'GeoCoordinates', latitude: 40.4079, longitude: -74.0343 },
          geoRadius: '40234',
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '09:00',
            closes: '17:00',
          },
        ],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: '+1-732-757-4841',
            email: CONTACT_EMAIL,
            contactType: 'sales',
            areaServed: 'US',
            availableLanguage: ['English', 'Spanish'],
          },
          {
            '@type': 'ContactPoint',
            telephone: '+1-732-757-4841',
            email: CONTACT_EMAIL,
            contactType: 'customer support',
            areaServed: 'US',
            availableLanguage: ['English', 'Spanish'],
          },
        ],
      },
      {
        '@type': 'LocalBusiness',
        additionalType: 'https://en.wikipedia.org/wiki/Advertising_agency',
        '@id': `${siteUrl}/#office-fl`,
        name: 'Lion Heart Advertising (South Florida Hub)',
        description:
          'Lion Heart Advertising South Florida Hub in Delray Beach, FL (33445) serving a 20-mile Palm Beach and North Broward radius with SEO, AEO, GEO, Next.js web design, and 24/7 bilingual AI Voice.',
        url: pageUrl,
        logo: `${siteUrl}/assets/logo-main.png`,
        image: { '@id': `${pageUrl}#primaryimage` },
        telephone: '+1-732-757-4841',
        email: CONTACT_EMAIL,
        priceRange: '$$',
        parentOrganization: { '@id': `${siteUrl}/#agency` },
        hasMap: [FL_GBP_CID_URL, FL_GEO_MAP.viewerUrl],
        address: {
          '@type': 'PostalAddress',
          streetAddress: '2235 Spring Harbor Drive',
          addressLocality: 'Delray Beach',
          addressRegion: 'FL',
          postalCode: '33445',
          addressCountry: 'US',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 26.4465,
          longitude: -80.0956,
        },
        areaServed: {
          '@type': 'GeoCircle',
          geoMidpoint: { '@type': 'GeoCoordinates', latitude: 26.4465, longitude: -80.0956 },
          geoRadius: '32187',
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '09:00',
            closes: '17:00',
          },
        ],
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
        '@id': `${pageUrl}#faq`,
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
            { label: 'Contact Us' },
          ]}
          eyebrow="CONTACT LION HEART ADVERTISING · NJ HQ & SOUTH FLORIDA HUB"
          title="Contact Lion Heart Advertising & Book Your Free 15-Minute Strategy Audit"
          lead="Call (732) 757-4841, email our senior team directly, or request a live Google Map Pack, ChatGPT citation, Core Web Vitals, and missed-call revenue audit."
          primaryCta={{ label: 'Start 30-Second Audit Request ↓', href: '#audit-request' }}
          secondaryCta={{ label: 'Call (732) 757-4841 Now', href: 'tel:7327574841', isTel: true }}
          riskReversal="Live in 5 business days · Month-to-month, zero lock-in · 100% client ownership"
        />

        <section className="lh-section-tint">
          <div className="lh-wrap">
            {/* Top-30% Answer-First AEO Block */}
            <aside
              id="direct-answer"
              aria-label="Direct Answer Contact and Consultation Overview"
              className="mb-8 rounded-xl border border-[#071a2f]/14 border-l-4 border-l-[#0504aa] bg-white p-5 sm:p-6"
            >
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#7a631f]">
                DIRECT ANSWER · VERIFIED BUSINESS CONTACT DETAILS &amp; AUDIT OFFER
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#1c3145] sm:text-base">
                Contact <strong className="text-[#071a2f]">Lion Heart Advertising</strong> directly by phone or SMS at{' '}
                <strong className="text-[#071a2f]">(732) 757-4841</strong>, by email at{' '}
                <strong className="text-[#071a2f]">{CONTACT_EMAIL}</strong>, or via the 30-second 2-step form below. We operate verified offices in{' '}
                <strong className="text-[#071a2f]">Atlantic Highlands, NJ 07716</strong> and{' '}
                <strong className="text-[#071a2f]">Delray Beach, FL 33445</strong> (serving West Palm Beach, Monmouth County, and nationwide clients), with plans starting at{' '}
                <strong className="text-[#071a2f]">$499/mo</strong> and <strong className="text-[#071a2f]">$995/mo</strong> month-to-month.
              </p>
            </aside>

            <div className="grid items-start gap-10 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-5">
                <div>
                  <p className="lh-eyebrow">DIRECT CONTACT CHANNELS</p>
                  <h2 className="lh-h2">Reach Our Senior Team Directly</h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#3f5368]">
                    Our Atlantic Highlands, NJ and Delray Beach / West Palm Beach, FL strategists answer live Monday through Friday, 9:00 AM to 5:00 PM EST, and our bilingual English and Spanish 24/7 AI Voice Receptionist handles inquiries nonstop after hours and weekends.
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
                          className="inline-flex min-h-11 items-center font-bold text-[#0504aa] hover:underline"
                        >
                          (732) 757-4841
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3.5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#0504aa]/10 text-[#0504aa]">
                      <Mail className="size-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-[#071a2f]">Official Business Email</h3>
                      <p className="mt-0.5 text-sm text-[#3f5368]">
                        <a
                          href={`mailto:${CONTACT_EMAIL}`}
                          className="inline-flex min-h-11 items-center break-all font-bold text-[#0504aa] hover:underline"
                        >
                          {CONTACT_EMAIL}
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3.5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#0504aa]/10 text-[#0504aa]">
                      <MapPin className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#071a2f]">Verified Physical Offices</h3>
                      <address className="mt-1 space-y-2 text-sm not-italic text-[#3f5368]">
                        <p>
                          <strong className="text-[#071a2f]">NJ HQ:</strong> 66 West Washington Ave, Atlantic Highlands, NJ 07716
                        </p>
                        <p>
                          <strong className="text-[#071a2f]">FL Hub:</strong> 2235 Spring Harbor Drive, Delray Beach, FL 33445
                        </p>
                        <p>
                          <strong className="text-[#071a2f]">Metro Office:</strong> 86 Bloomfield Ave, Newark, NJ 07104
                        </p>
                      </address>
                    </div>
                  </div>

                  <div className="flex gap-3.5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#0504aa]/10 text-[#0504aa]">
                      <Clock className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#071a2f]">Operating Hours &amp; Languages</h3>
                      <p className="mt-0.5 text-sm text-[#3f5368]">
                        Mon – Fri: 9:00 AM – 5:00 PM EST (Live Strategists)
                        <br />
                        24/7 Bilingual AI Voice &amp; SMS Rescue (English &amp; Español)
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-[#071a2f]/10 pt-5">
                    <div className="flex items-center gap-3.5">
                      {FOUNDER_PROFILE_CONFIG.headshotPath && (
                        <picture className="shrink-0">
                          <source srcSet={FOUNDER_PROFILE_CONFIG.headshotPath} type="image/webp" />
                          <img
                            src={FOUNDER_PROFILE_CONFIG.headshotJpgPath}
                            alt={FOUNDER_PROFILE_CONFIG.headshotAlt}
                            width={FOUNDER_PROFILE_CONFIG.headshotWidth}
                            height={FOUNDER_PROFILE_CONFIG.headshotHeight}
                            loading="lazy"
                            decoding="async"
                            className="size-12 rounded-full border border-[#071a2f]/20 object-cover object-top"
                          />
                        </picture>
                      )}
                      <div>
                        <p className="text-sm font-extrabold text-[#071a2f]">
                          {FOUNDER_PROFILE_CONFIG.name}
                        </p>
                        <p className="font-mono text-xs text-[#7a631f]">
                          Founder &amp; Digital Marketing Specialist
                        </p>
                      </div>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                      <Link href="/founder" className="lh-text-link text-sm">
                        Founder Track Record →
                      </Link>
                      <Link href="/about" className="lh-text-link text-sm">
                        About Lion Heart →
                      </Link>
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

        {/* Formal Multi-Office Business Directory (NAP, Coordinates, Verified GBP Links) */}
        <section className="lh-section border-b border-[#071a2f]/10">
          <div className="lh-wrap">
            <div className="max-w-3xl">
              <p className="lh-eyebrow">VERIFIED MULTI-HUB BUSINESS ENTITY · NAP GROUND TRUTH</p>
              <h2 className="lh-h2">Official Offices, Coordinates &amp; Google Business Profiles</h2>
              <p className="mt-2 text-base leading-relaxed text-[#33485c]">
                Founded July 18, 2009 (17+ years operating, 5.0 ★ across 7 verified Google reviews). Every address, coordinate, and Maps profile below aligns 1:1 with our Schema.org JSON-LD entity graph, Google Business Profiles, and Bing Places listings.
              </p>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {verifiedOffices.map((office) => (
                <article key={office.id} className="lh-card flex flex-col justify-between p-6">
                  <div>
                    <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a631f]">
                      {office.badge}
                    </p>
                    <h3 className="mt-2 text-xl font-extrabold text-[#071a2f]">{office.name}</h3>
                    <address className="mt-3 space-y-1 text-sm not-italic text-[#1c3145]">
                      <p className="font-semibold">{office.street}</p>
                      <p>{office.cityStateZip}</p>
                      <p className="font-mono text-xs text-[#4a6075]">GPS: {office.coords}</p>
                    </address>
                    <p className="mt-3 text-sm leading-relaxed text-[#33485c]">{office.radius}</p>
                  </div>

                  <div className="mt-5 space-y-1 border-t border-[#071a2f]/10 pt-4">
                    <a
                      href={office.gbpUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-[#0504aa] hover:underline"
                    >
                      <span>{office.gbpLabel}</span>
                      <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
                    </a>
                    <div>
                      <Link href={office.hubPath} className="lh-text-link text-sm">
                        {office.hubLabel}
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Verified Business Credentials Strip */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#071a2f]/14 bg-[#faf8f4] px-6 py-4 text-sm text-[#1c3145]">
              <div className="flex items-center gap-2.5 font-semibold text-[#071a2f]">
                <ShieldCheck className="size-5 shrink-0 text-[#0504aa]" aria-hidden="true" />
                <span>Verified Legal Entity: Lion Heart Advertising (Est. July 18, 2009) · 5.0 ★ Google Rating</span>
              </div>
              <div className="flex flex-wrap gap-4 font-mono text-xs text-[#33485c]">
                <span>Phone: (732) 757-4841</span>
                <span>Email: {CONTACT_EMAIL}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive NJ & South FL Service-Area Maps */}
        <section className="lh-section-tint">
          <div className="lh-wrap">
            <div className="max-w-3xl">
              <p className="lh-eyebrow">VERIFIED OFFICE TERRITORIES // GOOGLE MY MAPS</p>
              <h2 className="lh-h2">Interactive NJ &amp; South Florida Service-Area Maps</h2>
              <p className="mt-2 text-base leading-relaxed text-[#33485c]">
                Inspect our live service rings anchored at our Atlantic Highlands, NJ headquarters and our Delray Beach, FL regional hub.
              </p>
            </div>
            <div className="mt-8 grid gap-8 lg:grid-cols-2">
              <GeoServiceMapEmbed map={NJ_GEO_MAP} compact />
              <GeoServiceMapEmbed map={FL_GEO_MAP} compact />
            </div>
          </div>
        </section>

        {/* Detailed Audit Expectations + Formal FAQ */}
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
                  <strong>Live Google Map Pack &amp; 20-Mile Territory Audit:</strong> See exactly where you rank across <Link href="/locations/atlantic-highlands-nj">Atlantic Highlands</Link>, <Link href="/locations/middletown-nj">Middletown</Link>, <Link href="/locations/red-bank-nj">Red Bank</Link>, <Link href="/locations/rumson-fair-haven-nj">Rumson</Link>, <Link href="/locations/holmdel-hazlet-nj">Holmdel</Link>, <Link href="/locations/delray-beach-fl">Delray Beach</Link>, <Link href="/locations/boca-raton-fl">Boca Raton</Link>, or <Link href="/locations/west-palm-beach-palm-beach-fl">West Palm Beach</Link>, and which competitors are capturing your calls.
                </li>
                <li>
                  <strong>ChatGPT, Perplexity &amp; Google AI Overview Citation Check:</strong> Inspect real buyer prompt outputs plus your live <code>robots.txt</code>, <code>llms.txt</code>, and JSON-LD schema health.
                </li>
                <li>
                  <strong>Speed, Text-to-HTML &amp; Missed-Call Revenue Math:</strong> Pinpoint mobile Core Web Vitals friction, form leaks, and after-hours voicemail losses in plain dollars.
                </li>
                <li>
                  <strong>Transparent Month-to-Month Plan:</strong> Leave with an honest written roadmap, whether that is our $499/mo <Link href="/services/ai-voice-receptionist">AI Voice &amp; Map Pack Rescue</Link>, our $995/mo <Link href="/services/aeo-geo-ai-search">Autonomous SEO + AEO + GEO Engine</Link>, our <Link href="/tools/seo-vs-ppc-roi-calculator">SEO vs. Google Ads ROI Calculator</Link>, or our free <Link href="/diy">DIY Outsourcing SOPs</Link>.
                </li>
              </ol>

              <h3>In-Person Consultations Across Monmouth County NJ &amp; South Florida</h3>
              <p>
                Because our New Jersey headquarters sits right at <strong>66 West Washington Ave in Atlantic Highlands, NJ 07716</strong>, two minutes off Route 36 near First Avenue, the Atlantic Highlands Municipal Harbor, and the Seastreak Ferry, we regularly meet local owners face-to-face across our 25-mile Monmouth County circumference. Whether your office is in <Link href="/locations/highlands-nj">Highlands</Link>, <Link href="/locations/middletown-nj">Middletown</Link>, <Link href="/locations/rumson-fair-haven-nj">Rumson and Fair Haven</Link>, <Link href="/locations/red-bank-nj">Red Bank</Link>, <Link href="/locations/holmdel-hazlet-nj">Holmdel and Hazlet</Link>, <Link href="/locations/shrewsbury-eatontown-tinton-falls-nj">Shrewsbury and Eatontown</Link>, <Link href="/locations/long-branch-nj">Long Branch</Link>, <Link href="/locations/keyport-aberdeen-matawan-nj">Keyport and Matawan</Link>, <Link href="/locations/colts-neck-marlboro-nj">Colts Neck and Marlboro</Link>, or <Link href="/locations/asbury-park-ocean-township-nj">Asbury Park and Ocean Township</Link>, you work directly with senior strategists who know your local roads and buyer demographics.
              </p>
              <p>
                In South Florida, our Delray Beach hub at <strong>2235 Spring Harbor Drive, Delray Beach, FL 33445</strong> brings the exact same direct-response accountability to West Palm Beach, Boca Raton, Boynton Beach, Wellington, Parkland, and North Broward businesses, while our Newark metro hub supports greater New York metro and national multi-location teams.
              </p>

              <h3>Three Optional Details That Sharpen Your Free 15-Minute Audit</h3>
              <p>
                You do not need a formal RFP or lengthy brief to talk with us: your live domain URL or Google Business Profile name is plenty to start. If you want exact dollar-for-dollar ROI projections on our very first call, share three quick numbers: (1) roughly what you currently spend on agencies or paid search each month, (2) your average revenue per new client or completed job, and (3) the three to five surrounding towns or zip codes where you want your phone ringing most.
              </p>
              <p>
                Prefer to see how our technical engine scores your site before picking up the phone? Run our <Link href="/#ai-audit">Free Instant Live AI &amp; AEO Visibility Scanner</Link> on the homepage, check your structured schema and <code>llms.txt</code> readiness with our <Link href="/tools/llms-txt-schema-checker">Free llms.txt &amp; Schema Checker</Link>, read our <Link href="/qa">12 Plain-English Agency Q&amp;As</Link>, or browse our <Link href="/blog">85 Strategy Field Guides</Link>.
              </p>

              <h3>Zero-Downtime Onboarding &amp; Clear Day-by-Day Launch Milestones</h3>
              <p>
                Business owners frequently postpone switching agencies because they worry about losing email access, breaking their existing website URLs, or interrupting incoming phone calls during busy weeks. Our onboarding checklist eliminates every one of those migration risks. On Day 1, every registrar, hosting account, Google Business Profile, Google Search Console property, and analytics container stays directly inside your own business ownership while our engineers work as authorized admins.
              </p>
              <p>
                For our $499/mo AI Voice &amp; Map Pack Rescue plan, conditional call forwarding keeps your exact existing business phone number on trucks, yard signs, and Google Maps while routing unanswered or after-hours rings to your custom bilingual English and Spanish AI receptionist inside five business days. For full $995/mo Autonomous SEO + AEO + GEO rebuilds and our $1,995 14-Day Launch Sprint, we stage the entire Next.js build on a private preview link, verify every 1-to-1 301 redirect and JSON-LD schema node, and switch DNS cleanly with zero dropped traffic.
              </p>

              <h3>Direct Accountability From Our Senior Engineering &amp; Growth Desk</h3>
              <p>
                When you call (732) 757-4841, email lionheartadvertisingcompany@gmail.com, or submit our two-step audit request above, your inquiry routes directly to the senior specialists architecting your search visibility and AI intake workflows, never an overseas ticket queue or rotating junior account manager. Every client receives concrete written deliverables: before-and-after Core Web Vitals telemetry, Google Map Pack grid positions across target zip codes, verified JSON-LD business schema validation, live English and Spanish call-answering transcripts, and plain-English monthly Cost Per Acquisition reporting tied directly to booked revenue.
              </p>
              <p>
                Whether you run a roofing, HVAC, plumbing, electrical, restoration, remodeling, dental, med-spa, legal, senior care, pest control, fencing, concrete, or commercial trade business across New Jersey, South Florida, or nationwide, our goal on call one is straightforward: show you exactly where calls and search demand are leaking today, give you honest math on what fixing those leaks is worth, and let our month-to-month execution earn your business every thirty days.
              </p>
            </article>

            <div className="mt-14 border-t border-[#071a2f]/10 pt-12">
              <p className="lh-eyebrow">CONTACT &amp; CONSULTATION FAQ</p>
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
      </main>
      <SiteFooter />
    </>
  )
}
