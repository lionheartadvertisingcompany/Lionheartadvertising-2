import type { Metadata } from 'next'
import Link from 'next/link'
import { buildPageMetadata, buildSpeakableSchema, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage } from '@/lib/hero-images'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { MissedCallCalculator } from '@/components/missed-call-calculator'
import { AiVoiceSimulator } from '@/components/ai-voice-simulator'
import { InlineAuditCapture } from '@/components/inline-audit-capture'
import { InterlinkMesh } from '@/components/interlink-mesh'
import { YouTubeFacade } from '@/components/youtube-facade'
import { buildVideoObjectSchema, getYouTubeVideoForRoute } from '@/lib/youtube-videos'

const pageUrl = `${SITE_URL}/services/ai-voice-receptionist`
const hero = getHeroImage('hero-ai-voice')
const pageVideo = getYouTubeVideoForRoute('/services/ai-voice-receptionist')

export const metadata: Metadata = buildPageMetadata({
  path: '/services/ai-voice-receptionist',
  title: '24/7 AI Voice Receptionist & Missed-Call Rescue | Lion Heart',
  description:
    'Stop losing after-hours leads. 24/7 bilingual English/Spanish AI Voice Receptionist & <60s missed-call text-back in Monmouth County NJ from $499/mo.',
  image: hero.publicPath,
  imageAlt: hero.alt,
})

const faqs = [
  {
    question: 'Do I have to change my existing 732 or 561 business phone number?',
    answer:
      'No. You keep your exact existing business number. We configure clean conditional call forwarding (busy, no-answer after 3 rings, or after-hours schedule) so your team answers normally whenever available, and your 24/7 AI Voice Receptionist catches every overflow, evening, and weekend call automatically.',
  },
  {
    question: 'Does the AI Voice Receptionist really speak fluent English and Spanish?',
    answer:
      'Yes. Callers can speak naturally in either English or Spanish without pressing clunky "Press 2 for Español" menus. The receptionist detects the language automatically, answers business-specific questions, gathers job scope or appointment preferences, and books straight into your calendar.',
  },
  {
    question: 'What happens if a caller hangs up before the call connects?',
    answer:
      'Within 60 seconds, our automated Missed-Call Text-Back sends a warm, personalized SMS from your business line asking how you can help: keeping the prospect engaged via text so they never hit Back on Google Maps and call your competitor.',
  },
  {
    question: 'What else is included in the $499/month AI Voice & Local Map Pack Rescue plan?',
    answer:
      'You get the full 24/7 bilingual AI Voice Receptionist, under-60-second missed-call SMS text-back, complete Google Business Profile optimization across your local service radius, and automated 5-star Google review requests: strictly month-to-month with zero lock-in contracts.',
  },
  {
    question: 'Does Lion Heart also handle outbound AI speed-to-lead calling for website and ad form leads?',
    answer:
      'Yes. In addition to answering inbound phone calls 24/7, our outbound AI speed-to-lead workflow calls and texts new Google Ads, Meta, and website form leads in under 30 seconds: qualifying scope and booking estimates directly into GoHighLevel, HubSpot, ServiceTitan, Jobber, or Google Calendar before prospects contact a competitor.',
  },
  {
    question: 'How fast can we launch across Atlantic Highlands, Monmouth County, or Delray Beach?',
    answer:
      'Most local businesses go live within 5 business days. We train your custom call script on your real pricing ranges, service areas, hours, and booking calendar, run test calls with you directly, and switch it live with zero downtime.',
  },
]

export default function AiVoiceReceptionistPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: '24/7 Bilingual AI Voice Receptionist, Outbound Speed-to-Lead & Missed-Call Rescue',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${pageUrl}#service` },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        ...(pageVideo ? { video: { '@id': `${pageUrl}#video` } } : {}),
        speakable: buildSpeakableSchema(['h1', '#direct-answer p', '.lh-prose blockquote']),
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: '24/7 Bilingual AI Voice Receptionist & 60-Second Missed-Call SMS Rescue',
        provider: { '@id': `${SITE_URL}/#agency` },
        image: { '@id': `${pageUrl}#primaryimage` },
        areaServed: ['Atlantic Highlands, NJ', 'Monmouth County, NJ', 'Delray Beach, FL', 'United States'],
        offers: {
          '@type': 'Offer',
          name: 'AI Voice & Local Map Pack Rescue Plan',
          price: '499.00',
          priceCurrency: 'USD',
          url: pageUrl,
        },
      },
      buildImageObjectSchema('hero-ai-voice', pageUrl),
      ...(pageVideo ? [buildVideoObjectSchema(pageVideo, pageUrl)] : []),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
          { '@type': 'ListItem', position: 3, name: '24/7 AI Voice Receptionist', item: pageUrl },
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
          imageKey="hero-ai-voice"
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/services' },
            { label: '24/7 AI Voice Receptionist' },
          ]}
          eyebrow="REVENUE RECOVERY // $499/MO • MONTH-TO-MONTH • ZERO LOCK-IN"
          title="24/7 Bilingual AI Voice Receptionist & 60-Second Missed-Call Rescue"
          lead="You already paid to earn the click and climb Google Maps. Stop letting 35% of your inbound phone calls vanish into voicemail after 5:00 PM or while your crew is on another line."
          primaryCta={{ label: 'Launch in 5 Days ($499/mo)\u00A0↗', href: '/contact?plan=ai-voice-499' }}
          secondaryCta={{ label: 'Test Live Voice Demos', href: '/demos/ai-voice' }}
        />

        <section id="ai-voice-demos" className="lh-section-tint">
          <div className="lh-wrap space-y-10">
            <aside
              id="direct-answer"
              aria-label="Direct Answer Executive Overview"
              className="rounded-xl border border-[#071a2f]/14 border-l-4 border-l-[#0504aa] bg-white p-6"
            >
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#7a631f]">
                DIRECT ANSWER · 24/7 AI VOICE &amp; MISSED-CALL RESCUE
              </p>
              <p className="mt-2 text-base leading-relaxed text-[#071a2f]">
                Lion Heart Advertising deploys a custom 24/7 bilingual (English &amp; Spanish) AI Voice Receptionist, under-30-second outbound web-lead callback, and under-60-second missed-call SMS text-back on your existing phone number in 5 business days for <strong>$499/month</strong>, strictly month-to-month with Google Business Profile optimization and 5-star review automation included.
              </p>
            </aside>
            <AiVoiceSimulator />
            <MissedCallCalculator />
          </div>
        </section>

        <section className="lh-section">
          <div className="lh-wrap-narrow">
            <article className="lh-prose">
              <p className="lh-eyebrow">WHY SPEED-TO-LEAD BEATS EVERY AD BUDGET INCREASE</p>
              <h2>The Quietest Profit Leak in Monmouth County and South Florida</h2>
              <p>
                Ask any roofer working off Route 35 in <Link href="/locations/middletown-nj">Middletown</Link>, a dental clinic on Broad Street in <Link href="/locations/red-bank-nj">Red Bank</Link>, a restaurant on Bay Avenue in <Link href="/locations/highlands-nj">Highlands</Link>, or a contractor in Delray Beach how many calls went unanswered last week. Most owners guess two or three. When we inspect actual carrier call logs, the real figure is almost always <strong>30% to 45% of all inbound calls</strong>—concentrated during lunch rushes, job-site hours, evenings between 5:30 PM and 9:00 PM, and Saturday mornings.
              </p>
              <p>
                Here is the painful math traditional agencies never show you: <strong>85% of first-time local callers who hit voicemail will NOT leave a message and will NOT call back.</strong> They tap Back on their iPhone, scroll half an inch down Google Maps, and hire your competitor two miles away.
              </p>

              <blockquote>
                <strong>Simple Economic Comparison:</strong> Hiring one daytime-only front-desk receptionist in Monmouth County or Palm Beach County costs $42,000 to $55,000+/year: and still leaves nights, weekends, and holidays uncovered. Lion Heart’s 24/7 Bilingual AI Voice Receptionist, under-60-second missed-call SMS rescue, Google Business Profile optimization, and 5-star review engine is <strong>$499/month ($5,988/year)</strong> with zero lock-in.
              </blockquote>

              <h2>How Does Our Three-Layer Call &amp; Speed-to-Lead Capture System Work?</h2>
              <ol>
                <li>
                  <strong>Instant Pickup in Under Two Rings (Layer 1: Inbound AI Voice):</strong> Whenever your existing office line is busy, unanswered after three rings, or after hours, our custom-trained AI Receptionist answers warmly in your brand voice: knowing your exact service radius, scheduling windows, licensing details, and common FAQs.
                </li>
                <li>
                  <strong>Under-30-Second Outbound Speed-to-Lead Calling (Layer 2: Outbound Web &amp; Ad Callback):</strong> Whenever a homeowner or B2B buyer submits a website quote form, Google Ads lead, or Meta Lead Ad, our automated outbound AI agent dials and texts them within 30 seconds: qualifying the project and booking straight into GoHighLevel, HubSpot, ServiceTitan, Jobber, or Google Calendar while intent is peaking.
                </li>
                <li>
                  <strong>Under-60-Second Missed-Call SMS Rescue (Layer 3: Conversational Text-Back):</strong> If a prospect hangs up mid-ring or prefers texting while commuting on the Garden State Parkway or Seastreak Ferry, our A2P-compliant SMS replies within 60 seconds and locks in the appointment via text.
                </li>
                <li>
                  <strong>Native English &amp; Spanish Fluency:</strong> Cleanly serves diverse communities across <Link href="/locations/long-branch-nj">Long Branch</Link>, <Link href="/locations/asbury-park-ocean-township-nj">Asbury Park</Link>, Keyport, New Brunswick, and South Florida with zero clunky menu trees.
                </li>
              </ol>

              <h2>Pair 24/7 Voice Capture With Google Map Pack &amp; AI Search Authority</h2>
              <p>
                Every $499/month plan includes Google Business Profile optimization and automated 5-star review velocity so calls answered today fuel higher rankings tomorrow. Ready to add full 100/100 Core Web Vitals Next.js web design and ChatGPT citation engineering? Step up anytime to our{' '}
                <Link href="/services/aeo-geo-ai-search">$995/month Autonomous SEO + AEO + GEO Engine</Link>, inspect our{' '}
                <Link href="/locations">Atlantic Highlands 20-Mile NJ Service Areas</Link>, or call{' '}
                <a href="tel:7327574841">(732) 757-4841</a>.
              </p>
            </article>

            {pageVideo && <YouTubeFacade video={pageVideo} headingLevel="h2" />}

            <div className="mt-14 border-t border-[#071a2f]/10 pt-12">
              <p className="lh-eyebrow">FREQUENTLY ASKED QUESTIONS // AI VOICE &amp; SMS</p>
              <h2 className="lh-h2">Common Questions About 24/7 AI Call Capture</h2>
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
          contextLabel="24/7 AI Voice"
          defaultPlan="AI Voice & Map Pack Rescue ($499/mo)"
          sourceTag="service-ai-voice-receptionist"
        />

        <InterlinkMesh
          eyebrow="RELATED GUIDES & CHANNELS"
          heading="Deep-Dive Reading on Speed-to-Lead & Phone Conversion"
          links={[
            {
              href: '/blog/why-missed-calls-cost-local-businesses-thousands-ai-voice-fix',
              tag: 'Revenue Math',
              title: 'Why Missed Calls Cost Local Businesses $100K+/Year',
              description: 'Real Monmouth County trade & clinic math comparing voicemail leaks vs. 24/7 AI pickup.',
            },
            {
              href: '/blog/bilingual-ai-receptionist-60-second-missed-call-text-back',
              tag: 'Speed-to-Lead',
              title: 'Bilingual AI Receptionists & 60-Second Missed-Call SMS',
              description: 'How native English/Spanish voice + instant SMS doubles booking rates across NJ & FL.',
            },
            {
              href: '/diy/clean-phone-number',
              tag: 'Free DIY SOP',
              title: 'DIY Guide: Clear "Spam Likely" Caller ID Flags',
              description: 'Whitelist your business line on FreeCallerRegistry and configure clean call tracking.',
            },
          ]}
        />
      </main>
      <SiteFooter />
    </>
  )
}
