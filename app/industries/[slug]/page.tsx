import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { buildPageMetadata, buildSpeakableSchema, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage } from '@/lib/hero-images'
import { allIndustries, industriesBySlug } from '@/lib/industries-data'
import { locationsBySlug } from '@/lib/locations-data'
import { blogPostsBySlug } from '@/lib/blog-data'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { GeoPicture } from '@/components/geo-picture'

const siteUrl = SITE_URL

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return allIndustries.map((ind) => ({ slug: ind.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const ind = industriesBySlug[slug]
  if (!ind) return {}

  const hero = getHeroImage(ind.heroImageKey)
  return buildPageMetadata({
    path: `/industries/${ind.slug}`,
    title: ind.metaTitle,
    description: ind.metaDesc,
    type: 'article',
    image: hero.publicPath,
    imageAlt: hero.alt,
  })
}

export default async function IndustryDetailPage({ params }: PageProps) {
  const { slug } = await params
  const ind = industriesBySlug[slug]
  if (!ind) notFound()

  const pageUrl = `${siteUrl}/industries/${ind.slug}`
  const featuredLocations = ind.featuredLocationSlugs.map((s) => locationsBySlug[s]).filter(Boolean)
  const relatedBlogs = ind.relatedBlogSlugs.map((s) => blogPostsBySlug[s]).filter(Boolean)
  const siblingIndustries = ind.relatedIndustrySlugs.map((s) => industriesBySlug[s]).filter(Boolean)

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: ind.h1,
        description: ind.metaDesc,
        isPartOf: { '@id': `${siteUrl}/#website` },
        about: { '@id': `${siteUrl}/#agency` },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        speakable: buildSpeakableSchema(['h1', '.lh-card p', '.lh-prose p:first-of-type']),
      },
      buildImageObjectSchema(ind.heroImageKey, pageUrl),
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: `AI-Driven SEO, AEO, GEO & 24/7 Voice Automation for ${ind.name}`,
        provider: { '@id': `${siteUrl}/#agency` },
        areaServed: [
          { '@type': 'AdministrativeArea', name: 'Monmouth County, NJ' },
          { '@type': 'AdministrativeArea', name: 'Middlesex County, NJ' },
          { '@type': 'AdministrativeArea', name: 'Ocean County, NJ' },
          { '@type': 'AdministrativeArea', name: 'Staten Island, NY' },
          { '@type': 'AdministrativeArea', name: 'Palm Beach County, FL' },
          { '@type': 'AdministrativeArea', name: 'Broward County, FL' },
          { '@type': 'Country', name: 'United States' },
        ],
        audience: { '@type': 'Audience', audienceType: ind.name },
        offers: [
          {
            '@type': 'Offer',
            name: `AI Voice & Local Map Pack Rescue — ${ind.shortName}`,
            price: '499.00',
            priceCurrency: 'USD',
          },
          {
            '@type': 'Offer',
            name: `Autonomous SEO + AEO + GEO Growth Engine — ${ind.shortName}`,
            price: '995.00',
            priceCurrency: 'USD',
          },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Service Industries', item: `${siteUrl}/industries` },
          { '@type': 'ListItem', position: 3, name: ind.shortName, item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: ind.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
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
          imageKey={ind.heroImageKey}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Service Industries', href: '/industries' },
            { label: ind.shortName },
          ]}
          eyebrow={ind.eyebrow}
          title={ind.h1}
          lead={ind.heroLead}
          metaLine={`${ind.tier} • Avg Value: ${ind.avgTicketRange} • Month-to-Month From $499/mo`}
          primaryCta={{ label: `Run Free ${ind.shortName} AI Audit ↗`, href: '/#ai-audit' }}
          secondaryCta={{ label: 'Call (732) 757-4841', href: 'tel:7327574841', isTel: true }}
        />

        {/* Direct Answer Summary & Niche AI Economics Snapshot */}
        <section className="lh-section-tint">
          <div className="lh-wrap">
            <div className="grid gap-7 lg:grid-cols-12">
              <div className="lh-card border-l-4 border-l-[#0504aa] p-6 sm:p-7 lg:col-span-7">
                <p className="lh-eyebrow">DIRECT ANSWER SUMMARY // AI BACKEND OVERVIEW</p>
                <p className="mt-3 text-base leading-relaxed text-[#071a2f]">
                  {ind.directAnswerSummary}
                </p>
                <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#8c742b]">
                  {ind.missedCallCostNote}
                </p>
              </div>

              <div className="rounded-2xl border border-[#dd9933]/30 bg-[#071a2f] p-6 text-white shadow-sm lg:col-span-5">
                <p className="lh-eyebrow-gold">NICHE AI ECONOMICS SNAPSHOT</p>
                <dl className="mt-4 space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                    <dt className="text-white/75">Industry Tier</dt>
                    <dd className="text-right font-semibold text-white">{ind.tier}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                    <dt className="text-white/75">Typical Ticket / LTV</dt>
                    <dd className="text-right font-semibold text-[#dd9933]">{ind.avgTicketRange}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                    <dt className="text-white/75">Backend Coverage</dt>
                    <dd className="text-right font-semibold text-white">24/7 Bilingual AI + SEO/GEO</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-white/75">Starting Investment</dt>
                    <dd className="text-right font-semibold text-[#ec7834]">$499/mo (No Lock-In)</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Main Long-Form Human-Written Niche Playbook */}
        <section className="lh-section">
          <div className="lh-wrap-narrow">
            <article className="lh-prose">
              <h2>What AI Automates on the Backend for {ind.shortName} Companies</h2>
              <p>
                Rather than paying manual agency retainers for slow upkeep while losing calls to voicemail, our autonomous backend handles five core growth engines continuously across Monmouth County NJ, Palm Beach &amp; North Broward FL, and nationwide:
              </p>
              <ol>
                {ind.aiBackendAutomations.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>

              {ind.sections.map((sec) => (
                <div key={sec.heading}>
                  <h2>{sec.heading}</h2>
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                  {sec.callout && <blockquote>{sec.callout}</blockquote>}
                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul>
                      {sec.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              <h2>Sub-Niches &amp; Specialties We Scale Inside {ind.shortName}</h2>
              <ul>
                {ind.subNiches.map((sub) => (
                  <li key={sub}>{sub}</li>
                ))}
              </ul>

              <h3>Buyer Prompts Targeted in ChatGPT, Perplexity &amp; Google AI Overviews</h3>
              <p>
                Modern customers searching for {ind.shortName.toLowerCase()} services ask full conversational questions before dialing. Our AEO, GEO, and AIO engineering positions your company as the named, cited answer for high-intent prompts like these:
              </p>
              <ul>
                {ind.aiPromptsTargeted.map((prompt) => (
                  <li key={prompt}>
                    <strong>&ldquo;{prompt}&rdquo;</strong>
                  </li>
                ))}
              </ul>

              <h3>Pair This Niche Playbook With Our Core AI Growth Channels</h3>
              <p>
                Explore our flagship{' '}
                <Link href="/services/ai-voice-receptionist">24/7 Bilingual AI Voice Receptionist &amp; Missed-Call Rescue</Link>,{' '}
                <Link href="/services/aeo-geo-ai-search">AEO &amp; GEO ChatGPT Citation Engine</Link>,{' '}
                <Link href="/services/web-development">100/100 Core Web Vitals Next.js Web Architecture</Link>, and real client turnarounds inside our{' '}
                <Link href="/showcase">NJ &amp; FL Client Showcase</Link>.
              </p>
            </article>

            {/* Dual-Coast Geo-Circumference Cross-Links */}
            {featuredLocations.length > 0 && (
              <div className="lh-card-tint mt-12 p-6 sm:p-7">
                <p className="lh-eyebrow">GEO-CIRCUMFERENCE INTEGRATION // NJ &amp; SOUTH FLORIDA</p>
                <h2 className="mt-2 text-xl font-bold text-[#071a2f]">
                  {`Top NJ & FL Geo Hubs for ${ind.shortName}`}
                </h2>
                <p className="mt-2 text-sm text-[#3f5368]">
                  We deploy this exact niche AI system across both our 20-mile Atlantic Highlands, NJ (Monmouth County) and 20-mile Delray Beach, FL (Palm Beach &amp; North Broward) circumferences:
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {featuredLocations.map((loc) => (
                    <Link
                      key={loc.slug}
                      href={`/locations/${loc.slug}`}
                      className="lh-card lh-card-hover flex items-center justify-between p-4"
                    >
                      <div>
                        <span className="block font-bold text-[#071a2f]">{loc.name}</span>
                        <span className="block font-mono text-[0.68rem] text-[#8c742b]">
                          {`${loc.distanceFromHQ} • ZIP ${loc.zipCodes[0]}`}
                        </span>
                      </div>
                      <span aria-hidden="true" className="font-bold text-[#0504aa]">↗</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Visible Semantic FAQ Accordion */}
            <div className="mt-14 border-t border-[#071a2f]/10 pt-12">
              <p className="lh-eyebrow">{`FREQUENTLY ASKED QUESTIONS // ${ind.shortName.toUpperCase()}`}</p>
              <h2 className="lh-h2">{`Common Questions From ${ind.shortName} Owners`}</h2>
              <div className="lh-faq-list mt-6">
                {ind.faqs.map((faq, idx) => (
                  <details key={faq.question} className="lh-faq" open={idx === 0}>
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>

            {/* Adjacent Service Industries Mesh */}
            {siblingIndustries.length > 0 && (
              <div className="mt-14 border-t border-[#071a2f]/10 pt-12">
                <p className="lh-eyebrow">RELATED AI SERVICE VERTICALS</p>
                <h2 className="lh-h2">Explore Adjacent Service Industry Playbooks</h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {siblingIndustries.map((sib) => (
                    <Link
                      key={sib.slug}
                      href={`/industries/${sib.slug}`}
                      className="lh-card-tint lh-card-hover flex items-center justify-between p-5"
                    >
                      <div>
                        <p className="text-base font-bold text-[#071a2f]">{sib.shortName}</p>
                        <p className="mt-1 font-mono text-xs text-[#8c742b]">{sib.avgTicketRange}</p>
                      </div>
                      <span aria-hidden="true" className="font-bold text-[#0504aa]">↗</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Related Blog Guides */}
        {relatedBlogs.length > 0 && (
          <section className="lh-section-tint">
            <div className="lh-wrap">
              <p className="lh-eyebrow">RECOMMENDED FIELD MANUALS // STRATEGY BLOG</p>
              <h2 className="lh-h2">{`Top Guides for ${ind.shortName} Operators`}</h2>
              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {relatedBlogs.map((post) => (
                  <article key={post.slug} className="lh-card lh-card-hover overflow-hidden">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="block aspect-[16/9] w-full overflow-hidden bg-[#061526]"
                    >
                      <GeoPicture imageKey={post.imageKey} className="h-full w-full object-cover" />
                    </Link>
                    <div className="p-5">
                      <span className="font-mono text-[0.68rem] font-bold uppercase text-[#8c742b]">
                        {`${post.category} • ${post.readingTime}`}
                      </span>
                      <h3 className="mt-2 text-base font-bold leading-snug text-[#071a2f]">
                        <Link href={`/blog/${post.slug}`} className="hover:text-[#0504aa]">
                          {post.title}
                        </Link>
                      </h3>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Dual-Hub Conversion CTA */}
        <section className="lh-section-navy">
          <div className="lh-wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="lh-eyebrow-gold">
                ATLANTIC HIGHLANDS, NJ 07716 • DELRAY BEACH, FL 33445
              </p>
              <h2 className="lh-h2-light">
                {`Ready to Put AI on the Backend of Your ${ind.shortName} Business?`}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                Book a straight-talking 15-minute review showing your exact Map Pack gaps, ChatGPT citations, and missed-call revenue leaks—month-to-month from $499/mo with zero lock-in.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="lh-btn-primary">
                Request Niche AI Blueprint ↗
              </Link>
              <a href="tel:7327574841" className="lh-btn-outline-light">
                Call (732) 757-4841
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
