import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { buildPageMetadata, buildSpeakableSchema, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage } from '@/lib/hero-images'
import { allIndustries, industriesBySlug } from '@/lib/industries-data'
import { getIndustryEnhancement } from '@/lib/industry-seo-enhancements'
import { getIndustryApplications } from '@/lib/industry-applications'
import { buildFounderPersonSchema, FOUNDER_ENTITY_ID, FOUNDER_PROFILE_CONFIG } from '@/lib/authors'
import { allServicesSummary } from '@/lib/services-data'
import { caseStudiesBySlug } from '@/lib/case-studies-data'
import { locationsBySlug } from '@/lib/locations-data'
import { allBlogPosts, blogPostsBySlug } from '@/lib/blog-data'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { GeoPicture } from '@/components/geo-picture'
import { InlineAuditCapture } from '@/components/inline-audit-capture'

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

  const enh = getIndustryEnhancement(ind.slug)
  const appPlan = getIndustryApplications(ind.slug)
  const founderSchema = buildFounderPersonSchema()
  const pageUrl = `${siteUrl}/industries/${ind.slug}`
  const featuredLocations = ind.featuredLocationSlugs.map((s) => locationsBySlug[s]).filter(Boolean)
  const industryTargetedBlogs = allBlogPosts.filter((p) => p.industrySlug === ind.slug)
  const fallbackBlogs = ind.relatedBlogSlugs.map((s) => blogPostsBySlug[s]).filter(Boolean)
  const relatedBlogs = Array.from(
    new Map([...industryTargetedBlogs, ...fallbackBlogs].map((p) => [p.slug, p])).values(),
  ).slice(0, 6)
  const siblingIndustries = ind.relatedIndustrySlugs.map((s) => industriesBySlug[s]).filter(Boolean)

  const mergedServiceSlugs = Array.from(
    new Set([
      ...appPlan.applications.map((a) => a.serviceSlug),
      ...ind.relatedServiceSlugs,
      ...enh.expandedServiceSlugs,
    ]),
  )
  const matchedServices = mergedServiceSlugs
    .map((s) => allServicesSummary.find((item) => item.slug === s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .slice(0, 6)

  const matchedShowcases = enh.showcaseSlugs
    .map((s) => caseStudiesBySlug[s])
    .filter(Boolean)

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      ...(founderSchema ? [founderSchema] : []),
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: ind.h1,
        description: ind.metaDesc,
        inLanguage: 'en-US',
        datePublished: '2026-06-15',
        dateModified: '2026-12-15',
        isPartOf: { '@id': `${siteUrl}/#website` },
        about: { '@id': `${siteUrl}/#agency` },
        author: { '@id': FOUNDER_ENTITY_ID },
        reviewedBy: { '@id': FOUNDER_ENTITY_ID },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        speakable: buildSpeakableSchema([
          'h1',
          '#direct-answer p',
          '#industry-applications > p',
          '.lh-prose p:first-of-type',
        ]),
        mentions: [
          ...appPlan.applications.map((app) => ({
            '@type': 'Service',
            name: app.headline,
            url: `${siteUrl}/services/${app.serviceSlug}`,
          })),
          ...siblingIndustries.map((sib) => ({
            '@type': 'WebPage',
            name: sib.name,
            url: `${siteUrl}/industries/${sib.slug}`,
          })),
        ],
      },
      buildImageObjectSchema(ind.heroImageKey, pageUrl, '#primaryimage'),
      buildImageObjectSchema(enh.midVisualKey, pageUrl, '#editorial-visual-1'),
      buildImageObjectSchema(enh.secondaryVisualKey, pageUrl, '#editorial-visual-2'),
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: `${enh.primaryKeyword} for ${ind.name}`,
        description: appPlan.introSummary,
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
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `Lion Heart ${ind.shortName} Growth Stack`,
          itemListElement: appPlan.applications.map((app) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: app.headline,
              description: app.howItApplies,
              url: `${siteUrl}/services/${app.serviceSlug}`,
            },
          })),
        },
        offers: [
          {
            '@type': 'Offer',
            name: `AI Voice & Local Map Pack Rescue: ${ind.shortName}`,
            price: '499.00',
            priceCurrency: 'USD',
          },
          {
            '@type': 'Offer',
            name: `Autonomous SEO + AEO + GEO Growth Engine: ${ind.shortName}`,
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
          lead={`${enh.searcherOutcomeHeadline} ${ind.heroLead}`}
          metaLine={`${ind.tier} • Avg Value: ${ind.avgTicketRange} • Month-to-Month From $499/mo`}
          primaryCta={{ label: `Get My Free ${ind.shortName} Audit\u00A0↓`, href: '#inline-audit' }}
          secondaryCta={{ label: 'Call (732) 757-4841', href: 'tel:7327574841', isTel: true }}
          riskReversal="Free 15-min live audit · Live in 5 business days · Month-to-month, zero lock-in · 100% ownership"
          quickProof={enh.aboveFoldStats}
        />

        {/* Direct Answer Summary & Niche AI Economics Snapshot */}
        <section id="direct-answer" className="lh-section-tint">
          <div className="lh-wrap">
            <div className="grid gap-7 lg:grid-cols-12">
              <div className="lh-card border-l-4 border-l-[#0504aa] p-6 sm:p-7 lg:col-span-7">
                <p className="lh-eyebrow">DIRECT ANSWER SUMMARY // AI BACKEND OVERVIEW</p>
                <p className="mt-3 text-base leading-relaxed text-[#071a2f]">
                  {ind.directAnswerSummary}
                </p>
                <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#7a631f]">
                  {ind.missedCallCostNote}
                </p>
                <p className="mt-3 border-t border-[#071a2f]/10 pt-3 text-xs text-[#33485c]">
                  Engineered &amp; reviewed by{' '}
                  <Link href="/founder" className="font-bold text-[#0504aa] hover:underline">
                    {FOUNDER_PROFILE_CONFIG.name}
                  </Link>{' '}
                  ({FOUNDER_PROFILE_CONFIG.jobTitle}) · Est. July 18, 2009 · Updated Dec 15, 2026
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

            {/* Tailored Business-Specific Service Applications */}
            <div id="industry-applications" className="mt-10 border-t border-[#071a2f]/10 pt-10">
              <p className="lh-eyebrow">
                {`TAILORED GROWTH STACK // BUILT FOR ${ind.shortName.toUpperCase()}`}
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#071a2f] sm:text-3xl">
                {`How Lion Heart Applies to Your ${ind.shortName} Business`}
              </h2>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#263b50]">
                {appPlan.introSummary}
              </p>

              <div className="mt-7 grid gap-5 md:grid-cols-2">
                {appPlan.applications.map((item) => (
                  <article
                    key={`${item.serviceSlug}-${item.pillarTag}`}
                    className="lh-card flex flex-col justify-between p-6"
                  >
                    <div>
                      <span className="font-mono text-[0.6875rem] font-bold uppercase tracking-wider text-[#7a631f]">
                        {item.pillarTag}
                      </span>
                      <h3 className="mt-1.5 text-lg font-extrabold leading-snug text-[#071a2f]">
                        {item.headline}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#33485c]">
                        <strong className="text-[#071a2f]">The Bottleneck:</strong> {item.painPoint}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#1c3145]">
                        <strong className="text-[#071a2f]">How We Apply It:</strong> {item.howItApplies}
                      </p>
                      <p className="mt-2.5 rounded-md bg-[#faf8f4] px-3 py-2 text-xs font-medium text-[#263b50]">
                        <strong className="text-[#071a2f]">First 30 Days:</strong> {item.first30DaysOutcome}
                      </p>
                    </div>
                    <div className="mt-4 border-t border-[#071a2f]/10 pt-3">
                      <Link
                        href={`/services/${item.serviceSlug}`}
                        className="inline-flex min-h-[44px] items-center text-sm font-bold text-[#0504aa] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
                      >
                        {item.ctaLabel}
                      </Link>
                    </div>
                  </article>
                ))}
              </div>

              <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-[#071a2f]/14 bg-white p-5 sm:flex-row sm:items-center">
                <div>
                  <p className="font-mono text-[0.6875rem] font-bold uppercase tracking-wider text-[#7a631f]">
                    RECOMMENDED NEXT STEP FOR {ind.shortName.toUpperCase()}
                  </p>
                  <p className="mt-1 text-sm text-[#263b50]">{appPlan.recommendedAction.note}</p>
                </div>
                <Link
                  href={appPlan.recommendedAction.href}
                  className="lh-btn-outline shrink-0"
                >
                  {appPlan.recommendedAction.label}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Main Long-Form Human-Written Niche Playbook */}
        <section className="lh-section">
          <div className="lh-wrap-narrow">
            <article className="lh-prose">
              <h2>What Does AI Automate on the Backend for {ind.shortName} Companies?</h2>
              <p>
                Rather than paying manual agency retainers for slow upkeep while losing calls to voicemail, our autonomous backend handles five core growth engines continuously across Monmouth County NJ, Palm Beach &amp; North Broward FL, and nationwide:
              </p>
              <ol>
                {ind.aiBackendAutomations.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>

              {ind.sections.map((sec, secIdx) => (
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

                  {secIdx === 0 && (
                    <figure className="my-8 overflow-hidden rounded-lg border border-[#071a2f]/15 bg-[#faf8f4]">
                      <GeoPicture
                        imageKey={enh.midVisualKey}
                        sizes="(max-width: 768px) 100vw, 768px"
                        className="aspect-[16/9] w-full object-cover"
                      />
                      <figcaption className="border-t border-[#071a2f]/10 px-4 py-2.5 font-mono text-xs text-[#33485c]">
                        {enh.midVisualCaption}
                      </figcaption>
                    </figure>
                  )}
                </div>
              ))}

              <h2>What High-Intent &amp; Long-Tail Keywords Drive Qualified {ind.shortName} Calls?</h2>
              <p>
                Instead of chasing broad, overpriced vanity terms, we structure your {ind.shortName.toLowerCase()} pages around commercial head keywords, lower-competition long-tail modifiers, local NJ and FL town signals, and conversational AI Answer Engine queries that searchers type right before booking:
              </p>

              <div className="overflow-x-auto">
                <table>
                  <thead>
                    <tr>
                      <th>Exact Buyer / Owner Search Query</th>
                      <th>Intent &amp; Difficulty Tier</th>
                      <th>How Lion Heart Captures It</th>
                    </tr>
                  </thead>
                  <tbody>
                    {enh.queryRows.map((row) => (
                      <tr key={row.query}>
                        <td>
                          <strong>{row.query}</strong>
                        </td>
                        <td>{row.intentType}</td>
                        <td>{row.capturePlay}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <figure className="my-8 overflow-hidden rounded-lg border border-[#071a2f]/15 bg-[#faf8f4]">
                <GeoPicture
                  imageKey={enh.secondaryVisualKey}
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="aspect-[16/9] w-full object-cover"
                />
                <figcaption className="border-t border-[#071a2f]/10 px-4 py-2.5 font-mono text-xs text-[#33485c]">
                  {enh.secondaryVisualCaption}
                </figcaption>
              </figure>

              <h3>Which {ind.shortName} Sub-Niches &amp; Specialties Can We Scale?</h3>
              <ul>
                {ind.subNiches.map((sub) => (
                  <li key={sub}>{sub}</li>
                ))}
              </ul>

              <h3>What Exact Prompts Do {ind.shortName} Buyers Ask ChatGPT &amp; Google AI Overviews?</h3>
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

              <p>
                Want transparent answers on setup timelines, ownership, or month-to-month pricing before we talk? Review our{' '}
                <Link href="/qa">Q&amp;A Help Center</Link>, inspect our{' '}
                <Link href="/compare">Agency Comparison Matrix</Link>, or explore all 13 builds in our{' '}
                <Link href="/showcase">Verified Client Portfolio</Link>.
              </p>
            </article>

            {/* Matched Services Deployed for This Vertical */}
            {matchedServices.length > 0 && (
              <div className="lh-card-tint mt-12 p-6 sm:p-7">
                <p className="lh-eyebrow">SERVICES DEPLOYED FOR {ind.shortName.toUpperCase()}</p>
                <h2 className="mt-2 text-xl font-bold text-[#071a2f]">
                  Core AI, SEO &amp; Lead Capture Modules for This Vertical
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {matchedServices.map((svc) => (
                    <Link
                      key={svc.slug}
                      href={`/services/${svc.slug}`}
                      className="lh-card lh-card-hover flex min-h-[56px] items-center justify-between gap-3 p-4"
                    >
                      <div>
                        <span className="block font-bold text-[#071a2f]">{svc.title}</span>
                        <span className="block font-mono text-[0.68rem] text-[#7a631f]">
                          {svc.badge}
                        </span>
                      </div>
                      <span aria-hidden="true" className="shrink-0 font-bold text-[#0504aa]">↗</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Matched Verified Client Proof */}
            {matchedShowcases.length > 0 && (
              <div className="mt-12 border-t border-[#071a2f]/10 pt-10">
                <p className="lh-eyebrow">VERIFIED PORTFOLIO PROOF // RELATED CLIENT BUILDS</p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#071a2f]">
                  Live Builds &amp; Turnarounds Relevant to {ind.shortName}
                </h2>
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  {matchedShowcases.map((cs) => (
                    <article key={cs.slug} className="lh-card lh-card-hover overflow-hidden">
                      <Link
                        href={`/showcase/${cs.slug}`}
                        className="block aspect-[16/9] w-full overflow-hidden bg-[#061526]"
                      >
                        <GeoPicture
                          imageKey={cs.imageKey}
                          sizes="(max-width: 768px) 100vw, 380px"
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="p-5">
                        <p className="font-mono text-[0.68rem] font-bold uppercase text-[#7a631f]">
                          {cs.headlineMetric}
                        </p>
                        <h3 className="mt-1 text-base font-bold leading-snug text-[#071a2f]">
                          <Link
                            href={`/showcase/${cs.slug}`}
                            className="inline-flex min-h-[44px] items-center hover:text-[#0504aa]"
                          >
                            {cs.clientName} Case Study →
                          </Link>
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#33485c]">{cs.lead}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {/* Dual-Coast Geo-Circumference Cross-Links */}
            {featuredLocations.length > 0 && (
              <div className="lh-card-tint mt-12 p-6 sm:p-7">
                <p className="lh-eyebrow">GEO-CIRCUMFERENCE INTEGRATION // NJ &amp; SOUTH FLORIDA</p>
                <h2 className="mt-2 text-xl font-bold text-[#071a2f]">
                  {`Top NJ & FL Geo Hubs for ${ind.shortName}`}
                </h2>
                <p className="mt-2 text-sm text-[#3f5368]">
                  We deploy this exact niche AI system across both our 25-mile Atlantic Highlands, NJ (Monmouth, Middlesex, Ocean &amp; Staten Island) and 20-mile Delray Beach, FL (Palm Beach &amp; North Broward) circumferences:
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {featuredLocations.map((loc) => (
                    <Link
                      key={loc.slug}
                      href={`/locations/${loc.slug}`}
                      className="lh-card lh-card-hover flex min-h-[56px] items-center justify-between p-4"
                    >
                      <div>
                        <span className="block font-bold text-[#071a2f]">{loc.name}</span>
                        <span className="block font-mono text-[0.68rem] text-[#7a631f]">
                          {`${loc.distanceFromHQ} • ZIP ${loc.zipCodes[0]}`}
                        </span>
                      </div>
                      <span aria-hidden="true" className="font-bold text-[#0504aa]">↗</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* E-E-A-T Editorial Reviewer & Engineering Attribution */}
            <aside
              aria-label="Editorial Review and Technical Verification"
              className="mt-12 rounded-xl border border-[#071a2f]/14 bg-[#faf8f4] p-6"
            >
              <p className="font-mono text-[0.6875rem] font-bold uppercase tracking-wider text-[#7a631f]">
                E-E-A-T TECHNICAL REVIEW // VERIFIED IN-HOUSE PLAYBOOK
              </p>
              <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="max-w-xl">
                  <p className="text-base font-extrabold text-[#071a2f]">
                    {FOUNDER_PROFILE_CONFIG.name} · {FOUNDER_PROFILE_CONFIG.jobTitle}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#33485c]">
                    Authored and technically verified by Lion Heart Advertising (founded July 18, 2009) across our Atlantic Highlands, NJ and Delray Beach, FL operations. Every recommendation reflects live call-tracking logs, Google Search Console and Bing Webmaster telemetry, and production builds you can inspect directly.
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-3">
                  <Link href="/founder" className="lh-btn-outline">
                    Founder Credentials →
                  </Link>
                  <Link href="/about" className="lh-btn-outline">
                    About Our Agency →
                  </Link>
                </div>
              </div>
            </aside>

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
                      className="lh-card-tint lh-card-hover flex min-h-[56px] items-center justify-between p-5"
                    >
                      <div>
                        <p className="text-base font-bold text-[#071a2f]">{sib.shortName}</p>
                        <p className="mt-1 font-mono text-xs text-[#7a631f]">{sib.avgTicketRange}</p>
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
                      <span className="font-mono text-[0.68rem] font-bold uppercase text-[#7a631f]">
                        {`${post.category} • ${post.readingTime}`}
                      </span>
                      <h3 className="mt-1.5 text-base font-bold leading-snug text-[#071a2f]">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="inline-flex min-h-[44px] items-center hover:text-[#0504aa]"
                        >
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

        {/* Inline 2-Step Contextual Niche Audit Capture */}
        <InlineAuditCapture
          contextLabel={ind.shortName}
          defaultIndustry={ind.name}
          defaultPlan="AI Voice & Map Pack Rescue ($499/mo)"
          sourceTag={`industry-${ind.slug}`}
        />
      </main>
      <SiteFooter />
    </>
  )
}
