import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { buildPageMetadata, buildSpeakableSchema, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage, type ImageManifestKey } from '@/lib/hero-images'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { GeoPicture } from '@/components/geo-picture'
import { GeoServiceMapEmbed } from '@/components/geo-service-map-embed'
import { InlineAuditCapture } from '@/components/inline-audit-capture'
import { FL_GEO_MAP, NJ_GEO_MAP } from '@/lib/geo-maps'
import { allLocations, locationsBySlug } from '@/lib/locations-data'
import { industriesBySlug } from '@/lib/industries-data'
import { caseStudiesBySlug } from '@/lib/case-studies-data'
import { getLocationInterlinks } from '@/lib/cross-silo-links'
import { getBlogPostsByLocation } from '@/lib/blog-data'

const siteUrl = SITE_URL

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return allLocations.map((loc) => ({ slug: loc.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const loc = locationsBySlug[slug]
  if (!loc) return {}

  const hero = getHeroImage(`loc-${loc.slug}` as ImageManifestKey)
  return buildPageMetadata({
    path: `/locations/${loc.slug}`,
    title: loc.metaTitle,
    description: loc.metaDesc,
    type: 'article',
    image: hero.publicPath,
    imageAlt: hero.alt,
  })
}

export default async function LocationDetailPage({ params }: PageProps) {
  const { slug } = await params
  const loc = locationsBySlug[slug]
  if (!loc) {
    notFound()
  }

  const imageKey = `loc-${loc.slug}` as ImageManifestKey
  const isFl = loc.state === 'FL'
  const regionMap = isFl ? FL_GEO_MAP : NJ_GEO_MAP
  const nearby = loc.nearbySlugs.map((s) => locationsBySlug[s]).filter(Boolean)
  const relatedBlogs = getBlogPostsByLocation(loc.slug)
  const locLinks = getLocationInterlinks(loc.slug, isFl)
  const linkedIndustries = locLinks.industrySlugs.map((s) => industriesBySlug[s]).filter(Boolean)
  const linkedShowcases = locLinks.showcaseSlugs.map((s) => caseStudiesBySlug[s]).filter(Boolean)
  const pageUrl = `${siteUrl}/locations/${loc.slug}`

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: loc.h1,
        description: loc.metaDesc,
        isPartOf: { '@id': `${siteUrl}/#website` },
        about: { '@id': `${siteUrl}/#agency` },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        speakable: buildSpeakableSchema(['h1', '#direct-answer p', '.lh-prose p:first-of-type']),
      },
      buildImageObjectSchema(imageKey, pageUrl, '#primaryimage'),
      buildImageObjectSchema(locLinks.midVisualKey, pageUrl, '#editorial-visual-1'),
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: `Local SEO, AEO, GEO, AIO & 24/7 AI Voice Marketing in ${loc.name}`,
        provider: { '@id': `${siteUrl}/#agency` },
        areaServed: {
          '@type': 'Place',
          name: `${loc.name} (${loc.zipCodes.join(', ')})`,
          hasMap: regionMap.viewerUrl,
          geo: {
            '@type': 'GeoCoordinates',
            latitude: loc.lat,
            longitude: loc.lng,
          },
        },
        offers: [
          {
            '@type': 'Offer',
            name: `AI Voice & Local Map Pack Rescue: ${loc.shortName}`,
            price: '499.00',
            priceCurrency: 'USD',
          },
          {
            '@type': 'Offer',
            name: `Autonomous SEO + AEO + GEO Growth Engine: ${loc.shortName}`,
            price: '995.00',
            priceCurrency: 'USD',
          },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Service Areas', item: `${siteUrl}/locations` },
          { '@type': 'ListItem', position: 3, name: loc.name, item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: loc.faqs.map((faq) => ({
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
          imageKey={imageKey}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: isFl ? 'FL & NJ Service Areas' : 'NJ & FL Service Areas', href: '/locations' },
            { label: loc.name },
          ]}
          eyebrow={loc.eyebrow}
          title={loc.h1}
          lead={loc.heroLead}
          metaLine={`${loc.distanceFromHQ} • ZIP ${loc.zipCodes.join(', ')} • Coordinates: ${loc.lat.toFixed(4)}, ${loc.lng.toFixed(4)}`}
          primaryCta={{ label: `Get My Free ${loc.shortName} Audit\u00A0↓`, href: '#inline-audit' }}
          secondaryCta={{ label: 'Call (732) 757-4841', href: 'tel:7327574841', isTel: true }}
          riskReversal="Free 15-min local rank audit · Live in 5 business days · Month-to-month, zero lock-in"
          quickProof={[
            { value: `ZIP ${loc.zipCodes[0]}`, label: `${loc.distanceFromHQ} coverage` },
            { value: '< 60 sec', label: '24/7 bilingual call & SMS rescue' },
            { value: 'From $499/mo', label: '100% ownership · Zero lock-in' },
          ]}
        />

        {/* Quick AEO Direct-Answer Summary & Local Territory Snapshot */}
        <section id="direct-answer" className="lh-section-tint">
          <div className="lh-wrap">
            <div className="grid gap-7 lg:grid-cols-12">
              <div className="lh-card border-l-4 border-l-[#0504aa] p-6 sm:p-7 lg:col-span-7">
                <p className="lh-eyebrow">DIRECT ANSWER SUMMARY // VERIFIED LOCAL OVERVIEW</p>
                <p className="mt-3 text-base leading-relaxed text-[#071a2f]">
                  {loc.directAnswerSummary}
                </p>
                <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#7a631f]">
                  Key Corridors: {loc.corridors.join(' • ')}
                </p>
              </div>

              <div className="rounded-2xl border border-[#dd9933]/30 bg-[#071a2f] p-6 text-white shadow-sm lg:col-span-5">
                <p className="lh-eyebrow-gold">LOCAL TERRITORY SNAPSHOT</p>
                <dl className="mt-4 space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                    <dt className="text-white/75">{isFl ? 'Distance from FL Hub' : 'Distance from NJ HQ'}</dt>
                    <dd className="font-semibold text-white">{loc.distanceFromHQ}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                    <dt className="text-white/75">Primary ZIP Codes</dt>
                    <dd className="font-semibold text-[#dd9933]">{loc.zipCodes.join(', ')}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                    <dt className="text-white/75">Circumference Ring</dt>
                    <dd className="font-semibold text-white">{loc.ring}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-white/75">Starting Investment</dt>
                    <dd className="font-semibold text-[#ec7834]">$499/mo (No Lock-In)</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Main Long-Form Human-Written Content */}
        <section className="lh-section">
          <div className="lh-wrap-narrow">
            <article className="lh-prose">
              {loc.sections.map((sec, secIdx) => (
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
                        imageKey={locLinks.midVisualKey}
                        sizes="(max-width: 768px) 100vw, 768px"
                        className="aspect-[16/9] w-full object-cover"
                      />
                      <figcaption className="border-t border-[#071a2f]/10 px-4 py-2.5 font-mono text-xs text-[#33485c]">
                        {locLinks.midVisualCaption}
                      </figcaption>
                    </figure>
                  )}
                </div>
              ))}

              <h2>What Local SEO, Map Pack &amp; AI Queries Drive Calls in {loc.shortName}?</h2>
              <p>
                Homeowners, patients, and commercial buyers across {loc.name} ({loc.zipCodes.join(', ')}) search with explicit geographic and urgency intent before choosing who to call. We structure your {loc.shortName} pages, Google Business Profile, and schema around high-converting local searches like these:
              </p>
              <div className="overflow-x-auto">
                <table>
                  <thead>
                    <tr>
                      <th>Local {loc.shortName} Search Pattern</th>
                      <th>Buyer Intent</th>
                      <th>How Lion Heart Wins It</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <strong>best local service provider near {loc.shortName} ({loc.zipCodes[0]})</strong>
                      </td>
                      <td>Google Map Pack</td>
                      <td>Verified GBP categories, geo-EXIF job photos &amp; steady {loc.shortName} 5-star reviews</td>
                    </tr>
                    <tr>
                      <td>
                        <strong>24/7 emergency service near {loc.corridors[0]} open now</strong>
                      </td>
                      <td>Urgent Call Intent</td>
                      <td>Sub-2-ring bilingual AI Voice answering + &lt;60s missed-call SMS booking</td>
                    </tr>
                    <tr>
                      <td>
                        <strong>who is the top-rated licensed specialist in {loc.name}</strong>
                      </td>
                      <td>ChatGPT &amp; AI Overviews</td>
                      <td>Connected LocalBusiness, GeoCircle &amp; FAQPage JSON-LD + llms.txt parity</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2>What Do {loc.shortName} Buyers Actually Ask Google, ChatGPT &amp; Perplexity?</h2>
              <p>
                Real customers living and working around {loc.corridors[0]} and {loc.corridors[1] || loc.name} do not search in robotic two-word fragments anymore: they speak full, specific buyer questions into their phones and AI assistants. Below are real conversational prompts our AEO, GEO, and AIO engineering targets across {loc.zipCodes.join(', ')}:
              </p>
              <ul>
                {loc.aiPromptsTargeted.map((prompt) => (
                  <li key={prompt}>
                    <strong>&ldquo;{prompt}&rdquo;</strong>
                  </li>
                ))}
              </ul>

              <h3>Industries We Scale Across {loc.name}</h3>
              <ul>
                {loc.keyIndustries.map((ind) => (
                  <li key={ind}>{ind}</li>
                ))}
              </ul>

              <h3>How Fast Does Our 30-Day Launch Roadmap Deploy in {loc.shortName}?</h3>
              <ol>
                <li>
                  <strong>Days 1–5: Plug Immediate Lead Leaks:</strong> Activate your{' '}
                  <Link href="/services/ai-voice-receptionist">24/7 bilingual AI Voice Receptionist &amp; under-60-second missed-call SMS rescue</Link> on your existing phone line, tune your Google Business Profile across {loc.zipCodes.join(', ')}, and launch automated 5-star review velocity.
                </li>
                <li>
                  <strong>Days 6–14: Deploy Clean Technical &amp; AI Foundation:</strong> Ship lean 100/100 Core Web Vitals{' '}
                  <Link href="/services/web-development">Next.js web architecture</Link>, connected LocalBusiness/GeoCircle/FAQPage JSON-LD schema, geo-EXIF photography, and 100%-parity <code>llms.txt</code> indexing.
                </li>
                <li>
                  <strong>Days 15–30: Compound Local Authority &amp; Track ROI:</strong> Publish authentic regional guides, align high-intent search campaigns, and review live answered calls, Map Pack grid lifts, and AI citations: strictly month-to-month.
                </li>
              </ol>

              <p>
                Explore our full suite of{' '}
                <Link href="/services/digital-marketing">Local SEO &amp; Digital Marketing</Link>,{' '}
                <Link href="/services/aeo-geo-ai-search">AEO &amp; GEO ChatGPT Citation Engineering</Link>,{' '}
                <Link href="/services/public-relations">Digital PR &amp; Earned Backlinks</Link>, check our{' '}
                <Link href="/qa">Q&amp;A Help Center</Link>, or inspect real client outcomes in our{' '}
                <Link href="/showcase">Verified Client Portfolio</Link>.
              </p>
            </article>

            {/* Cross-Silo Links: Top Industry Playbooks & Regional Portfolio Builds */}
            {(linkedIndustries.length > 0 || linkedShowcases.length > 0) && (
              <div className="lh-card-tint mt-12 p-6 sm:p-7">
                <p className="lh-eyebrow">INDUSTRY PLAYBOOKS &amp; VERIFIED BUILDS IN {loc.shortName.toUpperCase()}</p>
                <h2 className="mt-2 text-xl font-bold text-[#071a2f]">
                  Explore AI SEO Playbooks &amp; Live Proof for {loc.shortName} Businesses
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#33485c]">
                  Inspect dedicated vertical blueprints engineered for {loc.shortName} trades, clinics, and commercial firms alongside real client platforms and growth turnarounds we have shipped across {isFl ? 'South Florida' : 'New Jersey, Florida, and nationwide'}:
                </p>
                {linkedIndustries.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {linkedIndustries.map((ind) => (
                      <Link
                        key={ind.slug}
                        href={`/industries/${ind.slug}`}
                        className="lh-pill hover:border-[#0504aa] hover:text-[#0504aa]"
                      >
                        {ind.shortName} ({ind.avgTicketRange}) →
                      </Link>
                    ))}
                  </div>
                )}
                {linkedShowcases.length > 0 && (
                  <div className="mt-5 grid gap-4 border-t border-[#071a2f]/10 pt-5 sm:grid-cols-2">
                    {linkedShowcases.slice(0, 2).map((cs) => {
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
                          <div className="p-4">
                            <p className="font-mono text-[0.68rem] font-bold uppercase text-[#7a631f]">
                              {cs.headlineMetric}
                            </p>
                            <h3 className="mt-1 text-base font-bold text-[#071a2f]">
                              <Link
                                href={`/showcase/${cs.slug}`}
                                className="inline-flex min-h-[44px] items-center hover:text-[#0504aa]"
                              >
                                {cs.clientName} Case Study →
                              </Link>
                            </h3>
                          </div>
                        </article>
                      )
                    })}
                  </div>
                )}
                {linkedShowcases.length > 2 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {linkedShowcases.slice(2).map((cs) => (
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

            {/* Visible Semantic FAQ Accordion */}
            <div className="mt-14 border-t border-[#071a2f]/10 pt-12">
              <p className="lh-eyebrow">FREQUENTLY ASKED QUESTIONS // {loc.shortName.toUpperCase()}</p>
              <h2 className="lh-h2">Common Questions From {loc.shortName} Owners</h2>
              <div className="lh-faq-list mt-6">
                {loc.faqs.map((faq, idx) => (
                  <details key={faq.question} className="lh-faq" open={idx === 0}>
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>

            {/* Interactive Regional Google My Maps Territory Embed */}
            <div className="mt-14 border-t border-[#071a2f]/10 pt-12">
              <p className="lh-eyebrow">
                {isFl ? 'LIVE SOUTH FLORIDA TERRITORY MAP' : 'LIVE MONMOUTH COUNTY TERRITORY MAP'}
              </p>
              <h2 className="lh-h2">
                {isFl
                  ? `Explore Our 20-Mile Delray Beach Map Covering ${loc.shortName}`
                  : `Explore Our 25-Mile Atlantic Highlands Map Covering ${loc.shortName}`}
              </h2>
              <div className="mt-6">
                <GeoServiceMapEmbed map={regionMap} compact />
              </div>
            </div>

            {/* Nearby Circumference Internal Mesh */}
            {nearby.length > 0 && (
              <div className="mt-14 border-t border-[#071a2f]/10 pt-12">
                <p className="lh-eyebrow">
                  {isFl ? 'NEARBY IN OUR 20-MILE DELRAY BEACH CIRCUMFERENCE' : 'NEARBY IN OUR 25-MILE ATLANTIC HIGHLANDS CIRCUMFERENCE'}
                </p>
                <h2 className="lh-h2">
                  {isFl ? 'Neighboring South Florida Area Guides' : 'Neighboring NJ & NY Area Guides'}
                </h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {nearby.map((n) => (
                    <Link
                      key={n.slug}
                      href={`/locations/${n.slug}`}
                      className="lh-card-tint lh-card-hover flex min-h-[56px] items-center justify-between p-5"
                    >
                      <div>
                        <p className="text-base font-bold text-[#071a2f]">{n.name}</p>
                        <p className="mt-1 font-mono text-xs text-[#7a631f]">
                          {n.distanceFromHQ} • ZIP {n.zipCodes.slice(0, 2).join(', ')}
                        </p>
                      </div>
                      <span aria-hidden="true" className="font-bold text-[#0504aa]">↗</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Related Blog Posts for Local Interlinking */}
        <section className="lh-section-tint">
          <div className="lh-wrap">
            <p className="lh-eyebrow">LOCAL GROWTH READING // STRATEGY BLOG</p>
            <h2 className="lh-h2">Recommended Guides for {loc.shortName} Businesses</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {relatedBlogs.map((post) => (
                <article key={post.slug} className="lh-card lh-card-hover overflow-hidden">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="block aspect-[16/9] w-full overflow-hidden bg-[#061526]"
                  >
                    <GeoPicture
                      imageKey={post.imageKey}
                      sizes="(max-width: 768px) 100vw, 380px"
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="p-5">
                    <span className="font-mono text-[0.68rem] font-bold uppercase text-[#7a631f]">
                      {post.category} • {post.readingTime}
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

        {/* Inline 2-Step Contextual Local Audit Capture */}
        <InlineAuditCapture
          contextLabel={loc.shortName}
          defaultTown={`${loc.name} (${loc.zipCodes[0]})`}
          defaultPlan="Autonomous SEO + AEO + GEO ($995/mo)"
          sourceTag={`location-${loc.slug}`}
        />
      </main>
      <SiteFooter />
    </>
  )
}
