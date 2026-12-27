import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { buildPageMetadata, buildSpeakableSchema, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage } from '@/lib/hero-images'
import { allBlogPosts, blogPostsBySlug } from '@/lib/blog-data'
import { getBlogDiyMeta, getDiyTrack } from '@/lib/blog-diy-meta'
import { locationsBySlug } from '@/lib/locations-data'
import { industriesBySlug } from '@/lib/industries-data'
import { caseStudiesBySlug } from '@/lib/case-studies-data'
import { diyData } from '@/lib/diy-data'
import { getBlogEnhancement } from '@/lib/cross-silo-links'
import { buildArticleAuthorSchema, FOUNDER_PROFILE_CONFIG, PRIMARY_EDITORIAL_AUTHOR } from '@/lib/authors'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { GeoPicture } from '@/components/geo-picture'
import { InlineAuditCapture } from '@/components/inline-audit-capture'
import { PinterestVisualCard } from '@/components/pinterest-visual-card'
import { CompanionVideoCard } from '@/components/companion-video-card'
import { YouTubeFacade } from '@/components/youtube-facade'
import { buildVideoObjectSchema, getYouTubeVideoForRoute } from '@/lib/youtube-videos'
import type { ReactNode } from 'react'

function renderInlineRichText(text: string): ReactNode {
  const linkRe = /\[([^\]]+)\]\((\/[a-zA-Z0-9\-_/#?=&.%]+)\)/g
  if (!linkRe.test(text)) return text
  linkRe.lastIndex = 0
  const nodes: ReactNode[] = []
  let lastIndex = 0
  let match: RegExpExecArray | null
  let keyIdx = 0
  while ((match = linkRe.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index))
    }
    const label = match[1]
    const href = match[2]
    nodes.push(
      <Link key={`il-${keyIdx++}`} href={href}>
        {label}
      </Link>,
    )
    lastIndex = match.index + match[0].length
  }
  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex))
  }
  return nodes
}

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
    useCustomOgImage:
      post.imageKey.startsWith('blog-cro-') ||
      post.imageKey.startsWith('blog-voice-') ||
      post.imageKey.startsWith('blog-aeo-'),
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
  const diyMeta = getBlogDiyMeta(post.slug)
  const track = getDiyTrack(diyMeta.trackId)
  const blogEnh = getBlogEnhancement(post.slug, post.serviceSlug)
  const pageVideo = getYouTubeVideoForRoute(`/blog/${post.slug}`)

  const relatedPosts = post.relatedBlogSlugs
    .map((s) => blogPostsBySlug[s])
    .filter(Boolean)
  const relatedLocations = post.relatedLocationSlugs
    .map((s) => locationsBySlug[s])
    .filter(Boolean)
  const mergedIndustrySlugs = Array.from(
    new Set([...(post.industrySlug ? [post.industrySlug] : []), ...blogEnh.industrySlugs]),
  )
  const relatedIndustries = mergedIndustrySlugs
    .map((s) => industriesBySlug[s])
    .filter(Boolean)
  const relatedShowcases = blogEnh.showcaseSlugs
    .map((s) => caseStudiesBySlug[s])
    .filter(Boolean)
  const relatedDiy = diyData[post.relatedDiySlug]

  const pinImageSchema = post.pinterestPinPath
    ? [
        {
          '@type': 'ImageObject',
          '@id': `${pageUrl}#pinterest-pin`,
          url: `${SITE_URL}${post.pinterestPinPath}`,
          contentUrl: `${SITE_URL}${post.pinterestPinPath}`,
          width: 1000,
          height: 1500,
          caption: post.pinterestPinAlt || post.title,
          creator: { '@type': 'Organization', name: 'Lion Heart Advertising' },
          creditText: 'Lion Heart Advertising',
          copyrightNotice: '© 2009–2026 Lion Heart Advertising',
          license: `${SITE_URL}/terms#image-license`,
          acquireLicensePage: `${SITE_URL}/contact`,
          contentLocation: {
            '@type': 'Place',
            name: `${hero.geo.city}, ${hero.geo.state} ${hero.geo.zip}`,
            geo: {
              '@type': 'GeoCoordinates',
              latitude: hero.geo.lat,
              longitude: hero.geo.lng,
            },
          },
        },
      ]
    : []

  const hasEmbeddedMediaSuite = Boolean(post.pinterestPinPath && post.companionVideo)

  const companionVideoSchema =
    !pageVideo && post.companionVideo
      ? [
          {
            '@type': 'VideoObject',
            '@id': `${pageUrl}#video`,
            name: post.companionVideo.title,
            description: post.companionVideo.description,
            thumbnailUrl: [post.companionVideo.posterUrl],
            uploadDate: `${post.datePublished}T12:00:00-05:00`,
            duration: post.companionVideo.durationIso,
            contentUrl: post.companionVideo.videoUrl,
            embedUrl: pageUrl,
            inLanguage: 'en-US',
            isFamilyFriendly: true,
            publisher: { '@id': `${SITE_URL}/#agency` },
            creator: buildArticleAuthorSchema(),
          },
        ]
      : []

  const hasAnyVideo = Boolean(pageVideo || post.companionVideo)

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${pageUrl}#article`,
        mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
        headline: post.title,
        description: post.metaDesc,
        articleSection: track.title,
        datePublished: post.datePublished,
        dateModified:
          post.dateModified || (post.datePublished > '2026-12-13' ? post.datePublished : '2026-12-13'),
        inLanguage: 'en-US',
        image: { '@id': `${pageUrl}#primaryimage` },
        ...(hasAnyVideo ? { video: { '@id': `${pageUrl}#video` } } : {}),
        author: buildArticleAuthorSchema(),
        publisher: { '@id': `${SITE_URL}/#agency` },
        ...(post.citations && post.citations.length > 0 ? { citation: post.citations } : {}),
        about: {
          '@type': 'Service',
          name: post.serviceLabel,
          url: `${SITE_URL}/services/${post.serviceSlug}`,
        },
        speakable: buildSpeakableSchema(['h1', '#direct-answer p', '.lh-prose p:first-of-type']),
      },
      buildImageObjectSchema(post.imageKey, pageUrl, '#primaryimage'),
      ...(!hasEmbeddedMediaSuite ? [buildImageObjectSchema(blogEnh.midVisualKey, pageUrl, '#editorial-visual-1')] : []),
      ...(pageVideo ? [buildVideoObjectSchema(pageVideo, pageUrl)] : []),
      ...companionVideoSchema,
      ...pinImageSchema,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'DIY Learning Library', item: `${SITE_URL}/blog` },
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
        {/* Clean Warm-Paper Editorial Header — Article Begins Immediately Above the Fold */}
        <header className="lh-editorial-hero">
          <div className="lh-wrap-narrow">
            <nav aria-label="Breadcrumb" className="lh-crumb-ink">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/blog">DIY Learning Library</Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#7a631f]">
                Track {track.number}: {track.shortLabel}
              </span>
            </nav>

            <p className="lh-eyebrow">
              {diyMeta.diyLevel} · {diyMeta.diyTime} · {post.readingTime}
            </p>

            <h1 className="lh-h1-ink">{post.title}</h1>

            <p className="mt-4 text-base leading-relaxed text-[#263b50] sm:text-lg">
              <strong className="text-[#071a2f]">What you&apos;ll be able to do yourself:</strong>{' '}
              {diyMeta.diyOutcome}
            </p>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <a href="#section-1" className="lh-btn-primary w-full sm:w-auto">
                Start Reading Step-by-Step ↓
              </a>
              <a href="#inline-audit" className="lh-text-link justify-center sm:justify-start">
                Or Request a Free 15-Min Audit →
              </a>
            </div>

            <p className="mt-4 border-t border-[#071a2f]/14 pt-3 font-mono text-xs text-[#4a6075]">
              Updated {post.dateDisplay} · By{' '}
              <Link
                href="/founder"
                className="font-semibold text-[#0504aa] underline decoration-[#0504aa]/40 underline-offset-4 hover:text-[#071a2f]"
              >
                {PRIMARY_EDITORIAL_AUTHOR.name}
              </Link>{' '}
              ({PRIMARY_EDITORIAL_AUTHOR.role}) · {hero.geo.city}, {hero.geo.state} ({hero.geo.zip})
            </p>
          </div>
        </header>

        <section className="lh-section">
          <div className="lh-wrap-narrow">
            {/* AEO Direct Answer & DIY Action Box — Immediately Readable */}
            <aside
              id="direct-answer"
              aria-label="Direct Answer and DIY Summary"
              className="mb-8 border-l-4 border-[#0504aa] bg-[#faf8f4] p-5 sm:p-6"
            >
              <p className="lh-eyebrow">QUICK SUMMARY · DIRECT ANSWER</p>
              <p className="mt-2 text-base leading-relaxed text-[#071a2f]">
                {post.directAnswer}
              </p>
              {relatedDiy && (
                <div className="mt-4 border-t border-[#071a2f]/14 pt-3">
                  <Link href={`/diy/${relatedDiy.slug}`} className="lh-text-link">
                    Open Companion Step-by-Step SOP: {relatedDiy.h1} →
                  </Link>
                </div>
              )}
            </aside>

            {/* Jump-to-Section Table of Contents (44px+ Mobile Touch Targets) */}
            {post.sections.length > 1 && (
              <nav
                aria-label="In this guide"
                className="mb-9 border-y border-[#071a2f]/18 py-5"
              >
                <p className="lh-eyebrow">IN THIS GUIDE · JUMP TO ANY SECTION</p>
                <ol className="mt-2 divide-y divide-[#071a2f]/10">
                  {post.sections.map((section, idx) => (
                    <li key={section.heading}>
                      <a
                        href={`#section-${idx + 1}`}
                        className="flex min-h-11 items-baseline gap-3 py-2 text-sm font-semibold text-[#071a2f] hover:text-[#0504aa]"
                      >
                        <span className="font-mono text-xs font-bold text-[#7a631f]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{section.heading}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            {/* Editorial Figure Inside Reading Column */}
            <figure className="mb-9 overflow-hidden rounded-md border border-[#071a2f]/15 bg-[#faf8f4]">
              <GeoPicture
                imageKey={post.imageKey}
                priority
                sizes="(max-width: 768px) 100vw, 768px"
                className="aspect-[16/9] w-full object-cover"
              />
              <figcaption className="border-t border-[#071a2f]/10 px-4 py-2.5 font-mono text-xs text-[#4a6075]">
                {hero.alt}
              </figcaption>
            </figure>

            {/* Long-Form Human-Voiced Guide Body with Integrated Visual Explainer & Video */}
            <article>
              {post.sections.map((section, sIdx) => (
                <div key={section.heading}>
                  <div
                    className={
                      sIdx === 0
                        ? 'lh-prose'
                        : 'lh-prose mt-10 border-t border-[#071a2f]/14 pt-6'
                    }
                  >
                    <h2 id={`section-${sIdx + 1}`}>{section.heading}</h2>
                    {section.paragraphs.map((p, idx) => (
                      <p key={idx}>{renderInlineRichText(p)}</p>
                    ))}
                    {section.bullets && section.bullets.length > 0 && (
                      <ul>
                        {section.bullets.map((b) => (
                          <li key={b}>{renderInlineRichText(b)}</li>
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
                    {section.callout && <blockquote>{renderInlineRichText(section.callout)}</blockquote>}
                  </div>

                  {hasEmbeddedMediaSuite && sIdx === 0 && post.pinterestPinPath && (
                    <PinterestVisualCard
                      slug={post.slug}
                      title={post.title}
                      pinPublicPath={post.pinterestPinPath}
                      pinAlt={
                        post.pinterestPinAlt ||
                        `${post.title} — visual explainer by Lion Heart Advertising`
                      }
                      summary={post.pinterestSummary || post.excerpt}
                    />
                  )}

                  {hasEmbeddedMediaSuite && sIdx === 1 && post.companionVideo && (
                    <CompanionVideoCard slug={post.slug} video={post.companionVideo} />
                  )}

                  {!hasEmbeddedMediaSuite && sIdx === 1 && (
                    <figure className="my-8 overflow-hidden rounded-md border border-[#071a2f]/15 bg-[#faf8f4]">
                      <GeoPicture
                        imageKey={blogEnh.midVisualKey}
                        sizes="(max-width: 768px) 100vw, 768px"
                        className="aspect-[16/9] w-full object-cover"
                      />
                      <figcaption className="border-t border-[#071a2f]/10 px-4 py-2.5 font-mono text-xs text-[#33485c]">
                        {blogEnh.midVisualCaption}
                      </figcaption>
                    </figure>
                  )}
                </div>
              ))}
            </article>

            {/* Core Web Vitals-Safe Lazy YouTube Video Walkthrough + VideoObject JSON-LD */}
            {pageVideo && <YouTubeFacade video={pageVideo} headingLevel="h2" />}

            {/* Standalone Companion Video if no Pinterest Pin */}
            {!hasEmbeddedMediaSuite && post.companionVideo && (
              <CompanionVideoCard slug={post.slug} video={post.companionVideo} />
            )}

            {/* Shareable 2:3 Pinterest Visual Explainer Card (for posts without inline media suite) */}
            {!hasEmbeddedMediaSuite && post.pinterestPinPath && (
              <PinterestVisualCard
                slug={post.slug}
                title={post.title}
                pinPublicPath={post.pinterestPinPath}
                pinAlt={post.pinterestPinAlt || `${post.title} — 3-step visual blueprint by Lion Heart Advertising`}
                summary={post.pinterestSummary || post.excerpt}
              />
            )}

            {/* E-E-A-T Editorial Attribution Hairline Box */}
            <aside
              aria-label="Editorial Author Attribution"
              className="mt-10 border-t border-[#071a2f]/18 pt-6"
            >
              <p className="lh-eyebrow">TECHNICAL REVIEW · E-E-A-T ATTRIBUTION</p>
              <div className="mt-3 flex items-start gap-4">
                {FOUNDER_PROFILE_CONFIG.headshotPath && (
                  <picture className="shrink-0">
                    <source srcSet={FOUNDER_PROFILE_CONFIG.headshotPath} type="image/webp" />
                    <img
                      src={FOUNDER_PROFILE_CONFIG.headshotJpgPath}
                      alt={FOUNDER_PROFILE_CONFIG.headshotAlt}
                      width={FOUNDER_PROFILE_CONFIG.headshotWidth}
                      height={FOUNDER_PROFILE_CONFIG.headshotHeight}
                      loading="lazy"
                      decoding="async"
                      className="size-14 rounded-full border border-[#071a2f]/20 object-cover object-top"
                    />
                  </picture>
                )}
                <div>
                  <p className="text-base font-extrabold text-[#071a2f]">
                    {PRIMARY_EDITORIAL_AUTHOR.name}
                  </p>
                  <p className="font-mono text-xs text-[#7a631f]">
                    {PRIMARY_EDITORIAL_AUTHOR.role} · {PRIMARY_EDITORIAL_AUTHOR.credentials}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#33485c]">
                    {PRIMARY_EDITORIAL_AUTHOR.bio}
                  </p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1">
                <Link href="/founder" className="lh-text-link text-sm">
                  Meet Founder {PRIMARY_EDITORIAL_AUTHOR.name} →
                </Link>
                {PRIMARY_EDITORIAL_AUTHOR.linkedinUrl && (
                  <a
                    href={PRIMARY_EDITORIAL_AUTHOR.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lh-text-link text-sm"
                  >
                    LinkedIn Profile ↗
                  </a>
                )}
                <Link href="/about" className="lh-text-link text-sm">
                  About Lion Heart Advertising →
                </Link>
                <Link href="/qa" className="lh-text-link text-sm">
                  Read Agency Q&amp;A →
                </Link>
              </div>
            </aside>

            {/* Two Honest Paths Next + Cross-Silo Links */}
            <div className="mt-10 border-y-2 border-[#071a2f] bg-[#faf8f4] p-6 sm:p-8">
              <p className="lh-eyebrow">YOUR NEXT STEP · CHOOSE WHAT FITS YOUR SCHEDULE</p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#071a2f]">
                Keep Building It Yourself, or Let Our Team Automate It.
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-8 border-t border-[#071a2f]/14 pt-6 md:grid-cols-2">
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a631f]">
                    Option 01 · Keep Doing It Yourself (Free)
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#263b50]">
                    Put this guide into practice today using our step-by-step checklist and free live site scanner.
                  </p>
                  <div className="mt-3 flex flex-col items-start gap-1">
                    {relatedDiy && (
                      <Link href={`/diy/${relatedDiy.slug}`} className="lh-text-link">
                        Open DIY SOP: {relatedDiy.h1} →
                      </Link>
                    )}
                    <Link href="/#ai-audit" className="lh-text-link">
                      Test Your Live Website Free →
                    </Link>
                  </div>
                </div>

                <div className="border-t border-[#071a2f]/14 pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0504aa]">
                    Option 02 · Prefer We Build &amp; Run It?
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#263b50]">
                    Our Atlantic Highlands, NJ &amp; Delray Beach, FL engineers deploy this month-to-month starting at $499/mo, with zero lock-in.
                  </p>
                  <div className="mt-3 flex flex-col items-start gap-1">
                    <Link href={`/services/${post.serviceSlug}`} className="lh-text-link">
                      Explore {post.serviceLabel} →
                    </Link>
                    <Link href={`/services/${post.secondaryServiceSlug}`} className="lh-text-link">
                      Also see: {post.secondaryServiceLabel} →
                    </Link>
                  </div>
                </div>
              </div>

              {(relatedShowcases.length > 0 || relatedIndustries.length > 0 || relatedLocations.length > 0) && (
                <div className="mt-6 space-y-4 border-t border-[#071a2f]/14 pt-5">
                  {relatedShowcases.length > 0 && (
                    <div>
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a631f]">
                        Verified Client Proof Using This Playbook:
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {relatedShowcases.map((cs) => (
                          <Link key={cs.slug} href={`/showcase/${cs.slug}`} className="lh-pill">
                            {cs.clientName}: {cs.headlineMetric} →
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="flex flex-wrap gap-2">
                    {relatedIndustries.map((ind) => (
                      <Link key={ind.slug} href={`/industries/${ind.slug}`} className="lh-pill">
                        {ind.shortName}
                      </Link>
                    ))}
                    {relatedLocations.map((loc) => (
                      <Link key={loc.slug} href={`/locations/${loc.slug}`} className="lh-pill">
                        {loc.name} ({loc.zipCodes[0]})
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Visible Semantic FAQ Accordion */}
            <div className="mt-14 pt-4">
              <p className="lh-eyebrow">FREQUENTLY ASKED QUESTIONS</p>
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

        {/* Clean Hairline Related Reading List */}
        {relatedPosts.length > 0 && (
          <section className="lh-section-tint">
            <div className="lh-wrap-narrow">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="lh-eyebrow">KEEP LEARNING · NEXT DIY GUIDES</p>
                  <h2 className="lh-h2">Recommended Next Reading</h2>
                </div>
                <Link href="/blog" className="lh-text-link">
                  Browse All {allBlogPosts.length} DIY &amp; Industry Guides →
                </Link>
              </div>

              <ol className="mt-6 divide-y divide-[#071a2f]/14 border-y border-[#071a2f]/18">
                {relatedPosts.map((rel) => {
                  const relMeta = getBlogDiyMeta(rel.slug)
                  return (
                    <li key={rel.slug}>
                      <Link
                        href={`/blog/${rel.slug}`}
                        className="group block py-5 transition-colors hover:bg-white sm:px-3"
                      >
                        <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a631f]">
                          {relMeta.diyLevel} · {relMeta.diyTime} · {rel.readingTime}
                        </p>
                        <h3 className="mt-1.5 text-lg font-extrabold text-[#071a2f] group-hover:text-[#0504aa]">
                          {rel.title}
                        </h3>
                        <p className="mt-1 text-sm text-[#33485c]">{relMeta.diyOutcome}</p>
                      </Link>
                    </li>
                  )
                })}
              </ol>
            </div>
          </section>
        )}

        {/* Below-the-Fold 2-Step Contextual Lead Capture */}
        <InlineAuditCapture
          contextLabel={track.shortLabel}
          defaultPlan="Free 15-Minute Strategy Audit"
          sourceTag={`blog-${post.slug}`}
          heading="Want Us to Audit Your Site &amp; Show What to Fix First?"
          subcopy="Whether you apply this DIY guide in-house or have our Atlantic Highlands & Delray Beach engineers deploy it from $499/mo, start with a free 15-minute live audit."
          ctaLabel="Get My Free Site Audit →"
        />
      </main>
      <SiteFooter />
    </>
  )
}
