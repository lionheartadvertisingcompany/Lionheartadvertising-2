import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { buildPageMetadata, buildSpeakableSchema, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage } from '@/lib/hero-images'
import { servicesData, allServicesSummary } from '@/lib/services-data'
import { blogPostsBySlug } from '@/lib/blog-data'
import { locationsBySlug } from '@/lib/locations-data'
import { industriesBySlug } from '@/lib/industries-data'
import { caseStudiesBySlug } from '@/lib/case-studies-data'
import { diyData } from '@/lib/diy-data'
import { getServiceInterlinks } from '@/lib/cross-silo-links'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { GeoPicture } from '@/components/geo-picture'
import { InlineAuditCapture } from '@/components/inline-audit-capture'
import { YouTubeFacade } from '@/components/youtube-facade'
import { buildVideoObjectSchema, getYouTubeVideoForRoute } from '@/lib/youtube-videos'
import { ServiceCalculator } from './calculator'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const service = servicesData[slug]
  if (!service) return {}

  const hero = getHeroImage(service.heroImageKey)
  return buildPageMetadata({
    path: `/services/${slug}`,
    title: service.metaTitle,
    description: service.metaDesc,
    image: hero.publicPath,
    imageAlt: hero.alt,
  })
}

export default async function ServiceDetailsPage({ params }: PageProps) {
  const { slug } = await params
  const service = servicesData[slug]
  if (!service) {
    notFound()
  }

  const pageUrl = `${SITE_URL}/services/${slug}`
  const hero = getHeroImage(service.heroImageKey)
  const svcLinks = getServiceInterlinks(slug)
  const pageVideo = getYouTubeVideoForRoute(`/services/${slug}`)
  const relatedBlogs = service.relatedBlogSlugs
    .map((s) => blogPostsBySlug[s])
    .filter(Boolean)
  const relatedServices = service.relatedServiceSlugs
    .map((s) => allServicesSummary.find((item) => item.slug === s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
  const relatedLocations = service.relatedLocationSlugs
    .map((s) => locationsBySlug[s])
    .filter(Boolean)
  const relatedDiy = service.relatedDiySlugs
    .map((s) => diyData[s])
    .filter(Boolean)
  const relatedIndustries = svcLinks.industrySlugs
    .map((s) => industriesBySlug[s])
    .filter(Boolean)
  const relatedShowcases = svcLinks.showcaseSlugs
    .map((s) => caseStudiesBySlug[s])
    .filter(Boolean)

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: service.h1,
        description: service.metaDesc,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${pageUrl}#service` },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        ...(pageVideo ? { video: { '@id': `${pageUrl}#video` } } : {}),
        speakable: buildSpeakableSchema(['h1', '#direct-answer p', '.lh-prose p:first-of-type']),
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: service.h1,
        description: service.metaDesc,
        url: pageUrl,
        image: { '@id': `${pageUrl}#primaryimage` },
        provider: { '@id': `${SITE_URL}/#agency` },
        areaServed: [
          { '@type': 'AdministrativeArea', name: 'Monmouth County, NJ' },
          { '@type': 'City', name: 'Atlantic Highlands, NJ' },
          { '@type': 'City', name: 'Delray Beach, FL' },
        ],
        offers: {
          '@type': 'Offer',
          name: `${service.h1} - Lion Heart Advertising`,
          price: '499.00',
          priceCurrency: 'USD',
          url: pageUrl,
        },
      },
      buildImageObjectSchema(service.heroImageKey, pageUrl, '#primaryimage'),
      buildImageObjectSchema(svcLinks.midVisualKey, pageUrl, '#editorial-visual-1'),
      ...(pageVideo ? [buildVideoObjectSchema(pageVideo, pageUrl)] : []),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
          { '@type': 'ListItem', position: 3, name: service.h1, item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: service.faqs.map((f) => ({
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
          imageKey={service.heroImageKey}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/services' },
            { label: service.h1 },
          ]}
          eyebrow={`${service.tagline} • ${service.startingPrice}`}
          title={service.h1}
          lead={service.lead}
          metaLine={`Geo Hub: ${hero.geo.city}, ${hero.geo.state} (${hero.geo.zip}) • Month-to-Month • 100% Asset Ownership`}
          primaryCta={{ label: 'Get My Free 15-Min Audit ↓', href: '#inline-audit' }}
          secondaryCta={{ label: 'Call (732) 757-4841', href: 'tel:7327574841', isTel: true }}
          riskReversal="Free 15-min live audit · Live in 5 business days · Month-to-month, zero lock-in · 100% ownership"
          quickProof={[
            { value: service.startingPrice, label: 'Transparent month-to-month' },
            { value: '100/100 CWV', label: 'Google, Bing & AI-ready stack' },
            { value: '100% Owned', label: 'Your domain, code & data' },
          ]}
        />

        {/* Editorial Deep-Dive & AEO Direct Answer */}
        <section className="lh-section">
          <div className="lh-wrap-narrow">
            <aside
              id="direct-answer"
              aria-label="Service Direct Answer Summary"
              className="mb-10 rounded-2xl border-l-4 border-[#0504aa] bg-[#f5f7fb] p-6"
            >
              <p className="lh-eyebrow">DIRECT ANSWER // EXECUTIVE OVERVIEW</p>
              <p className="mt-2 text-base font-medium leading-relaxed text-[#071a2f]">
                {service.directAnswer}
              </p>
            </aside>

            <article className="lh-prose">
              <h2>How Do We Engineer {service.h1} for Measurable Profit?</h2>
              {service.paragraphs.map((p, idx) => (
                <div key={idx}>
                  <p>{p}</p>
                  {idx === 0 && (
                    <figure className="my-8 overflow-hidden rounded-lg border border-[#071a2f]/15 bg-[#faf8f4]">
                      <GeoPicture
                        imageKey={svcLinks.midVisualKey}
                        sizes="(max-width: 768px) 100vw, 768px"
                        className="aspect-[16/9] w-full object-cover"
                      />
                      <figcaption className="border-t border-[#071a2f]/10 px-4 py-2.5 font-mono text-xs text-[#33485c]">
                        {svcLinks.midVisualCaption}
                      </figcaption>
                    </figure>
                  )}
                </div>
              ))}

              <h3>What High-Intent Queries &amp; AI Prompts Does This Stack Target?</h3>
              <p>
                Every {service.h1.toLowerCase()} engagement aligns directly with commercial head keywords, lower-competition long-tail searches, and conversational buyer questions across Google Search, Bing, ChatGPT, and Perplexity:
              </p>
              <div className="overflow-x-auto">
                <table>
                  <thead>
                    <tr>
                      <th>Target Searcher Query</th>
                      <th>Intent Tier</th>
                      <th>Execution Deliverable</th>
                    </tr>
                  </thead>
                  <tbody>
                    {svcLinks.searchQueries.map((row) => (
                      <tr key={row.query}>
                        <td>
                          <strong>{row.query}</strong>
                        </td>
                        <td>{row.intent}</td>
                        <td>{row.deliverable}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h3>What Makes Lion Heart&apos;s {service.h1} Different From Legacy NJ &amp; FL Agencies?</h3>
              <ul>
                <li>
                  <strong>Built Simultaneously for Google, Bing &amp; AI Answer Engines:</strong> Every page and campaign reinforces clean semantic HTML5, high text-to-HTML ratios, validated Schema.org entity graphs, and authentic human-voiced copy cited by ChatGPT, Perplexity, and Google AI Overviews.
                </li>
                <li>
                  <strong>Connected Directly to 24/7 Live Call Capture:</strong> Pair {service.h1.toLowerCase()} with our{' '}
                  <Link href="/services/ai-voice-receptionist">24/7 Bilingual AI Voice Receptionist &amp; 60-Second SMS Rescue</Link> so high-intent local inquiries book onto your calendar instead of disappearing into voicemail.
                </li>
                <li>
                  <strong>Hyper-Local Monmouth County &amp; South Florida Reach:</strong> Headquartered at 66 West Washington Ave in Atlantic Highlands, NJ 07716 with our Delray Beach, FL hub, we tie every scope strictly to Cost Per Lead and closed revenue: month-to-month with zero lock-in. See transparent answers inside our{' '}
                  <Link href="/qa">Q&amp;A Help Center</Link>.
                </li>
              </ul>

              <h3>How Does Lion Heart Verify {service.h1} Performance Before &amp; After Launch?</h3>
              <p>
                Every deliverable passes a four-pillar verification loop prior to deployment: clean Next.js or static HTML compilation with zero TypeScript errors, validated JSON-LD entity graphs and XML image sitemap parity across Google Search Console and Bing Webmaster Tools, strict WCAG 2.1 AA contrast and 44px+ mobile tap-target compliance, and direct call/form attribution tied to Cost Per Lead. You keep 100% administrative ownership of every domain, codebase, ad account, and analytics property from day one.
              </p>

              <blockquote>
                <strong>Ready for Straight Numbers?</strong> Call our Atlantic Highlands team directly at{' '}
                <a href="tel:7327574841">(732) 757-4841</a>, run our{' '}
                <Link href="/#ai-audit">Free Live Domain AI Audit Scanner</Link>, or request a custom{' '}
                <Link href="/contact">{service.h1} ROI roadmap</Link>.
              </blockquote>
            </article>

            {pageVideo && <YouTubeFacade video={pageVideo} headingLevel="h2" />}
          </div>
        </section>

        {/* 6 Granular Sub-Services Modules */}
        <section className="lh-section-tint">
          <div className="lh-wrap">
            <div className="max-w-2xl">
              <p className="lh-eyebrow">DELIVERABLES &amp; EXECUTION MODULES</p>
              <h2 className="lh-h2">What Is Included in Our {service.h1} Stack</h2>
              <p className="mt-2.5 text-base text-[#3f5368]">
                Every module below is built cleanly under your company&apos;s direct ownership and verified against Webmaster Tools, Semrush, and Ahrefs standards.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {service.subServices.map((sub) => (
                <div key={sub.title} className="lh-card lh-card-hover p-6">
                  <span className="font-mono text-[0.68rem] font-bold uppercase tracking-wider text-[#c24e10]">
                    {sub.badge}
                  </span>
                  <h3 className="mt-2.5 text-lg font-bold tracking-tight text-[#071a2f]">
                    {sub.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3f5368]">
                    {sub.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive ROI & Scope Tool */}
        <section className="lh-section">
          <div className="lh-wrap-narrow">
            <div className="mb-8 text-center">
              <p className="lh-eyebrow">INTERACTIVE DIAGNOSTIC</p>
              <h2 className="lh-h2">Estimate Your {service.h1} ROI</h2>
            </div>
            <ServiceCalculator slug={slug} />

            {/* Verified Portfolio Proof & Industries Using This Stack */}
            {relatedShowcases.length > 0 && (
              <div className="mt-14 border-t border-[#071a2f]/10 pt-10">
                <p className="lh-eyebrow">VERIFIED PORTFOLIO PROOF // LIVE CLIENT BUILDS</p>
                <h2 className="lh-h2">Real Client Builds Deploying This Service</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#33485c]">
                  Every metric below comes straight from verified client repositories, PageSpeed diagnostics, Google Business Profile approvals, or live ad accounts with zero fabricated claims.
                </p>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {relatedShowcases.slice(0, 2).map((cs) => {
                    const csImg = getHeroImage(cs.imageKey)
                    return (
                      <article key={cs.slug} className="lh-card lh-card-hover overflow-hidden">
                        <Link
                          href={`/showcase/${cs.slug}`}
                          className="block aspect-[16/9] w-full overflow-hidden bg-[#061526]"
                        >
                          <img
                            src={csImg.smallWebpPath}
                            alt={csImg.alt}
                            width={640}
                            height={360}
                            loading="lazy"
                            decoding="async"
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
                    )
                  })}
                </div>
                {relatedShowcases.length > 2 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {relatedShowcases.slice(2).map((cs) => (
                      <Link
                        key={cs.slug}
                        href={`/showcase/${cs.slug}`}
                        className="lh-pill hover:border-[#0504aa] hover:text-[#0504aa]"
                      >
                        {cs.clientName}: {cs.headlineMetric} →
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Native Accessible FAQ Accordion */}
            <div className="mt-16 border-t border-[#071a2f]/10 pt-12">
              <p className="lh-eyebrow">FREQUENTLY ASKED QUESTIONS // AEO</p>
              <h2 className="lh-h2">Common Questions About {service.h1}</h2>
              <div className="lh-faq-list mt-6">
                {service.faqs.map((faq, idx) => (
                  <details key={faq.question} className="lh-faq" open={idx === 0}>
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Hub-and-Spoke Interlinking: Matching Blog Posts + Complementary Services + Industries + NJ Locations + DIY */}
        <section className="lh-section-tint">
          <div className="lh-wrap">
            <p className="lh-eyebrow">CONNECTED TOPIC CLUSTER // HUB &amp; SPOKE RESOURCES</p>
            <h2 className="lh-h2">Strategy Guides, Verticals &amp; Related Growth Channels</h2>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {relatedBlogs.map((post) => {
                const postImg = getHeroImage(post.imageKey)
                return (
                  <article key={post.slug} className="lh-card lh-card-hover overflow-hidden">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="block aspect-[16/9] w-full overflow-hidden bg-[#061526]"
                    >
                      <img
                        src={postImg.smallWebpPath}
                        alt={postImg.alt}
                        width={640}
                        height={360}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </Link>
                    <div className="p-5">
                      <span className="font-mono text-[0.68rem] font-bold uppercase text-[#7a631f]">
                        Blog Guide • {post.readingTime}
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
                )
              })}
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className="lh-card p-6">
                <p className="lh-eyebrow">COMPLEMENTARY SERVICES &amp; TOP VERTICALS</p>
                <ul className="mt-3 space-y-1">
                  {relatedServices.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className="inline-flex min-h-[44px] items-center text-sm font-bold text-[#0504aa] hover:text-[#c24e10]"
                      >
                        {s.title} ({s.badge}) →
                      </Link>
                    </li>
                  ))}
                </ul>
                {relatedIndustries.length > 0 && (
                  <div className="mt-4 border-t border-[#071a2f]/10 pt-4">
                    <p className="font-mono text-[0.68rem] font-bold uppercase tracking-wider text-[#7a631f]">
                      Top Service Industries Using This Stack
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {relatedIndustries.map((ind) => (
                        <Link
                          key={ind.slug}
                          href={`/industries/${ind.slug}`}
                          className="lh-pill hover:border-[#0504aa] hover:text-[#0504aa]"
                        >
                          {ind.shortName}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="lh-card p-6">
                <p className="lh-eyebrow">NJ &amp; FL SERVICE AREAS &amp; FREE DIY BLUEPRINTS</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {relatedLocations.map((loc) => (
                    <Link
                      key={loc.slug}
                      href={`/locations/${loc.slug}`}
                      className="lh-pill hover:border-[#0504aa] hover:text-[#0504aa]"
                    >
                      {loc.name}
                    </Link>
                  ))}
                  {relatedDiy.map((d) => (
                    <Link
                      key={d.slug}
                      href={`/diy/${d.slug}`}
                      className="lh-pill hover:border-[#c24e10] hover:text-[#c24e10]"
                    >
                      DIY: {d.h1.replace(/^How to /i, '')}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Below-the-Fold Contextual 2-Step Lead Capture */}
        <InlineAuditCapture
          contextLabel={service.h1}
          defaultPlan={`${service.h1} (${service.startingPrice})`}
          sourceTag={`service-${slug}`}
          heading={`Get a Custom ${service.h1} Teardown for Your Site`}
          subcopy="Enter your website below. We will audit your local visibility, technical speed, and missed-call leaks in a 15-minute plain-English roadmap."
          ctaLabel="Get My Free Service Audit →"
        />
      </main>
      <SiteFooter />
    </>
  )
}
