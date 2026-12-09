import { notFound } from 'next/navigation'
import { buildPageMetadata } from '@/lib/seo'
import { servicesData } from '@/lib/services-data'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { ServiceCalculator } from './calculator'
import { ServiceFaq } from './faq'

interface PageProps {
  params: Promise<{ slug: string }>
}

const serviceImages: Record<string, { src: string; alt: string }> = {
  'digital-marketing': {
    src: '/assets/service-digital-marketing.jpg',
    alt: 'Digital marketing, SEO, AEO, and local search visibility campaigns by Lion Heart Advertising',
  },
  'branding-design': {
    src: '/assets/branding-logo-design-scaled-1000x700.jpg',
    alt: 'Corporate branding, logo design, and brand identity strategy by Lion Heart Advertising',
  },
  'web-development': {
    src: '/assets/service-web-development.jpg',
    alt: 'High-conversion web design, Core Web Vitals speed engineering, and CRO by Lion Heart Advertising',
  },
  'public-relations': {
    src: '/assets/service-public-relations.jpg',
    alt: 'Public relations newsroom, press release syndication, and earned media coverage',
  },
  'strategy-analytics': {
    src: '/assets/service-strategy-analytics.jpg',
    alt: 'Digital marketing strategy, Google Ads analytics, and ROI attribution dashboards',
  },
  'custom-app-development': {
    src: '/assets/service-custom-app.jpg',
    alt: 'Custom SaaS software engineering, AI agent workflows, and API integrations',
  },
  'video-production': {
    src: '/assets/service-video-social.jpg',
    alt: 'Commercial video production, social media visual marketing, and YouTube optimization',
  },
  'content-creation': {
    src: '/assets/service-content-creation.jpg',
    alt: 'SEO copywriting, B2B topic cluster strategy, and multi-channel content creation',
  },
}

export async function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({
    slug,
  }))
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const service = servicesData[slug]
  if (!service) return {}

  return buildPageMetadata({
    path: `/services/${slug}`,
    title: service.metaTitle,
    description: service.metaDesc,
    image: serviceImages[slug]?.src,
    imageAlt: serviceImages[slug]?.alt,
  })
}

export default async function ServiceDetailsPage({ params }: PageProps) {
  const { slug } = await params
  const service = servicesData[slug]
  if (!service) {
    notFound()
  }

  // Generate structured FAQ schema
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': service.faqs.map((f) => ({
      '@type': 'Question',
      'name': f.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': f.answer,
      },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteHeader />
      <main className="bg-background text-foreground min-h-screen pt-16 lg:pt-24 pb-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-[#8c742b]/30 bg-gradient-to-br from-[#0b132b] via-[#0b3655] to-[#0504aa] py-16 text-white lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto">
              <span className="font-mono text-xs uppercase tracking-widest text-[#dd9933] font-bold">
                {service.tagline || 'Service Offering'}
              </span>
              <h1 className="mt-4 text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl text-white">
                {service.h1 || service.metaTitle.split('|')[0].strip()}
              </h1>
              <p className="mt-6 text-pretty text-lg leading-relaxed text-white/85">
                {service.lead}
              </p>
            </div>
          </div>
        </section>

        {/* Detailed Copy Section */}
        <section className="py-16 border-b border-border/60">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            {serviceImages[slug] && (
              <div className="mb-10 overflow-hidden rounded-2xl border border-[#0504aa]/15 bg-card shadow-md">
                <img
                  src={serviceImages[slug].src}
                  alt={serviceImages[slug].alt}
                  width={1000}
                  height={700}
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
            )}
            <div className="lh-prose mx-auto max-w-3xl">
              {service.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}

              <h2>How We Deploy {service.h1} Across Atlantic Highlands, Monmouth County &amp; Beyond</h2>
              <p>
                Every {service.h1.toLowerCase()} engagement at Lion Heart Advertising starts with real commercial accountability—never vague retainer busywork. Headquartered at 66 West Washington Ave in Atlantic Highlands, NJ 07716 (and operating our South Florida hub in Delray Beach, FL), we engineer your technical foundation so Google Search, Google Maps, ChatGPT, Perplexity, and Google AI Overviews recognize your authority immediately.
              </p>
              <p>
                When local owners compare our model against legacy agencies in Red Bank, Shrewsbury, or Boca Raton, the math is hard to ignore. Traditional retainers demand $5,000 to $15,000 per month on 12-month contracts while billing manually for routine on-page maintenance. We automate On-Page SEO, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), AI Optimization (AIO), and clean Next.js performance, keeping plans transparent at $499 to $995/month with zero lock-in.
              </p>
              <h3>What Makes Our {service.h1} Execution Different</h3>
              <ul>
                <li>
                  <strong>Built for Both Google &amp; AI Answer Engines:</strong> Every deliverable reinforces clean semantic HTML, healthy text-to-HTML ratios, verified Schema.org structured data, and genuine human-voiced authority copy that earns citations inside ChatGPT, Perplexity, Gemini, and Google AI Overviews.
                </li>
                <li>
                  <strong>Connected Directly to 24/7 Lead Capture:</strong> Visibility only matters when prospects convert. We pair {service.h1.toLowerCase()} with our bilingual English &amp; Spanish 24/7 AI Voice Receptionist and under-60-second missed-call SMS text-back so high-intent leads book appointments live instead of hitting voicemail.
                </li>
                <li>
                  <strong>Hyper-Local Monmouth County &amp; South Florida Reach:</strong> Whether you serve{' '}
                  <a href="/locations/atlantic-highlands-nj">Atlantic Highlands</a>,{' '}
                  <a href="/locations/highlands-nj">Highlands</a>,{' '}
                  <a href="/locations/middletown-nj">Middletown</a>,{' '}
                  <a href="/locations/rumson-fair-haven-nj">Rumson &amp; Fair Haven</a>,{' '}
                  <a href="/locations/red-bank-nj">Red Bank</a>,{' '}
                  <a href="/locations/holmdel-hazlet-nj">Holmdel &amp; Hazlet</a>,{' '}
                  <a href="/locations/long-branch-nj">Long Branch</a>, or Palm Beach County, we tie every campaign strictly to Cost Per Lead and net profit.
                </li>
              </ul>
              <blockquote>
                <strong>Ready for Straight Answers?</strong> Call our Atlantic Highlands team directly at{' '}
                <a href="tel:7327574841">(732) 757-4841</a> or request a custom{' '}
                <a href="/contact">{service.h1} ROI roadmap</a> with zero lock-in contracts.
              </blockquote>
              <h3>How We Track Performance Every 30 Days</h3>
              <p>
                Transparency is built into every Lion Heart Advertising engagement from day one. Each month, you see exact progress across four commercial KPIs: Google Map Pack and organic keyword positions across your target towns, named citations appearing inside ChatGPT, Perplexity, and Google AI Overviews, verified phone calls and under-60-second missed-call SMS recoveries, and your real Cost Per Acquisition. Because every plan is strictly month-to-month, we prove measurable ROI every thirty days.
              </p>
            </div>
          </div>
        </section>

        {/* Sub-services Directory */}
        <section className="py-20 bg-muted/20 border-b border-border/60">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-12 max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-widest text-primary font-bold">
                Specialized Focus
              </span>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Granular Sub-Services
              </h2>
              <p className="mt-4 text-muted-foreground">
                Click-ready modules customized for specific marketing and optimization pipelines.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {service.subServices.map((sub, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-border bg-card p-6 shadow-sm"
                >
                  <span className="text-3xl" role="img" aria-label={sub.title}>
                    {sub.icon}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
                    {sub.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {sub.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Custom Calculator */}
        <section className="py-20 border-b border-border/60">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="text-center mb-12">
              <span className="font-mono text-xs uppercase tracking-widest text-primary font-bold">
                Diagnostics & Estimation
              </span>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
                Interactive ROI & Scope Tool
              </h2>
            </div>
            <ServiceCalculator slug={slug} />
          </div>
        </section>

        {/* FAQ Accordion Section */}
        <section className="py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="text-center mb-12">
              <span className="font-mono text-xs uppercase tracking-widest text-primary font-bold">
                Questions & Answers
              </span>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
                Frequently Asked Questions
              </h2>
            </div>
            <ServiceFaq faqs={service.faqs} />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
