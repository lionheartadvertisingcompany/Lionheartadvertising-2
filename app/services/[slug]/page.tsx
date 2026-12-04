import { notFound } from 'next/navigation'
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

  return {
    title: service.metaTitle,
    description: service.metaDesc,
  }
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
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
            )}
            <div className="mx-auto max-w-3xl space-y-6 text-base leading-relaxed text-muted-foreground">
              {service.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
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
