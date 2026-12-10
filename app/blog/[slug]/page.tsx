import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { buildPageMetadata, buildSpeakableSchema, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage } from '@/lib/hero-images'
import { allBlogPosts, blogPostsBySlug } from '@/lib/blog-data'
import { locationsBySlug } from '@/lib/locations-data'
import { diyData } from '@/lib/diy-data'
import { buildArticleAuthorSchema, PRIMARY_EDITORIAL_AUTHOR } from '@/lib/authors'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { GeoPicture } from '@/components/geo-picture'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return allBlogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = blogPostsBySlug[slug]
  if (!post) return {}

  const hero = getHeroImage(post.imageKey)
  return buildPageMetadata({
    path: `/blog/${post.slug}`,
    title: post.metaTitle,
    description: post.metaDesc,
    type: 'article',
    image: hero.publicPath,
    imageAlt: hero.alt,
  })
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = blogPostsBySlug[slug]
  if (!post) {
    notFound()
  }

  const pageUrl = `${SITE_URL}/blog/${post.slug}`
  const hero = getHeroImage(post.imageKey)
  const relatedPosts = post.relatedBlogSlugs
    .map((s) => blogPostsBySlug[s])
    .filter(Boolean)
  const relatedLocations = post.relatedLocationSlugs
    .map((s) => locationsBySlug[s])
    .filter(Boolean)
  const relatedDiy = diyData[post.relatedDiySlug]

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${pageUrl}#article`,
        mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
        headline: post.title,
        description: post.metaDesc,
        articleSection: post.category,
        datePublished: post.datePublished,
        dateModified: '2026-12-09',
        inLanguage: 'en-US',
        image: { '@id': `${pageUrl}#primaryimage` },
        author: buildArticleAuthorSchema(),
        publisher: { '@id': `${SITE_URL}/#agency` },
        about: {
          '@type': 'Service',
          name: post.serviceLabel,
          url: `${SITE_URL}/services/${post.serviceSlug}`,
        },
        speakable: buildSpeakableSchema(['h1', 'aside p', '.lh-prose p:first-of-type']),
      },
      buildImageObjectSchema(post.imageKey, pageUrl),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Strategy Blog', item: `${SITE_URL}/blog` },
          { '@type': 'ListItem', position: 3, name: post.title, item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: post.faqs.map((faq) => ({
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
          imageKey={post.imageKey}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Blog', href: '/blog' },
            { label: post.category },
          ]}
          eyebrow={`${post.category} // ${post.readingTime}`}
          title={post.title}
          lead={post.excerpt}
          metaLine={`Published ${post.dateDisplay} • ${post.author} • Geo Hub: ${hero.geo.city}, ${hero.geo.state} (${hero.geo.zip})`}
          primaryCta={{
            label: `Explore ${post.serviceLabel} ↗`,
            href: `/services/${post.serviceSlug}`,
          }}
          secondaryCta={{ label: 'Run Free AI Audit', href: '/#ai-audit' }}
        />

        <section className="lh-section">
          <div className="lh-wrap-narrow">
            {/* AEO Direct Answer Extractable Block */}
            <aside
              aria-label="Executive Direct Answer"
              className="mb-10 rounded-2xl border-l-4 border-[#0504aa] bg-[#f5f7fb] p-6 sm:p-7"
            >
              <p className="lh-eyebrow">DIRECT ANSWER // KEY TAKEAWAY</p>
              <p className="mt-2.5 text-base font-medium leading-relaxed text-[#071a2f]">
                {post.directAnswer}
              </p>
            </aside>

            <article className="lh-prose">
              {post.sections.map((section) => (
                <div key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                  {section.bullets && section.bullets.length > 0 && (
                    <ul>
                      {section.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                  {section.table && (
                    <div className="overflow-x-auto">
                      <table>
                        <thead>
                          <tr>
                            {section.table.headers.map((h) => (
                              <th key={h}>{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td key={cIdx}>{cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  {section.callout && <blockquote>{section.callout}</blockquote>}
                </div>
              ))}
            </article>

            {/* E-E-A-T Editorial Attribution & Verification Card */}
            <aside
              aria-label="Editorial Authorship and Technical Review"
              className="mt-12 rounded-2xl border border-[#071a2f]/12 bg-white p-6 shadow-sm"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="font-mono text-[0.68rem] font-bold uppercase tracking-wider text-[#8c742b]">
                    E-E-A-T EDITORIAL VERIFICATION // UPDATED DEC 2026
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-[#071a2f]">
                    {PRIMARY_EDITORIAL_AUTHOR.name}
                  </p>
                  <p className="text-xs font-semibold text-[#0504aa]">
                    {PRIMARY_EDITORIAL_AUTHOR.role} · {PRIMARY_EDITORIAL_AUTHOR.credentials}
                  </p>
                </div>
                <Link
                  href="/agency"
                  className="inline-flex min-h-[40px] shrink-0 items-center rounded-full border border-[#071a2f]/15 px-4 py-1.5 text-xs font-bold text-[#071a2f] hover:border-[#0504aa] hover:text-[#0504aa]"
                >
                  About Our Team →
                </Link>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#3f5368]">
                {PRIMARY_EDITORIAL_AUTHOR.bio}
              </p>
            </aside>

            {/* Hub-and-Spoke Contextual Service & Territory Bridge */}
            <div className="mt-14 rounded-2xl border border-[#0504aa]/20 bg-[#f5f7fb] p-6 sm:p-8">
              <p className="lh-eyebrow">APPLY THIS PLAYBOOK TO YOUR BUSINESS</p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#071a2f]">
                Related Lion Heart Services &amp; Monmouth County Resources
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#3f5368]">
                Want our Atlantic Highlands, NJ and Delray Beach, FL engineers to deploy this system cleanly month-to-month starting at $499 to $995/mo? Inspect the exact connected service hubs, DIY SOPs, and local area guides below:
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <Link
                  href={`/services/${post.serviceSlug}`}
                  className="lh-card lh-card-hover p-4"
                >
                  <span className="font-mono text-[0.68rem] font-bold uppercase text-[#8c742b]">
                    Primary Service Hub
                  </span>
                  <span className="mt-1 block text-base font-bold text-[#0504aa]">
                    {post.serviceLabel} ↗
                  </span>
                </Link>

                <Link
                  href={`/services/${post.secondaryServiceSlug}`}
                  className="lh-card lh-card-hover p-4"
                >
                  <span className="font-mono text-[0.68rem] font-bold uppercase text-[#8c742b]">
                    Complementary Channel
                  </span>
                  <span className="mt-1 block text-base font-bold text-[#0504aa]">
                    {post.secondaryServiceLabel} ↗
                  </span>
                </Link>

                {relatedDiy && (
                  <Link
                    href={`/diy/${relatedDiy.slug}`}
                    className="lh-card lh-card-hover p-4 sm:col-span-2"
                  >
                    <span className="font-mono text-[0.68rem] font-bold uppercase text-[#ec7834]">
                      Free DIY Outsourcing SOP
                    </span>
                    <span className="mt-1 block text-base font-bold text-[#071a2f]">
                      {relatedDiy.h1} →
                    </span>
                  </Link>
                )}
              </div>

              {relatedLocations.length > 0 && (
                <div className="mt-5 border-t border-[#071a2f]/10 pt-4">
                  <p className="font-mono text-[0.68rem] font-bold uppercase tracking-wider text-[#3f5368]">
                    Featured NJ Geo-Circumference Guides:
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {relatedLocations.map((loc) => (
                      <Link
                        key={loc.slug}
                        href={`/locations/${loc.slug}`}
                        className="lh-pill hover:border-[#0504aa] hover:text-[#0504aa]"
                      >
                        {loc.name} ({loc.zipCodes[0]})
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Visible Semantic FAQ Accordion */}
            <div className="mt-14 border-t border-[#071a2f]/10 pt-12">
              <p className="lh-eyebrow">FREQUENTLY ASKED QUESTIONS // AEO</p>
              <h2 className="lh-h2">Common Questions on This Topic</h2>
              <div className="lh-faq-list mt-6">
                {post.faqs.map((faq, idx) => (
                  <details key={faq.question} className="lh-faq" open={idx === 0}>
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Related Blog Spoke Cluster */}
        {relatedPosts.length > 0 && (
          <section className="lh-section-tint">
            <div className="lh-wrap">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="lh-eyebrow">KEEP READING // CONNECTED TOPIC CLUSTER</p>
                  <h2 className="lh-h2">Related Strategy Guides</h2>
                </div>
                <Link href="/blog" className="text-sm font-bold text-[#0504aa] hover:underline">
                  View All 20 Guides →
                </Link>
              </div>

              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {relatedPosts.map((rel) => (
                  <article
                    key={rel.slug}
                    className="lh-card lh-card-hover flex flex-col overflow-hidden"
                  >
                    <Link
                      href={`/blog/${rel.slug}`}
                      className="block aspect-[16/9] w-full overflow-hidden bg-[#061526]"
                    >
                      <GeoPicture
                        imageKey={rel.imageKey}
                        sizes="(max-width: 768px) 100vw, 380px"
                        className="h-full w-full object-cover"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <span className="font-mono text-[0.68rem] font-bold uppercase text-[#8c742b]">
                          {rel.category}
                        </span>
                        <h3 className="mt-2 text-base font-bold leading-snug text-[#071a2f]">
                          <Link href={`/blog/${rel.slug}`} className="hover:text-[#0504aa]">
                            {rel.title}
                          </Link>
                        </h3>
                      </div>
                      <Link
                        href={`/blog/${rel.slug}`}
                        className="mt-4 text-xs font-bold text-[#ec7834] hover:underline"
                      >
                        Read Guide ({rel.readingTime}) →
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Conversion CTA */}
        <section className="lh-section-navy">
          <div className="lh-wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="lh-eyebrow-gold">
                66 WEST WASHINGTON AVE, ATLANTIC HIGHLANDS, NJ 07716 • DELRAY BEACH, FL
              </p>
              <h2 className="lh-h2-light">
                Want Us to Build &amp; Automate This Across Your Business?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                Start month-to-month at $499/mo for 24/7 AI Voice &amp; Local Map Pack Rescue or $995/mo for the full Next.js SEO + AEO + GEO Engine—with zero long-term lock-in.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="lh-btn-primary">
                Book Free 15-Min Audit ↗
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
