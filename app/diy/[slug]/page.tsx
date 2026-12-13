import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { buildPageMetadata, buildSpeakableSchema, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage } from '@/lib/hero-images'
import { diyData } from '@/lib/diy-data'
import { blogPostsBySlug } from '@/lib/blog-data'
import { allServicesSummary } from '@/lib/services-data'
import { industriesBySlug } from '@/lib/industries-data'
import { caseStudiesBySlug } from '@/lib/case-studies-data'
import { getDiyEnhancement } from '@/lib/cross-silo-links'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { GeoPicture } from '@/components/geo-picture'
import { InlineAuditCapture } from '@/components/inline-audit-capture'
import { DiyChecklist } from './checklist'
import { ArrowUpRight } from 'lucide-react'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return Object.keys(diyData).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const guide = diyData[slug]
  if (!guide) return {}

  const hero = getHeroImage(guide.heroImageKey)
  return buildPageMetadata({
    path: `/diy/${slug}`,
    title: guide.metaTitle,
    description: guide.metaDesc,
    type: 'article',
    image: hero.publicPath,
    imageAlt: hero.alt,
  })
}

export default async function DiyDetailsPage({ params }: PageProps) {
  const { slug } = await params
  const guide = diyData[slug]
  if (!guide) {
    notFound()
  }

  const pageUrl = `${SITE_URL}/diy/${slug}`
  const hero = getHeroImage(guide.heroImageKey)
  const diyEnh = getDiyEnhancement(slug)
  const relatedService = allServicesSummary.find((s) => s.slug === guide.relatedServiceSlug)
  const relatedBlogs = guide.relatedBlogSlugs
    .map((s) => blogPostsBySlug[s])
    .filter(Boolean)
  const relatedDiy = guide.relatedDiySlugs
    .map((s) => diyData[s])
    .filter(Boolean)
  const relatedIndustries = diyEnh.industrySlugs
    .map((s) => industriesBySlug[s])
    .filter(Boolean)
  const relatedShowcases = diyEnh.showcaseSlugs
    .map((s) => caseStudiesBySlug[s])
    .filter(Boolean)

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: guide.h1,
        description: guide.metaDesc,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        speakable: buildSpeakableSchema(['h1', '#direct-answer p', '.lh-prose p:first-of-type']),
      },
      {
        '@type': 'HowTo',
        '@id': `${pageUrl}#howto`,
        name: guide.h1,
        description: guide.metaDesc,
        image: { '@id': `${pageUrl}#primaryimage` },
        step: guide.steps.map((s, idx) => ({
          '@type': 'HowToStep',
          position: idx + 1,
          name: s.title,
          text: s.description,
        })),
      },
      buildImageObjectSchema(guide.heroImageKey, pageUrl, '#primaryimage'),
      buildImageObjectSchema(diyEnh.midVisualKey, pageUrl, '#editorial-visual-1'),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'DIY Guides', item: `${SITE_URL}/diy` },
          { '@type': 'ListItem', position: 3, name: guide.h1, item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: guide.faqs.map((f) => ({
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
          imageKey={guide.heroImageKey}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'DIY Guides', href: '/diy' },
            { label: guide.h1 },
          ]}
          eyebrow={guide.tagline}
          title={guide.h1}
          lead={guide.lead}
          metaLine={`Geo-Optimized Blueprint • ${hero.geo.city}, ${hero.geo.state} (${hero.geo.zip}) • Updated Dec 2026`}
          primaryCta={{ label: 'Jump to Step-by-Step SOP ↓', href: '#sop-steps' }}
          secondaryCta={{ label: 'Or Have Us Automate It ($499/mo)', href: '#inline-audit' }}
          riskReversal="100% Free DIY SOP · Zero email gate · Verified against Google, Bing, Semrush & Ahrefs"
          quickProof={[
            { value: `${guide.steps.length} SOP Steps`, label: 'Plain-English execution order' },
            { value: `${guide.checklist.length} QA Checks`, label: 'Interactive sign-off list' },
            { value: '100% Owned', label: 'Keep every login & asset' },
          ]}
        />

        <section className="lh-section">
          <div className="lh-wrap-narrow">
            <aside
              id="direct-answer"
              aria-label="Direct Answer Blueprint Summary"
              className="mb-10 rounded-2xl border-l-4 border-[#0504aa] bg-[#f5f7fb] p-6"
            >
              <p className="lh-eyebrow">DIRECT ANSWER // QUICK SUMMARY</p>
              <p className="mt-2 text-base font-medium leading-relaxed text-[#071a2f]">
                {guide.directAnswer}
              </p>
            </aside>

            <article className="lh-prose">
              <h2>{guide.burnTitle}</h2>
              {guide.burnParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}

              <figure className="my-8 overflow-hidden rounded-lg border border-[#071a2f]/15 bg-[#faf8f4]">
                <GeoPicture
                  imageKey={diyEnh.midVisualKey}
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="aspect-[16/9] w-full object-cover"
                />
                <figcaption className="border-t border-[#071a2f]/10 px-4 py-2.5 font-mono text-xs text-[#33485c]">
                  {diyEnh.midVisualCaption}
                </figcaption>
              </figure>

              <h3>How Does This Blueprint Pass Google, Bing, Semrush &amp; AI Search Checks?</h3>
              <p>
                Whether you operate in{' '}
                <Link href="/locations/atlantic-highlands-nj">Atlantic Highlands</Link>,{' '}
                <Link href="/locations/middletown-nj">Middletown</Link>,{' '}
                <Link href="/locations/red-bank-nj">Red Bank</Link>,{' '}
                <Link href="/locations/holmdel-hazlet-nj">Holmdel</Link>, or{' '}
                <Link href="/locations/delray-beach-fl">Delray Beach, FL</Link>, modern crawlers verify execution consistency across Google Search Console, Bing Webmaster Tools, Semrush, Ahrefs, and AI retrieval engines like ChatGPT Search and Perplexity. Following every step and verification gate below ensures clean account ownership, eliminates wasteful agency markups, and prevents technical regressions that quietly suppress local Map Pack rankings. Have questions about how DIY compares against done-for-you automation? Check our{' '}
                <Link href="/qa">Q&amp;A Help Center</Link>.
              </p>
              <p>
                Before starting any step below, document your current baseline across Google Business Profile impressions, top local keyword positions, mobile PageSpeed Insights score, and weekly missed-call counts. Recording a five-minute baseline lets you verify measurable improvement within thirty days and hold any internal team member or external freelancer strictly accountable to real leads and phone calls rather than vague activity reports.
              </p>
            </article>
          </div>
        </section>

        {/* Step-by-Step SOP */}
        <section id="sop-steps" className="lh-section-tint">
          <div className="lh-wrap-narrow">
            <p className="lh-eyebrow">STEP-BY-STEP EXECUTION</p>
            <h2 className="lh-h2">What Is the Exact Implementation Workflow?</h2>

            <ol className="mt-8 space-y-5">
              {guide.steps.map((step, idx) => (
                <li key={step.title} className="lh-card flex gap-5 p-6">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#071a2f] font-mono text-sm font-bold text-[#dd9933]">
                    {step.number || `0${idx + 1}`}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-[#071a2f]">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#3f5368]">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            {guide.legiitLink && (
              <div className="mt-10 rounded-2xl border-2 border-[#0504aa]/25 bg-white p-7 shadow-sm">
                <p className="lh-eyebrow">OPTIONAL DIRECT DELEGATION</p>
                <h3 className="mt-2 text-xl font-bold text-[#071a2f]">
                  {guide.legiitTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3f5368]">
                  {guide.legiitDesc}
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={guide.legiitLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lh-btn-navy"
                  >
                    Browse Vetted Freelancers on Legiit
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                  <a href="#inline-audit" className="lh-btn-outline">
                    Or Let Lion Heart Handle Everything ↓
                  </a>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Interactive QA Checklist */}
        <section className="lh-section">
          <div className="lh-wrap-narrow">
            <p className="lh-eyebrow">QUALITY ASSURANCE // BEFORE YOU APPROVE</p>
            <h2 className="lh-h2">Interactive Vetting &amp; QA Checklist</h2>
            <p className="mt-2.5 text-sm text-[#3f5368]">
              Check off every item below before marking any freelance gig or internal setup complete.
            </p>
            <div className="mt-6">
              <DiyChecklist items={guide.checklist} />
            </div>

            {/* Visible Semantic FAQ Accordion */}
            <div className="mt-16 border-t border-[#071a2f]/10 pt-12">
              <p className="lh-eyebrow">FREQUENTLY ASKED QUESTIONS // AEO</p>
              <h2 className="lh-h2">Common Questions About This Blueprint</h2>
              <div className="lh-faq-list mt-6">
                {guide.faqs.map((faq, idx) => (
                  <details key={faq.question} className="lh-faq" open={idx === 0}>
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Hub-and-Spoke Interlinking Mesh */}
        <section className="lh-section-tint">
          <div className="lh-wrap">
            <p className="lh-eyebrow">NEXT STEPS // CONNECTED RESOURCES</p>
            <h2 className="lh-h2">Related Services, Verified Case Studies &amp; DIY Guides</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {relatedService && (
                <Link
                  href={`/services/${relatedService.slug}`}
                  className="lh-card lh-card-hover flex flex-col justify-between border-[#0504aa]/25 p-6"
                >
                  <div>
                    <span className="font-mono text-[0.68rem] font-bold uppercase text-[#c24e10]">
                      Done-For-You Service
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-[#071a2f]">
                      {relatedService.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#3f5368]">{relatedService.description}</p>
                  </div>
                  <span className="mt-4 text-sm font-bold text-[#0504aa]">Explore Service ↗</span>
                </Link>
              )}

              {relatedBlogs.slice(0, 2).map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="lh-card lh-card-hover flex flex-col justify-between p-6"
                >
                  <div>
                    <span className="font-mono text-[0.68rem] font-bold uppercase text-[#7a631f]">
                      Strategy Blog • {post.readingTime}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-[#071a2f]">{post.title}</h3>
                    <p className="mt-2 text-sm text-[#3f5368]">{post.excerpt}</p>
                  </div>
                  <span className="mt-4 text-sm font-bold text-[#0504aa]">Read Article ↗</span>
                </Link>
              ))}
            </div>

            {(relatedShowcases.length > 0 || relatedIndustries.length > 0) && (
              <div className="mt-8 flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#3f5368]">
                  See It Live:
                </span>
                {relatedShowcases.map((cs) => (
                  <Link
                    key={cs.slug}
                    href={`/showcase/${cs.slug}`}
                    className="lh-pill hover:border-[#0504aa] hover:text-[#0504aa]"
                  >
                    {cs.clientName} ({cs.headlineMetric}) →
                  </Link>
                ))}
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
            )}

            {relatedDiy.length > 0 && (
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#3f5368]">
                  More DIY Blueprints:
                </span>
                {relatedDiy.map((d) => (
                  <Link
                    key={d.slug}
                    href={`/diy/${d.slug}`}
                    className="lh-pill hover:border-[#0504aa] hover:text-[#0504aa]"
                  >
                    {d.h1} →
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Below-the-Fold 2-Step Lead Capture */}
        <InlineAuditCapture
          contextLabel={guide.h1.replace(/^How to /i, '')}
          defaultPlan="Free 15-Minute Strategy Audit"
          sourceTag={`diy-${slug}`}
          heading="Rather Have Our Engineers Execute This Blueprint For You?"
          subcopy="Enter your site below. We will inspect your current setup and show you the fastest path to 100/100 technical health and local Map Pack growth."
          ctaLabel="Request My Free Site Audit →"
        />
      </main>
      <SiteFooter />
    </>
  )
}
