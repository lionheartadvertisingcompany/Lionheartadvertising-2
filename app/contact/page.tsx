import type { Metadata } from 'next'
import Link from 'next/link'
import { buildPageMetadata, SITE_URL } from '@/lib/seo'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { ContactForm } from './contact-form'
import { Phone, MapPin, Clock } from 'lucide-react'

const siteUrl = SITE_URL

export const metadata: Metadata = buildPageMetadata({
  path: '/contact',
  title: 'Contact Lion Heart Advertising | Atlantic Highlands NJ',
  description:
    'Call (732) 757-4841 or visit 66 West Washington Ave, Atlantic Highlands, NJ 07716. Request your free SEO, AEO, GEO & AI Voice audit today.',
})

export default function ContactPage() {
  const contactSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ContactPage',
        '@id': `${siteUrl}/contact#webpage`,
        url: `${siteUrl}/contact`,
        name: 'Contact Lion Heart Advertising',
        isPartOf: { '@id': `${siteUrl}/#website` },
        mainEntity: { '@id': `${siteUrl}/#agency` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Contact Us', item: `${siteUrl}/contact` },
        ],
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
      <main className="min-h-screen bg-background pt-16 pb-20 text-foreground lg:pt-24">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-[#8c742b]/30 bg-gradient-to-br from-[#0b132b] via-[#0b3655] to-[#0504aa] py-16 text-white lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#dd9933]">
                100% GUARANTEED ROI • ZERO LOCK-IN CONTRACTS
              </span>
              <h1 className="mt-4 text-balance text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Start Your Campaign
              </h1>
              <p className="mt-6 text-pretty text-lg leading-relaxed text-white/85">
                Claim your custom SEO, AEO, GEO &amp; 24/7 AI Voice blueprint—or speak directly with our Atlantic Highlands, NJ and Delray Beach, FL strategists.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Form & Details Section */}
        <section className="border-b border-[#0504aa]/15 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid items-start gap-12 lg:grid-cols-12">
              {/* Info Column */}
              <div className="space-y-8 lg:col-span-5">
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#8c742b]">
                    DIRECT CHANNELS
                  </span>
                  <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0504aa] sm:text-4xl">
                    How to Reach Us
                  </h2>
                  <p className="mt-4 leading-relaxed text-muted-foreground">
                    Our Atlantic Highlands and Delray Beach strategists are available Monday through Friday, 9:00 AM to 5:00 PM EST—and our 24/7 AI Voice Receptionist handles inquiries live after hours and on weekends so you never wait in a voicemail queue.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Phone className="size-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-foreground">Direct Phone Line</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Call or text:{' '}
                        <a href="tel:7327574841" className="font-semibold text-primary hover:underline">
                          (732) 757-4841
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <MapPin className="size-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-foreground">New Jersey Headquarters</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        66 West Washington Ave,
                        <br />
                        Atlantic Highlands, NJ 07716
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <MapPin className="size-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-foreground">Florida Hub</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        2235 Spring Harbor Drive,
                        <br />
                        Delray Beach, FL 33445
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <MapPin className="size-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-foreground">Newark Metro Office</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        86 Bloomfield Ave,
                        <br />
                        Newark, NJ 07104
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Clock className="size-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-foreground">Operating Hours</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Monday – Friday: 9:00 AM – 5:00 PM EST
                        <br />
                        After-Hours AI Voice &amp; SMS Rescue: 24/7
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form Column */}
              <div className="lg:col-span-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        {/* Human-Written Consultation Guide (Improves Conversion Trust + Text/HTML Ratio) */}
        <section className="py-16 lg:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <article className="lh-prose">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#8c742b]">
                WHAT TO EXPECT // ZERO-PRESSURE STRATEGY REVIEW
              </p>
              <h2>What Happens During Your 15-Minute Lion Heart Strategy Audit</h2>
              <p>
                Most business owners hesitate to fill out an agency contact form because they dread getting trapped on a 60-minute hard-sell webinar with a commission-only salesperson who knows nothing about their business. We do the exact opposite. When you reach out to our Atlantic Highlands, NJ or Delray Beach, FL team, we review your real digital footprint <em>before</em> we ever get on the phone so every minute counts.
              </p>
              <ol>
                <li>
                  <strong>Live Google Map Pack &amp; Local Circumference Check:</strong> We show you where your business actually appears across your target towns—whether that is Atlantic Highlands, Highlands, Middletown, Rumson, Red Bank, Holmdel, Long Branch, or Delray Beach—and which exact competitors are taking calls that should be yours.
                </li>
                <li>
                  <strong>ChatGPT, Perplexity &amp; Google AI Overview Citation Review:</strong> We run the exact conversational prompts local buyers type into AI engines and show you whether your brand is cited, ignored, or misquoted—and the exact schema, llms.txt, and content fixes needed to win those mentions.
                </li>
                <li>
                  <strong>Speed, Text-to-HTML &amp; Missed-Call Leak Audit:</strong> We inspect your mobile Core Web Vitals, form routing, and after-hours call handling so you can see in plain dollars how much revenue is leaking through voicemail or slow pages.
                </li>
                <li>
                  <strong>Straight Month-to-Month Pricing Math:</strong> You leave with a written action plan—whether you launch our $499/month AI Voice &amp; Local Map Pack Rescue plan, deploy our $995/month full Autonomous SEO + AEO + GEO Growth Engine, or even use our{' '}
                  <Link href="/diy">free DIY Outsourcing Guides</Link> to tackle pieces on your own.
                </li>
              </ol>
              <p>
                Want to explore local territory benchmarks before we talk? Browse our{' '}
                <Link href="/locations">Atlantic Highlands 20-Mile Monmouth County Service Areas</Link> or read transparent answers in our{' '}
                <Link href="/qa">Q&amp;A Knowledgebase</Link>.
              </p>

              <h3>Direct Support Across Our Monmouth County Circumference &amp; South Florida</h3>
              <p>
                Because our New Jersey headquarters sits right at 66 West Washington Ave in Atlantic Highlands (07716), we are happy to meet local owners in person anywhere within our 20-mile Monmouth County circumference—from First Avenue and Bay Avenue in{' '}
                <Link href="/locations/highlands-nj">Highlands</Link> to Route 35 in{' '}
                <Link href="/locations/middletown-nj">Middletown</Link>, River Road in{' '}
                <Link href="/locations/rumson-fair-haven-nj">Rumson and Fair Haven</Link>, Broad Street in{' '}
                <Link href="/locations/red-bank-nj">Red Bank</Link>, Bell Works in{' '}
                <Link href="/locations/holmdel-hazlet-nj">Holmdel</Link>, the Fort Monmouth corridor in{' '}
                <Link href="/locations/shrewsbury-eatontown-tinton-falls-nj">Eatontown and Shrewsbury</Link>, Pier Village in{' '}
                <Link href="/locations/long-branch-nj">Long Branch</Link>, Route 9 in{' '}
                <Link href="/locations/colts-neck-marlboro-nj">Colts Neck and Marlboro</Link>, and Cookman Avenue in{' '}
                <Link href="/locations/asbury-park-ocean-township-nj">Asbury Park</Link>. For our South Florida clients, our Delray Beach hub covers Palm Beach and Broward Counties with the exact same hands-on accountability.
              </p>
              <p>
                Not sure whether you need a complete Next.js rebuild or simply want to plug missed after-hours calls and fix your Google Business Profile first? Let us know in the form above. We will never upsell a $995 engine if our $499/month AI Voice &amp; Local Map Pack Rescue plan solves your immediate bottleneck faster.
              </p>
              <h3>Three Things to Have Handy Before We Talk (Optional)</h3>
              <p>
                You do not need a formal brief to start a conversation—just your website URL or Google Business Profile name is plenty. If you want an even sharper ROI breakdown during our fifteen-minute call, it helps to know your approximate monthly spend on current agencies or ads, your average revenue per new client or job, and the top three to five towns around Atlantic Highlands, Monmouth County, or Delray Beach where you want your phone ringing most. From there, we map out exact numbers, realistic timelines, and a month-to-month launch plan with zero hidden lock-ins.
              </p>
              <h3>How Fast Do Campaigns Launch After Our Call?</h3>
              <p>
                If you decide to move forward with our $499/month AI Voice &amp; Local Map Pack Rescue plan, we typically have your 24/7 bilingual AI Voice Receptionist, under-60-second missed-call SMS text-back, and Google Business Profile fixes running within five business days—using your existing business phone number with zero downtime. For our $995/month Autonomous SEO + AEO + GEO Growth Engine, complete Next.js web foundations, Schema.org local entity graphs, and llms.txt deployments launch in one to two weeks, putting you ahead of legacy competitors who take four months just to schedule kickoff meetings. Every client receives direct onboarding support from our Atlantic Highlands and Delray Beach strategists, plain-English monthly call and ranking summaries, and full ownership of every digital asset we build. You can also test our live site responsiveness right now by calling (732) 757-4841 after hours or running our free AI Visibility Scanner before we speak.
              </p>
            </article>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
