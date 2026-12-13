import Link from 'next/link'
import { buildPageMetadata, buildSpeakableSchema, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage, type ImageManifestKey } from '@/lib/hero-images'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { GeoPicture } from '@/components/geo-picture'
import { InlineAuditCapture } from '@/components/inline-audit-capture'
import { InterlinkMesh } from '@/components/interlink-mesh'

const hero = getHeroImage('hero-diy')
const pageUrl = `${SITE_URL}/diy`

const categories: {
  imageKey: ImageManifestKey
  title: string
  description: string
  guides: { label: string; slug: string }[]
}[] = [
  {
    imageKey: 'diy-lead-generation',
    title: 'B2B Lead Generation & Phone Hygiene',
    description:
      'Protect your main corporate domain, scrape verified B2B decision-makers safely, clear "Spam Likely" carrier flags, and build $2/mo inbound call tracking.',
    guides: [
      { label: 'How to Outsource B2B Lead Generation & Appointment Setting', slug: 'lead-generation' },
      { label: 'How to Clean a "Spam Likely" Phone Number & Setup Call Tracking', slug: 'clean-phone-number' },
    ],
  },
  {
    imageKey: 'diy-local-seo',
    title: 'Local Maps, On-Page SEO & Site Speed',
    description:
      'Skip $1,500 monthly retainers for one-time foundational work: claim your Google Business Profile, clean NAP citations, fix headings/schema, and compress heavy images.',
    guides: [
      { label: 'How to Claim & Verify Your Google Business Profile', slug: 'claim-google-map' },
      { label: 'How to Outsource Local SEO Citations & Map Pack Cleanup', slug: 'local-seo' },
      { label: 'How to Outsource & Audit On-Page SEO Optimization', slug: 'on-page' },
      { label: 'How to Outsource Image Speed & Geo-EXIF Optimization', slug: 'image-optimization' },
      { label: 'How to Outsource Commercial Keyword & AI Prompt Research', slug: 'keyword-research' },
    ],
  },
  {
    imageKey: 'diy-local-ads-video',
    title: 'Google Local Service Ads & Video',
    description:
      'Bypass shared lead brokers and $5,000 video studio markups. Enroll in Google Guaranteed pay-per-lead ads and commission crisp commercial video cuts.',
    guides: [
      { label: 'How to Setup Google Local Service Ads & Video Ads Yourself', slug: 'local-ads-video' },
    ],
  },
  {
    imageKey: 'diy-write-press-release',
    title: 'Public Relations & AP Press Releases',
    description:
      'Format clean, journalist-ready AP-style press releases that pass wire editorial checks and build third-party brand citations for Google News and GEO.',
    guides: [
      { label: 'How to Write & Format an AP-Style Press Release', slug: 'write-press-release' },
    ],
  },
]

const diyHubFaqs = [
  {
    question: 'Why does a marketing agency publish free DIY outsourcing SOPs?',
    answer:
      'Because we despise agency middleman markups. Informed business owners who understand how straightforward foundational tasks like claiming Google Maps or compressing images actually are never get trapped in $4,000/month smoke-and-mirrors retainers: and when they want continuous 24/7 AI Voice capture and automated AEO/GEO engineering, they already trust us.',
  },
  {
    question: 'How can small businesses outsource tactical tasks without getting burned?',
    answer:
      'Use our four-part QA protocol on every gig: own every account directly under your company email, brief concrete pass/fail metrics before paying, screen sellers for verified track records, and inspect every deliverable against our interactive checklists before approving release.',
  },
  {
    question: 'When should we switch from DIY outsourcing to Lion Heart’s done-for-you plans?',
    answer:
      'DIY is ideal for one-off cleanup projects. Once you want continuous 24/7 bilingual AI Voice call answering, under-60-second missed-call text-back, and a 100/100 Core Web Vitals Next.js website running automated SEO, AEO, and GEO without consuming your evenings, our month-to-month plans start at $499 to $995/mo.',
  },
]

export const metadata = buildPageMetadata({
  path: '/diy',
  title: 'Free DIY SEO & Marketing Outsourcing Guides | Lion Heart',
  description:
    'Stop paying bloated agency markups. 9 free step-by-step DIY guides for Google Maps, Local SEO, On-Page SEO, Image Speed, B2B Lead Gen, LSA, and AP PR.',
  image: hero.publicPath,
  imageAlt: hero.alt,
})

export default function DiyPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'DIY Marketing & SEO Outsourcing Guides',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        speakable: buildSpeakableSchema(['h1', '.lh-prose p:first-of-type']),
      },
      buildImageObjectSchema('hero-diy', pageUrl),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'DIY Outsourcing Guides', item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: diyHubFaqs.map((f) => ({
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
          imageKey="hero-diy"
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'DIY Outsourcing Guides' },
          ]}
          eyebrow="END AGENCY MIDDLEMAN MARKUPS // 9 FREE BLUEPRINTS"
          title="DIY Marketing & SEO Outsourcing Guides"
          lead="Stop paying $3,500 monthly retainers for agencies to resell $50 freelance tasks. Use our exact internal SOPs, vetting checklists, and QA standards to handle tactical cleanup directly."
          primaryCta={{ label: 'Browse All 9 Blueprints ↓', href: '#diy-directory' }}
          secondaryCta={{ label: 'Done-For-You From $499/mo', href: '/services' }}
        />

        <section id="diy-directory" className="lh-section-tint">
          <div className="lh-wrap">
            <div className="max-w-2xl">
              <p className="lh-eyebrow">STEP-BY-STEP PLAYBOOKS</p>
              <h2 className="lh-h2">Nine Direct-Response Outsourcing SOPs</h2>
              <p className="mt-3 text-base text-[#3f5368]">
                Each blueprint includes step-by-step execution instructions, an interactive QA checklist, and plain-English FAQs built for small business owners across Monmouth County NJ, South Florida, and nationwide.
              </p>
            </div>

            <div className="mt-10 grid gap-7 md:grid-cols-2">
              {categories.map((cat) => (
                <article key={cat.title} className="lh-card lh-card-hover overflow-hidden">
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#061526]">
                    <GeoPicture
                      imageKey={cat.imageKey}
                      sizes="(max-width: 768px) 100vw, 560px"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-7">
                    <h3 className="text-2xl font-bold tracking-tight text-[#071a2f]">
                      {cat.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#3f5368]">
                      {cat.description}
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-[#071a2f]/10 pt-4">
                      {cat.guides.map((g) => (
                        <li key={g.slug}>
                          <Link
                            href={`/diy/${g.slug}`}
                            className="inline-flex items-start gap-2 text-sm font-bold text-[#0504aa] hover:text-[#c24e10]"
                          >
                            <span aria-hidden="true" className="text-[#c24e10]">→</span>
                            <span>{g.label}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="lh-section">
          <div className="lh-wrap-narrow">
            <article className="lh-prose">
              <p className="lh-eyebrow">STRAIGHT TALK // WHEN DIY WINS VS. WHEN AUTOMATION WINS</p>
              <h2>The End of the &ldquo;Press-1&rdquo; Robocall and the $3,500 White-Label Retainer</h2>
              <p>
                Every local owner around <Link href="/locations/atlantic-highlands-nj">Atlantic Highlands</Link>,{' '}
                <Link href="/locations/middletown-nj">Middletown</Link>,{' '}
                <Link href="/locations/red-bank-nj">Red Bank</Link>,{' '}
                <Link href="/locations/keyport-aberdeen-matawan-nj">Keyport</Link>, and Delray Beach knows the routine by heart. Your phone rings twice a day promising exclusive local leads if you press 1, or a slick sales rep pitches a 12-month agency retainer while quietly outsourcing your work for pennies and pocketing a 1,500% margin.
              </p>
              <p>
                We published these nine complete blueprints so you always hold full control. Handle one-off cleanup projects, claiming Google Maps, scrubbing Spam Likely caller flags, compressing slow photos, or formatting an AP press release, directly in-house or through vetted specialists with zero long-term contracts.
              </p>
              <blockquote>
                <strong>What You Should Never Outsource Cheaply:</strong> Tactical gigs like image compression or citation cleanup work great on freelance marketplaces. Three core revenue pillars still deserve senior accountability: your brand positioning, your Core Web Vitals &amp; AEO/GEO website architecture, and your live 24/7 inbound call answering.
              </blockquote>
              <h3>What Is Our 4-Part Freelancer Vetting Standard Before Paying Anyone?</h3>
              <p>
                Before hiring any marketplace specialist for local citations, image compression, Twilio setup, or AP press release distribution, enforce four non-negotiable standards: (1) inspect at least 12 months of verified reviews specifically in that exact task rather than broad &ldquo;do-everything&rdquo; gig bundles; (2) insist all work be applied inside Google, Twilio, DNS, and directory accounts registered under your company email; (3) attach our exact QA checklist inside the order brief so expectations are black-and-white before payment clears; and (4) capture baseline metrics (speed, Map Pack grid, caller ID status) before edits begin so you can prove true return on investment thirty days later.
              </p>
              <h3>How Should You Sequence These Nine Blueprints Over Your First Month?</h3>
              <p>
                Start Week 1 by claiming and verifying your Google Business Profile and scrubbing any Spam Likely carrier flags on your main business line so existing callers actually pick up. In Week 2, run on-page heading, canonical, and schema cleanup alongside 3-tier WebP image compression and EXIF geo-tagging so your pages clear Semrush, Ahrefs, and Google Search Console Core Web Vitals cleanly. In Weeks 3 and 4, map high-intent commercial and long-tail keywords, clean Tier-1 local citations (Bing Places, Apple Business Connect, Yelp, BBB), and launch Google Guaranteed Local Services Ads or an AP-style local announcement. Want straight answers on what to DIY versus automate? Browse our{' '}
                <Link href="/qa">Q&amp;A Help Center</Link> or inspect live builds in our{' '}
                <Link href="/showcase">Verified Client Portfolio</Link>.
              </p>
              <h3>Ready to Hand Off Ongoing Technical Execution Without Retainer Bloat?</h3>
              <p>
                Whenever managing freelancers starts eating into your evenings, our done-for-you ecosystem takes over cleanly month-to-month: <Link href="/services/ai-voice-receptionist">$499/mo for 24/7 Bilingual AI Voice, 60-Second SMS Rescue &amp; Google Map Pack Dominance</Link>, or <Link href="/services/aeo-geo-ai-search">$995/mo for the full 100/100 Core Web Vitals Next.js + SEO + AEO + GEO Engine</Link>. Call our Atlantic Highlands headquarters at <a href="tel:7327574841">(732) 757-4841</a> anytime: whether you stay 100% DIY or transition to our autonomous stack, you always retain spotless account ownership, clean Search Console and Bing Webmaster records, and total control over every vendor you ever hire.
              </p>
            </article>

            <div className="mt-14 border-t border-[#071a2f]/10 pt-12">
              <p className="lh-eyebrow">DIY OUTSOURCING FAQ</p>
              <h2 className="lh-h2">Common Questions About Our Free Blueprints</h2>
              <div className="lh-faq-list mt-6">
                {diyHubFaqs.map((faq, idx) => (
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
          eyebrow="DEEPEN YOUR KNOWLEDGE"
          heading="Recommended Strategy Blog Guides"
          links={[
            {
              href: '/blog/what-is-lead-generation-comprehensive-guide',
              tag: 'Lead Generation',
              title: 'What Is Lead Generation? Complete 2026 Guide',
              description: 'Compare inbound SEO, AEO, Google Maps, paid search, and 24/7 call capture side by side.',
            },
            {
              href: '/blog/local-seo-google-map-pack-20-mile-radius-monmouth-county',
              tag: 'Local SEO',
              title: 'Expand Your Google Map Pack Across a 20-Mile Radius',
              description: 'Push top-three local map visibility outward across Monmouth County towns.',
            },
            {
              href: '/blog/nextjs-vs-wordpress-core-web-vitals-text-to-html-ratio',
              tag: 'Site Speed & Tech SEO',
              title: 'Next.js vs. WordPress: Core Web Vitals & Text/HTML Ratio',
              description: 'Why lean semantic HTML5 beats page builders across Semrush, Ahrefs, and Google.',
            },
          ]}
        />
        <InlineAuditCapture
          contextLabel="DIY Blueprint"
          defaultPlan="Free 15-Minute Strategy Audit"
          sourceTag="diy-hub"
          heading="Want Us to Audit Your Site Before You Start DIYing?"
          subcopy="Enter your URL below. We will point out which of these 9 fixes will move your rankings and phone calls fastest."
          ctaLabel="Get My Free Priority Checklist →"
        />
      </main>
      <SiteFooter />
    </>
  )
}
