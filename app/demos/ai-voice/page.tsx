import type { Metadata } from 'next'
import Link from 'next/link'
import { buildPageMetadata, buildSpeakableSchema, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage } from '@/lib/hero-images'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { AiVoiceDemoPlayer } from '@/components/ai-voice-demo-player'
import { InterlinkMesh } from '@/components/interlink-mesh'
import { YouTubeFacade } from '@/components/youtube-facade'
import { buildVideoObjectSchema, getYouTubeVideoForRoute } from '@/lib/youtube-videos'

const hero = getHeroImage('hero-ai-voice-demos')
const pageUrl = `${SITE_URL}/demos/ai-voice`
const pageVideo = getYouTubeVideoForRoute('/demos/ai-voice')

export const metadata: Metadata = buildPageMetadata({
  path: '/demos/ai-voice',
  title: 'Live 24/7 Bilingual AI Voice Receptionist Demos | Lion Heart',
  description:
    'Test 6 live English & Spanish 24/7 AI Voice Receptionist demos across plumbing, roofing, HVAC, dental, legal & senior care with real-time CRM capture.',
  image: hero.publicPath,
  imageAlt: hero.alt,
})

const demoFaqs = [
  {
    question: 'Do callers realize they are speaking with a robotic menu or an intelligent voice assistant?',
    answer:
      'There are zero clunky press-1 phone trees. Our production voices run on low-latency neural speech models trained on your exact services, pricing guardrails, and neighborhood pronunciations across Monmouth County NJ and South Florida, responding naturally in under 600 milliseconds.',
  },
  {
    question: 'Can we keep our existing business phone number when activating 24/7 AI Voice?',
    answer:
      'Yes. You never change or port your established number. We configure simple conditional call forwarding so calls only route to your AI receptionist when your office line is busy, rings past two rings, or receives calls after hours and on weekends.',
  },
  {
    question: 'How does automatic English and Spanish bilingual detection work?',
    answer:
      'If a caller speaks Spanish at any point during the conversation, the AI switches smoothly to natural Spanish without asking them to press 2. Once the job or appointment is booked, your office receives a structured English transcript and CRM card immediately.',
  },
  {
    question: 'What does a live custom AI Voice Receptionist cost per month?',
    answer:
      'Our AI Voice & Local Map Pack Rescue Plan starts at $499/month strictly month-to-month with zero setup hostage fees. It includes your custom 24/7 bilingual AI Voice Receptionist, under-60-second missed-call SMS text-back, Google Business Profile maintenance, and automated 5-star review velocity.',
  },
]

export default function AiVoiceDemosPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Interactive 24/7 Bilingual AI Voice Receptionist Live Demo Hub',
        description:
          'Interactive live audio and real-time CRM transcript demonstrations of Lion Heart Advertising 24/7 English and Spanish AI Voice receptionists across six high-ticket service verticals.',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        ...(pageVideo ? { video: { '@id': `${pageUrl}#video` } } : {}),
        speakable: buildSpeakableSchema(['h1', '.lh-prose p:first-of-type', '.lh-prose blockquote']),
      },
      buildImageObjectSchema('hero-ai-voice-demos', pageUrl),
      ...(pageVideo ? [buildVideoObjectSchema(pageVideo, pageUrl)] : []),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: '24/7 AI Voice Service', item: `${SITE_URL}/services/ai-voice-receptionist` },
          { '@type': 'ListItem', position: 3, name: 'Live AI Voice Demos', item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: demoFaqs.map((f) => ({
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
          imageKey="hero-ai-voice-demos"
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/services' },
            { label: 'Live AI Voice Demos' },
          ]}
          eyebrow="INTERACTIVE AUDIO & TRANSCRIPT LAB // ENGLISH & ESPAÑOL"
          title="Test Our 24/7 AI Voice Receptionist Live Before You Spend a Dollar"
          lead="Pick any real-world service scenario below, press Play, and watch how our bilingual AI answers in under two rings, qualifies the caller naturally, sends a <60-second confirmation text, and writes a structured job card straight into your CRM."
          primaryCta={{ label: 'Get a Custom Demo for Your Business ↗', href: '/contact' }}
          secondaryCta={{ label: 'Call (732) 757-4841', href: 'tel:7327574841', isTel: true }}
        />

        <section className="lh-section-tint">
          <div className="lh-wrap">
            <AiVoiceDemoPlayer />
          </div>
        </section>

        <section className="lh-section">
          <div className="lh-wrap-narrow">
            <article className="lh-prose">
              <p className="lh-eyebrow">BEHIND THE DEMO // PRODUCTION VOICE ENGINEERING</p>
              <h2>Why Service Companies Stop Losing $100,000+ a Year After Hearing One Call</h2>
              <p>
                Every local contractor, dental clinic, law firm, and home care agency owner says the same thing before auditing their actual phone logs: &ldquo;We answer most of our calls.&rdquo; Then we run a thirty-day missed-call audit across Monmouth County, NJ or Palm Beach County, FL and uncover the brutal truth. Between field noise, busy lunch rushes, simultaneous storm rings, and evening inquiries between 5:30 PM and 9:30 PM, 28% to 42% of first-time buyer calls hit voicemail.
              </p>
              <p>
                Over 85% of first-time callers who hear a voicemail beep never leave a message. They tap back to Google Maps and dial the next business listed right underneath yours. Worse, if that click came from Google Ads or Google Local Services Ads (LSA), you just paid $45 to $95 to hand a hot customer straight to your competitor down Route 35 or Atlantic Avenue.
              </p>

              <blockquote>
                <strong>Production Deployment Timeline:</strong> We configure conditional forwarding on your existing phone line, train your custom English and Spanish intake script, connect calendar and CRM webhooks, and launch live in five business days for $499/month month-to-month.
              </blockquote>

              <h3>What Runs Automatically Behind Every Single Call You Just Tested</h3>
              <ul>
                <li>
                  <strong>Zero Hold Music During Storm or Seasonal Spikes:</strong> Unlike a traditional live answering desk that stacks callers on hold for four minutes, your AI answers ten or fifty simultaneous calls on ring one with identical calm focus.
                </li>
                <li>
                  <strong>Instant Bilingual Switching (English &amp; Spanish):</strong> Essential across Long Branch, Asbury Park, Freehold, New Brunswick, Delray Beach, Lake Worth, and Boynton Beach. Callers speak naturally in Spanish while your estimators read clean English summaries.
                </li>
                <li>
                  <strong>Strict Service-Area &amp; Margin Filtering:</strong> Your receptionist politely filters out wrong-number solicitors, out-of-radius calls, and low-margin jobs you do not accept while fast-tracking high-ticket emergencies and replacements.
                </li>
                <li>
                  <strong>Under-60-Second SMS Confirmation &amp; Photo Drop:</strong> Every booked call triggers an automatic branded confirmation text so homeowners can drop photos of roof damage, leaking pipes, broken springs, or yard trees before a truck rolls.
                </li>
                <li>
                  <strong>Google LSA Answer-Rate Protection:</strong> Google Local Services Ads reward fast live pickup rates with lower cost per lead and higher position-zero placement. Sub-2-ring AI answering keeps your responsiveness near 100%.
                </li>
              </ul>

              <h3>How Your Own Custom Business Demo Works</h3>
              <p>
                The six interactive scenarios above run inside your browser so you can inspect the exact intake discipline across plumbing, roofing, HVAC, dental, personal injury, and senior care immediately. When you request a custom audit through our{' '}
                <Link href="/contact">Contact Desk</Link> or call{' '}
                <a href="tel:7327574841">(732) 757-4841</a>, we spin up a live private phone number trained specifically on your company name, pricing rules, and local towns across{' '}
                <Link href="/locations">New Jersey or South Florida</Link> so you can test-call it directly from your cell phone before spending a dime.
              </p>
            </article>

            {pageVideo && <YouTubeFacade video={pageVideo} headingLevel="h2" />}

            <div className="mt-14 border-t border-[#071a2f]/10 pt-12">
              <p className="lh-eyebrow">VOICE DEMO FAQ // STRAIGHT ANSWERS</p>
              <h2 className="lh-h2">Common Questions Before Going Live</h2>
              <div className="lh-faq-list mt-6">
                {demoFaqs.map((faq, idx) => (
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
          eyebrow="NEXT STEPS // CONNECT VOICE TO SEARCH"
          heading="Pair 24/7 AI Voice With Top-Ranked Local Search"
          links={[
            {
              href: '/services/ai-voice-receptionist',
              tag: 'From $499/mo',
              title: 'Full 24/7 AI Voice & Local Map Pack Rescue Plan',
              description: 'Inspect complete deliverables, missed-call ROI math, and 5-day launch steps.',
            },
            {
              href: '/services/ai-omnichannel-inbox',
              tag: '<30s Response',
              title: 'Unified AI Omnichannel Speed-to-Lead Inbox',
              description: 'Answer SMS, Web Chat, Instagram/FB DMs, and Google Business messages in one place.',
            },
            {
              href: '/industries',
              tag: '18 Verticals',
              title: 'Browse All 18 AI-Driven Service Industry Blueprints',
              description: 'See tailored voice scripts, ticket ranges, and GEO search playbooks for your trade.',
            },
          ]}
        />
      </main>
      <SiteFooter />
    </>
  )
}
