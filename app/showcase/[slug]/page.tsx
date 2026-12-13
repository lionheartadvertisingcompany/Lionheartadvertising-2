import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { buildPageMetadata, buildSpeakableSchema, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage } from '@/lib/hero-images'
import { buildArticleAuthorSchema, PRIMARY_EDITORIAL_AUTHOR } from '@/lib/authors'
import { allCaseStudies, caseStudiesBySlug } from '@/lib/case-studies-data'
import { servicesData } from '@/lib/services-data'
import { industriesBySlug } from '@/lib/industries-data'
import { locationsBySlug } from '@/lib/locations-data'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { InlineAuditCapture } from '@/components/inline-audit-capture'
import { InterlinkMesh } from '@/components/interlink-mesh'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return allCaseStudies.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const study = caseStudiesBySlug[slug]
  if (!study) return {}
  const hero = getHeroImage(study.imageKey)
  return buildPageMetadata({
    path: `/showcase/${study.slug}`,
    title: study.metaTitle,
    description: study.metaDesc,
    type: 'article',
    image: hero.publicPath,
    imageAlt: hero.alt,
  })
}

export default async function CaseStudyDetailPage({ params }: PageProps) {
  const { slug } = await params
  const study = caseStudiesBySlug[slug]
  if (!study) notFound()

  const pageUrl = `${SITE_URL}/showcase/${study.slug}`
  const curIdx = allCaseStudies.findIndex((c) => c.slug === study.slug)
  const rotated = [
    ...allCaseStudies.slice(curIdx + 1),
    ...allCaseStudies.slice(0, curIdx),
  ]
  const otherStudies = rotated.slice(0, 3)
  const relatedServices = study.relatedServiceSlugs
    .map((s) => servicesData[s])
    .filter(Boolean)
  const relatedIndustries = study.relatedIndustrySlugs
    .map((s) => industriesBySlug[s])
    .filter(Boolean)
  const relatedLocations = study.relatedLocationSlugs
    .map((s) => locationsBySlug[s])
    .filter(Boolean)

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${pageUrl}#article`,
        mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
        headline: study.h1,
        description: study.metaDesc,
        author: buildArticleAuthorSchema(),
        publisher: { '@id': `${SITE_URL}/#agency` },
        image: { '@id': `${pageUrl}#primaryimage` },
        datePublished: '2026-12-13',
        dateModified: '2026-12-13',
        speakable: buildSpeakableSchema(['h1', '#direct-answer p', '.lh-prose p:first-of-type']),
      },
      buildImageObjectSchema(study.imageKey, pageUrl),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Client Showcase', item: `${SITE_URL}/showcase` },
          { '@type': 'ListItem', position: 3, name: study.clientName, item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: study.faqs.map((f) => ({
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
          imageKey={study.imageKey}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Showcase', href: '/showcase' },
            { label: study.clientName },
          ]}
          eyebrow={study.eyebrow}
          title={study.h1}
          lead={study.lead}
          primaryCta={{ label: 'Request a Free Growth Audit →', href: '/contact?plan=free-audit' }}
          secondaryCta={{ label: 'Back to All Case Studies', href: '/showcase' }}
          riskReversal={`Verified engagement · ${study.locationLabel} · Zero fabricated metrics`}
        />

        {/* Top-30% Direct Answer + Client Identity & Live Site Link */}
        <section id="direct-answer" className="border-b border-[#071a2f]/12 bg-[#faf8f4] py-8 sm:py-10">
          <div className="lh-wrap-narrow">
            <div className="rounded-xl border-l-4 border-[#0504aa] bg-white p-6 shadow-sm sm:p-7">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex-1">
                  <p className="lh-eyebrow">CASE SUMMARY · VERIFIED OUTCOME</p>
                  <h2 className="mt-2 text-xl font-extrabold tracking-tight text-[#071a2f] sm:text-2xl">
                    What Results Did Lion Heart Deliver for {study.clientName}?
                  </h2>
                </div>
                {study.clientLogo && (
                  <div className="flex shrink-0 items-center justify-center rounded-lg border border-[#071a2f]/12 bg-[#faf8f4] p-2.5">
                    <img
                      src={study.clientLogo.src}
                      alt={study.clientLogo.alt}
                      width={study.clientLogo.width}
                      height={study.clientLogo.height}
                      loading="eager"
                      decoding="async"
                      className="h-14 w-auto max-w-[168px] rounded object-contain"
                    />
                  </div>
                )}
              </div>

              <p className="mt-3 text-base leading-relaxed text-[#1c3145]">{study.directAnswer}</p>

              {study.liveUrl && (
                <div className="mt-4 border-t border-[#071a2f]/12 pt-3">
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lh-text-link text-sm"
                  >
                    {study.liveUrlLabel || `Visit Live Site: ${study.liveUrl} ↗`}
                  </a>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Verified Metrics Grid */}
        <section className="lh-section-navy py-10 sm:py-12">
          <div className="lh-wrap">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {study.verifiedMetrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-white/15 bg-white/[0.04] p-5"
                >
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-white/75">
                    {m.label}
                  </p>
                  <p className="mt-1.5 font-mono text-2xl font-extrabold text-[#e8b84b]">
                    {m.value}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-white/80">{m.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Case Breakdown Body */}
        <section className="lh-section">
          <div className="lh-wrap-narrow">
            {study.livePreview && (
              <figure className="mb-10 overflow-hidden rounded-lg border border-[#071a2f]/18 bg-[#faf8f4] shadow-sm">
                <img
                  src={study.livePreview.src}
                  alt={study.livePreview.alt}
                  width={study.livePreview.width}
                  height={study.livePreview.height}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full object-cover"
                />
                <figcaption className="border-t border-[#071a2f]/12 px-4 py-3 font-mono text-xs text-[#33485c]">
                  {study.livePreview.caption}
                </figcaption>
              </figure>
            )}

            <article className="lh-prose">
              {study.sections.map((sec) => (
                <div key={sec.heading}>
                  <h2>{sec.heading}</h2>
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul>
                      {sec.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </article>

            {/* Editorial Attribution */}
            <aside className="mt-10 border-t border-[#071a2f]/18 pt-6">
              <p className="lh-eyebrow">CASE VERIFICATION · E-E-A-T ATTRIBUTION</p>
              <p className="mt-1.5 text-base font-extrabold text-[#071a2f]">
                Documented by {PRIMARY_EDITORIAL_AUTHOR.name} ({PRIMARY_EDITORIAL_AUTHOR.role})
              </p>
              <p className="mt-1.5 text-sm text-[#33485c]">
                All metrics above reflect verified client engagement milestones without padded vanity impressions or fabricated testimonials.
              </p>
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
                <Link href="/founder" className="lh-text-link text-sm">
                  View Founder Track Record →
                </Link>
                <Link href="/tools/seo-vs-ppc-roi-calculator" className="lh-text-link text-sm">
                  Model Your SEO vs. PPC Break-Even →
                </Link>
              </div>
            </aside>

            {/* Related Services, Verticals & Locations */}
            <div className="mt-10 grid gap-6 rounded-xl border border-[#071a2f]/14 bg-[#faf8f4] p-6 sm:grid-cols-2">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a631f]">
                  SERVICES DEPLOYED
                </p>
                <ul className="mt-2 space-y-1">
                  {relatedServices.map((svc) => (
                    <li key={svc.slug}>
                      <Link href={`/services/${svc.slug}`} className="lh-text-link text-sm">
                        {svc.h1} →
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a631f]">
                  RELEVANT MARKETS &amp; VERTICALS
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {relatedIndustries.map((ind) => (
                    <Link key={ind.slug} href={`/industries/${ind.slug}`} className="lh-pill">
                      {ind.shortName}
                    </Link>
                  ))}
                  {relatedLocations.map((loc) => (
                    <Link key={loc.slug} href={`/locations/${loc.slug}`} className="lh-pill">
                      {loc.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* FAQ Accordion */}
            <div className="mt-14 pt-2">
              <p className="lh-eyebrow">CASE STUDY FAQ</p>
              <h2 className="lh-h2">Common Questions on This Engagement</h2>
              <div className="lh-faq-list mt-6">
                {study.faqs.map((faq, idx) => (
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
          contextLabel="Growth & Funnel"
          defaultTown={study.locationLabel}
          defaultPlan="Free 15-Minute Strategy Audit"
          sourceTag={`case-study-${study.slug}`}
          heading="Want Us to Audit Your Search & Conversion Leaks?"
          subcopy="Enter your site below. We will review your local rankings, paid search waste, and lead-capture routing in a plain-English 15-minute teardown."
          ctaLabel="Get My Free Funnel Audit →"
        />

        <InterlinkMesh
          eyebrow="MORE VERIFIED PROOF"
          heading="Inspect Additional Client Turnarounds"
          links={[
            ...otherStudies.map((s) => ({
              href: `/showcase/${s.slug}`,
              tag: s.category,
              title: `${s.clientName}: ${s.headlineMetric}`,
              description: s.lead,
            })),
            {
              href: '/showcase',
              tag: 'Full Portfolio',
              title: 'View Full Client Showcase Portfolio',
              description: 'Filter verified Next.js builds, AI automation, SEO, paid search, and brand launch outcomes.',
            },
          ]}
        />
      </main>
      <SiteFooter />
    </>
  )
}
