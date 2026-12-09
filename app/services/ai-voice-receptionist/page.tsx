import type { Metadata } from 'next'
import Link from 'next/link'
import { buildPageMetadata, SITE_URL } from '@/lib/seo'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { MissedCallCalculator } from '@/components/missed-call-calculator'

const pageUrl = `${SITE_URL}/services/ai-voice-receptionist`

export const metadata: Metadata = buildPageMetadata({
  path: '/services/ai-voice-receptionist',
  title: '24/7 AI Voice Receptionist & Missed-Call Rescue | Lion Heart',
  description:
    'Stop losing after-hours leads. 24/7 bilingual English/Spanish AI Voice Receptionist & <60s missed-call text-back in Monmouth County NJ from $499/mo.',
  image: '/assets/service-custom-app.jpg',
  imageAlt: '24/7 Bilingual AI Voice Receptionist and 60-Second Missed-Call SMS Rescue by Lion Heart Advertising',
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
      'Within 60 seconds, our automated Missed-Call Text-Back sends a warm, personalized SMS from your business line asking how you can help—keeping the prospect engaged via text so they never hit Back on Google Maps and call your competitor.',
  },
  {
    question: 'What else is included in the $499/month AI Voice & Local Map Pack Rescue plan?',
    answer:
      'You get the full 24/7 bilingual AI Voice Receptionist, under-60-second missed-call SMS text-back, complete Google Business Profile optimization across your local service radius, and automated 5-star Google review requests—strictly month-to-month with zero lock-in contracts.',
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
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: '24/7 Bilingual AI Voice Receptionist & 60-Second Missed-Call SMS Rescue',
        provider: { '@id': `${SITE_URL}/#agency` },
        areaServed: ['Atlantic Highlands, NJ', 'Monmouth County, NJ', 'Delray Beach, FL', 'United States'],
        offers: {
          '@type': 'Offer',
          name: 'AI Voice & Local Map Pack Rescue Plan',
          price: '499.00',
          priceCurrency: 'USD',
          url: pageUrl,
        },
      },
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
      <main className="min-h-screen bg-background pt-16 pb-20 text-foreground lg:pt-24">
        <section className="border-b border-[#8c742b]/30 bg-gradient-to-br from-[#0b132b] via-[#0b3655] to-[#0504aa] py-16 text-white lg:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 font-mono text-xs text-white/75">
              <Link href="/" className="hover:text-[#dd9933]">Home</Link>
              <span>/</span>
              <Link href="/services" className="hover:text-[#dd9933]">Services</Link>
              <span>/</span>
              <span className="text-[#dd9933]">24/7 AI Voice Receptionist</span>
            </nav>

            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#dd9933]">
              REVENUE RECOVERY // $499/MO • MONTH-TO-MONTH • ZERO LOCK-IN
            </p>
            <h1 className="mt-4 text-balance text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              24/7 Bilingual AI Voice Receptionist &amp; 60-Second Missed-Call Rescue
            </h1>
            <p className="mt-6 max-w-3xl text-pretty text-lg leading-relaxed text-white/85">
              You already paid to earn the click and rank on Google Maps. Stop letting 35% of your inbound phone calls vanish into voicemail after 5:00 PM or while your crew is on another line.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-full bg-[#ec7834] px-7 py-3.5 text-sm font-bold text-white shadow hover:bg-[#d4621f]"
              >
                Launch in 5 Days ($499/mo) ↗
              </Link>
              <a
                href="tel:7327574841"
                className="rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20"
              >
                Call (732) 757-4841
              </a>
            </div>
          </div>
        </section>

        {/* Interactive Calculator */}
        <section className="border-b border-[#0504aa]/15 bg-[#f4f4f4] py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <MissedCallCalculator />
          </div>
        </section>

        {/* Long-Form Human-Voice Sales & Technical Guide */}
        <section className="bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <article className="lh-prose">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#8c742b]">
                WHY SPEED-TO-LEAD BEATS EVERY AD BUDGET INCREASE
              </p>
              <h2>The Quietest Profit Leak in Monmouth County and South Florida</h2>
              <p>
                Ask any roofer working off Route 35 in{' '}
                <Link href="/locations/middletown-nj">Middletown</Link>, a dental clinic on Broad Street in{' '}
                <Link href="/locations/red-bank-nj">Red Bank</Link>, a restaurant on Bay Avenue in{' '}
                <Link href="/locations/highlands-nj">Highlands</Link>, or a home-service contractor in Delray Beach how many calls went unanswered last week. Most owners guess two or three. When we pull their actual carrier call logs, the real number is almost always <strong>30% to 45% of all inbound calls</strong>—concentrated during lunch rushes, active job-site hours, evenings between 5:30 PM and 9:00 PM, and Saturday mornings.
              </p>
              <p>
                Here is the painful math nobody at a traditional ad agency ever tells you: <strong>85% of first-time local callers who hit voicemail will NOT leave a message and will NOT call back.</strong> They tap the back button on their iPhone, scroll half an inch down Google Maps, and call your competitor two miles away. Increasing your Google Ads budget before fixing your missed-call leak is like pouring more water into a bucket with a hole in the bottom.
              </p>

              <blockquote>
                <strong>Simple Economic Comparison:</strong> Hiring a single full-time front-desk receptionist in Monmouth County or Palm Beach County costs $42,000 to $55,000+ per year—and still leaves nights, weekends, and holidays uncovered. Lion Heart’s 24/7 Bilingual AI Voice Receptionist, under-60-second missed-call SMS rescue, Google Business Profile management, and 5-star review engine is <strong>$499/month ($5,988/year)</strong> with zero lock-in contracts.
              </blockquote>

              <h2>How Our Two-Layer Call Capture System Works</h2>
              <p>
                We built this system for busy owners who want real booked jobs without managing complicated software. Everything runs seamlessly alongside your existing phone line:
              </p>
              <ol>
                <li>
                  <strong>Instant Pickup in Under Two Rings (Layer 1 — AI Voice):</strong> Whenever your office line is busy, unanswered after three rings, or outside business hours, our custom-trained AI Receptionist answers warmly using your company name and exact brand tone. It knows your service radius (such as Atlantic Highlands, Rumson, Fair Haven, Holmdel, Long Branch, or Boca Raton), your typical scheduling windows, licensing details, and common pricing FAQs.
                </li>
                <li>
                  <strong>Live Qualification &amp; Calendar Booking:</strong> Instead of taking a vague message on a sticky note, the AI collects the caller’s full name, address or zip code, exact service request, urgency level, and preferred time slot—booking estimates or consultations straight into your calendar and texting you an instant structured summary.
                </li>
                <li>
                  <strong>Under-60-Second Missed-Call SMS Rescue (Layer 2 — Text-Back):</strong> If a prospect ever hangs up during a ring or prefers texting while commuting on the Garden State Parkway or Seastreak Ferry, our system automatically texts them within 60 seconds: <em>&ldquo;Hi, sorry we just missed your call to [Your Company]! How can we help today? Reply right here and we’ll get you taken care of.&rdquo;</em> The AI then continues the conversation via SMS until the appointment is locked in.
                </li>
                <li>
                  <strong>Native English &amp; Spanish Fluency:</strong> Across diverse New Jersey corridors like{' '}
                  <Link href="/locations/long-branch-nj">Long Branch</Link>,{' '}
                  <Link href="/locations/asbury-park-ocean-township-nj">Asbury Park</Link>, and Keyport—and across South Florida—fluent bilingual response instantly expands your addressable market without hiring extra bilingual dispatchers.
                </li>
              </ol>

              <h2>Real Example: What a Local Caller Actually Experiences at 7:40 PM</h2>
              <p>
                Forget robotic phone trees that make customers mash zero in frustration. Here is how our receptionist handles a typical after-hours Monmouth County emergency or estimate call:
              </p>
              <ul>
                <li>
                  <strong>Caller (7:40 PM Tuesday):</strong> &ldquo;Hi, I’m in Middletown near Route 35—we noticed water dripping near our chimney flashing during the storm tonight. Are you guys taking estimates tomorrow?&rdquo;
                </li>
                <li>
                  <strong>Lion Heart AI Receptionist (Answers on Ring 2):</strong> &ldquo;Thanks for calling Coastal Peak Roofing—I’m glad you reached out, and yes, we cover Middletown and the entire 07748 area. Let’s get you on the morning inspection schedule right away. Could I grab your street address and the best mobile number to text your confirmation?&rdquo;
                </li>
                <li>
                  <strong>Result (90 Seconds Later):</strong> The homeowner receives an instant SMS confirmation with a 9:30 AM appointment window. You wake up to a qualified $6,500 roofing inspection already on your calendar instead of losing the job to whoever ran a 24-hour call center.
                </li>
              </ul>

              <h2>Pair 24/7 Voice Capture With Google Map Pack &amp; AI Search Authority</h2>
              <p>
                Because every $499/month AI Voice &amp; Local Map Pack Rescue plan also includes Google Business Profile optimization and automated 5-star review velocity, the calls you answer today automatically fuel higher rankings tomorrow. Ready to add full 100/100 Core Web Vitals Next.js web design and ChatGPT/Perplexity citation engineering? Step up anytime to our{' '}
                <Link href="/services/aeo-geo-ai-search">$995/month Autonomous SEO + AEO + GEO Engine</Link>, explore our{' '}
                <Link href="/locations">Atlantic Highlands 20-Mile NJ Service Areas</Link>, or call{' '}
                <a href="tel:7327574841">(732) 757-4841</a>.
              </p>
            </article>

            {/* Visible Semantic FAQs */}
            <div className="mt-16 border-t border-[#0504aa]/15 pt-14">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#8c742b]">
                FREQUENTLY ASKED QUESTIONS // AI VOICE &amp; SMS RESCUE
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0504aa]">
                Common Questions About 24/7 AI Call Capture
              </h2>
              <dl className="mt-8 space-y-5">
                {faqs.map((faq) => (
                  <div key={faq.question} className="rounded-2xl border border-[#0504aa]/15 bg-[#f6f7f9] p-6">
                    <dt className="text-lg font-bold text-[#0b3655]">{faq.question}</dt>
                    <dd className="mt-2.5 text-sm leading-relaxed text-[#0b3655]/85">{faq.answer}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
