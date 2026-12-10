import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { buildPageMetadata, buildSpeakableSchema, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage } from '@/lib/hero-images'
import { servicesData, allServicesSummary } from '@/lib/services-data'
import { blogPostsBySlug } from '@/lib/blog-data'
import { locationsBySlug } from '@/lib/locations-data'
import { diyData } from '@/lib/diy-data'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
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
        speakable: buildSpeakableSchema(['h1', 'aside p', '.lh-prose p:first-of-type']),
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
          name: `${service.h1} — Lion Heart Advertising`,
          price: '499.00',
          priceCurrency: 'USD',
          url: pageUrl,
        },
      },
      buildImageObjectSchema(service.heroImageKey, pageUrl),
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
          primaryCta={{ label: 'Book Free 15-Min Audit ↗', href: '/contact' }}
          secondaryCta={{ label: 'Call (732) 757-4841', href: 'tel:7327574841', isTel: true }}
        />

        {/* Editorial Deep-Dive & AEO Direct Answer */}
        <section className="lh-section">
          <div className="lh-wrap-narrow">
            <aside
              aria-label="Service Direct Answer Summary"
              className="mb-10 rounded-2xl border-l-4 border-[#0504aa] bg-[#f5f7fb] p-6"
            >
              <p className="lh-eyebrow">DIRECT ANSWER // EXECUTIVE OVERVIEW</p>
              <p className="mt-2 text-base font-medium leading-relaxed text-[#071a2f]">
                {service.directAnswer}
              </p>
            </aside>

            <article className="lh-prose">
              <h2>How We Engineer {service.h1} for Measurable Profit</h2>
              {service.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}

              <h3>What Makes Lion Heart’s {service.h1} Different From Legacy NJ &amp; FL Agencies?</h3>
              <ul>
                <li>
                  <strong>Built Simultaneously for Google, Bing &amp; AI Answer Engines:</strong> Every page and campaign reinforces clean semantic HTML5, 15%+ text-to-HTML ratios, validated Schema.org entity graphs, and authentic human-voiced copy cited by ChatGPT, Perplexity, and Google AI Overviews.
                </li>
                <li>
                  <strong>Connected Directly to 24/7 Live Call Capture:</strong> Pair {service.h1.toLowerCase()} with our{' '}
                  <Link href="/services/ai-voice-receptionist">24/7 Bilingual AI Voice Receptionist &amp; 60-Second SMS Rescue</Link> so high-intent local inquiries book onto your calendar instead of disappearing into voicemail.
                </li>
                <li>
                  <strong>Hyper-Local Monmouth County &amp; South Florida Reach:</strong> Headquartered at 66 West Washington Ave in Atlantic Highlands, NJ 07716 with our Delray Beach, FL hub, we tie every scope strictly to Cost Per Lead and closed revenue: month-to-month with zero lock-in.
                </li>
              </ul>

              <blockquote>
                <strong>Ready for Straight Numbers?</strong> Call our Atlantic Highlands team directly at{' '}
                <a href="tel:7327574841">(732) 757-4841</a>, run our{' '}
                <Link href="/#ai-audit">Free Live Domain AI Audit Scanner</Link>, or request a custom{' '}
                <Link href="/contact">{service.h1} ROI roadmap</Link>.
              </blockquote>
            </article>
          </div>
        </section>

        {/* 6 Granular Sub-Services Modules */}
        <section className="lh-section-tint">
          <div className="lh-wrap">
            <div className="max-w-2xl">
              <p className="lh-eyebrow">DELIVERABLES &amp; EXECUTION MODULES</p>
              <h2 className="lh-h2">What Is Included in Our {service.h1} Stack</h2>
              <p className="mt-2.5 text-base text-[#3f5368]">
                Every module below is built cleanly under your company’s direct ownership and verified against Webmaster Tools, Semrush, and Ahrefs standards.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {service.subServices.map((sub) => (
                <div key={sub.title} className="lh-card lh-card-hover p-6">
                  <span className="font-mono text-[0.68rem] font-bold uppercase tracking-wider text-[#ec7834]">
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

        {/* Hub-and-Spoke Interlinking: Matching Blog Posts + Complementary Services + NJ Locations + DIY */}
        <section className="lh-section-tint">
          <div className="lh-wrap">
            <p className="lh-eyebrow">CONNECTED TOPIC CLUSTER // HUB &amp; SPOKE RESOURCES</p>
            <h2 className="lh-h2">Strategy Guides &amp; Related Growth Channels</h2>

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
                      <span className="font-mono text-[0.68rem] font-bold uppercase text-[#8c742b]">
                        Blog Guide • {post.readingTime}
                      </span>
                      <h3 className="mt-2 text-base font-bold leading-snug text-[#071a2f]">
                        <Link href={`/blog/${post.slug}`} className="hover:text-[#0504aa]">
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
                <p className="lh-eyebrow">COMPLEMENTARY SERVICES</p>
                <ul className="mt-3 space-y-2.5">
                  {relatedServices.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className="text-sm font-bold text-[#0504aa] hover:text-[#ec7834]"
                      >
                        {s.title} ({s.badge}) →
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lh-card p-6">
                <p className="lh-eyebrow">NJ SERVICE AREAS &amp; FREE DIY BLUEPRINTS</p>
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
                      className="lh-pill hover:border-[#ec7834] hover:text-[#ec7834]"
                    >
                      DIY: {d.h1.replace(/^How to /i, '')}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
