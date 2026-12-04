import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const services = [
  {
    slug: 'digital-marketing',
    img: '/assets/service-digital-marketing.jpg',
    alt: 'Lion Heart Advertising Digital Marketing, SEO, AEO, and Google Search growth services',
    title: 'Digital Marketing & Growth',
    description:
      'Predictable client acquisition pipelines utilizing custom SEO/AEO/GEO authority building, Google Search/Bing SEM, and paid social targeting.',
  },
  {
    slug: 'branding-design',
    img: '/assets/branding-logo-design-scaled-1000x700.jpg',
    alt: 'Corporate branding, logo design, visual identity, and B2B style guidelines by Lion Heart Advertising',
    title: 'Branding & Creative Design',
    description:
      'Establish corporate identity, memorable messaging styles, professional brand guidelines, and B2B marketing collaterals.',
  },
  {
    slug: 'web-development',
    img: '/assets/service-web-development.jpg',
    alt: 'High-conversion Next.js web development, e-commerce architecture, and Core Web Vitals optimization',
    title: 'Web Development & CRO',
    description:
      'Semantic web coding, e-commerce architectures, and conversion audits optimized for fast page loads and 100/100 Core Web Vitals.',
  },
  {
    slug: 'public-relations',
    img: '/assets/service-public-relations.jpg',
    alt: 'Public relations newsroom, AP-style press releases, media pitching, and earned backlink placements',
    title: 'Public Relations & Earned Media',
    description:
      'Press release wires, thought leadership columns, media relations pitching, and high-authority earned backlink placements.',
  },
  {
    slug: 'strategy-analytics',
    img: '/assets/service-strategy-analytics.jpg',
    alt: 'Digital advertising strategy, Google Ads analytics, GA4 dashboards, and ROI attribution modeling',
    title: 'Strategy & Analytics',
    description:
      'Competitor market research, GA4 dashboards, user conversion funnel mappings, and B2B closed-loop attribution modeling.',
  },
  {
    slug: 'custom-app-development',
    img: '/assets/service-custom-app.jpg',
    alt: 'Custom SaaS application development, AI voice agent integrations, and enterprise API architectures',
    title: 'Custom App Development',
    description:
      'SaaS platform design, native mobile apps coding, custom AI voice & chatbot integrations, and documented API integrations.',
  },
  {
    slug: 'video-production',
    img: '/assets/service-video-social.jpg',
    alt: 'Commercial video production, social media creative campaigns, and YouTube search indexing',
    title: 'Professional Video Production',
    description:
      'High-conversion commercial video ads, animated explainers, UGC visuals, sound editing, and YouTube video search indexing.',
  },
  {
    slug: 'content-creation',
    img: '/assets/service-content-creation.jpg',
    alt: 'Authority B2B content creation, SEO blog copywriting, and topic cluster architecture',
    title: 'Content Creation',
    description:
      'Authority writing blogs, B2B topic cluster architectures, visual infographics, and multi-channel content repurposing strategies.',
  },
]

export const metadata = {
  title: 'Digital Marketing & SEO Services',
  description:
    'Explore our B2B digital marketing services: SEO, AEO, web design, PR, video production, strategy consulting, and custom software apps to maximize ROI.',
}

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-background text-foreground min-h-screen pt-16 lg:pt-24 pb-20">
        <section className="relative overflow-hidden border-b border-[#8c742b]/30 bg-gradient-to-br from-[#0b132b] via-[#0b3655] to-[#0504aa] py-16 text-white lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto">
              <span className="font-mono text-xs uppercase tracking-widest text-[#dd9933] font-bold">
                Enterprise AI &amp; Digital Solutions
              </span>
              <h1 className="mt-4 text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl text-white">
                Our Agency Services
              </h1>
              <p className="mt-6 text-pretty text-lg leading-relaxed text-white/85">
                Methodical growth strategies, autonomous SEO/AEO/GEO, 24/7 AI Voice reception, and high-end digital design engineered for 100% Guaranteed ROI.
              </p>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-14 max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-widest text-[#8c742b] font-bold">
                Capabilities Portfolio
              </span>
              <h2 className="mt-2 text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl text-[#0504aa]">
                Core Capabilities
              </h2>
              <p className="mt-4 text-muted-foreground">
                Explore our 8 major specialized B2B channels built to capture search visibility and maximize conversions.
              </p>
            </div>

            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <div
                  key={service.slug}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0b3655]/5">
                      <img
                        src={service.img}
                        alt={service.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-7 pb-0">
                      <h3 className="text-xl font-bold tracking-tight text-[#0b3655]">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {service.description}
                      </p>
                    </div>
                  </div>
                  <div className="p-7 pt-6">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#0504aa] px-5 py-2.5 text-sm font-semibold text-[#0504aa] transition-colors hover:bg-[#0504aa] hover:text-white"
                    >
                      Explore Channel
                      <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
