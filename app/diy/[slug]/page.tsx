import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { buildPageMetadata, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage } from '@/lib/hero-images'
import { diyData } from '@/lib/diy-data'
import { blogPostsBySlug } from '@/lib/blog-data'
import { allServicesSummary } from '@/lib/services-data'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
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
  const relatedService = allServicesSummary.find((s) => s.slug === guide.relatedServiceSlug)
  const relatedBlogs = guide.relatedBlogSlugs
    .map((s) => blogPostsBySlug[s])
    .filter(Boolean)
  const relatedDiy = guide.relatedDiySlugs
    .map((s) => diyData[s])
    .filter(Boolean)

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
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
      buildImageObjectSchema(guide.heroImageKey, pageUrl),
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
          secondaryCta={{ label: 'Or Have Us Automate It ($499/mo)', href: '/contact' }}
        />

        <section className="lh-section">
          <div className="lh-wrap-narrow">
            <aside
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
              <p>
                Whether you run a growing business in{' '}
                <Link href="/locations/atlantic-highlands-nj">Atlantic Highlands</Link>,{' '}
                <Link href="/locations/middletown-nj">Middletown</Link>,{' '}
                <Link href="/locations/red-bank-nj">Red Bank</Link>,{' '}
                <Link href="/locations/holmdel-hazlet-nj">Holmdel</Link>, or Delray Beach, following the exact workflow and QA verification rules below keeps 100% of account ownership in your hands and eliminates bloated agency markups.
              </p>
            </article>
          </div>
        </section>

        {/* Step-by-Step SOP */}
        <section id="sop-steps" className="lh-section-tint">
          <div className="lh-wrap-narrow">
            <p className="lh-eyebrow">STEP-BY-STEP EXECUTION</p>
            <h2 className="lh-h2">Exact Implementation Workflow</h2>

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
                  <Link href="/contact" className="lh-btn-outline">
                    Or Let Lion Heart Handle Everything
                  </Link>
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
            <h2 className="lh-h2">Related Services, Strategy Articles &amp; DIY Guides</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {relatedService && (
                <Link
                  href={`/services/${relatedService.slug}`}
                  className="lh-card lh-card-hover flex flex-col justify-between border-[#0504aa]/25 p-6"
                >
                  <div>
                    <span className="font-mono text-[0.68rem] font-bold uppercase text-[#ec7834]">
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
                    <span className="font-mono text-[0.68rem] font-bold uppercase text-[#8c742b]">
                      Strategy Blog • {post.readingTime}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-[#071a2f]">{post.title}</h3>
                    <p className="mt-2 text-sm text-[#3f5368]">{post.excerpt}</p>
                  </div>
                  <span className="mt-4 text-sm font-bold text-[#0504aa]">Read Article ↗</span>
                </Link>
              ))}
            </div>

            {relatedDiy.length > 0 && (
              <div className="mt-8 flex flex-wrap items-center gap-2.5">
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
      </main>
      <SiteFooter />
    </>
  )
}
