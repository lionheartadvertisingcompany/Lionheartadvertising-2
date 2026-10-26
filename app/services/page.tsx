import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const services = [
  {
    slug: 'digital-marketing',
    icon: '🚀',
    title: 'Digital Marketing & Growth',
    description: 'Predictable client acquisition pipelines utilizing custom SEO authority building, Google Search/Bing SEM, and paid social targeting.',
  },
  {
    slug: 'branding-design',
    icon: '🎨',
    title: 'Branding & Creative Design',
    description: 'Establish corporate identity, memorable messaging styles, professional brand guidelines, and B2B marketing collaterals.',
  },
  {
    slug: 'web-development',
    icon: '💻',
    title: 'Web Development & CRO',
    description: 'Semantic web coding, e-commerce architectures, and conversion audits optimized for fast page loads and Core Web Vitals.',
  },
  {
    slug: 'public-relations',
    icon: '📰',
    title: 'Public Relations & Earned Media',
    description: 'Press release wires, thought leadership columns, media relations pitching, and high-authority earned backlink placements.',
  },
  {
    slug: 'strategy-analytics',
    icon: '📊',
    title: 'Strategy & Analytics',
    description: 'Competitor market research, GA4 dashboards, user conversion funnel mappings, and B2B closed-loop attribution modeling.',
  },
  {
    slug: 'custom-app-development',
    icon: '📱',
    title: 'Custom App Development',
    description: 'SaaS platform design, native mobile apps coding, custom chatbot integrations, and documented API integrations.',
  },
  {
    slug: 'video-production',
    icon: '🎥',
    title: 'Professional Video Production',
    description: 'High-conversion commercial video ads, animated explainers, UGC visuals, sound editing, and YouTube video search indexing.',
  },
  {
    slug: 'content-creation',
    icon: '✍️',
    title: 'Content Creation',
    description: 'Authority writing blogs, B2B topic cluster architectures, visual infographics, and multi-channel content repurposing strategies.',
  },
]

export const metadata = {
  title: 'Digital Marketing & SEO Services',
  description: 'Explore our B2B digital marketing services: SEO, web design, PR, video production, strategy consulting, and custom software apps to maximize ROI.',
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
              <span className="font-mono text-xs uppercase tracking-widest text-primary font-bold">
                Capabilities Portfolio
              </span>
              <h2 className="mt-2 text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl text-foreground">
                Core Capabilities
              </h2>
              <p className="mt-4 text-muted-foreground">
                Explore our 8 major specialized B2B channels built to capture search visibility and maximize conversions.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <div
                  key={service.slug}
                  className="flex flex-col justify-between rounded-2xl border border-border/60 bg-card p-8 transition-transform hover:-translate-y-1 hover:shadow-lg"
                >
                  <div>
                    <span className="text-4xl" role="img" aria-label={service.title}>
                      {service.icon}
                    </span>
                    <h3 className="mt-6 text-xl font-semibold tracking-tight text-foreground">
                      {service.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                  <div className="mt-8">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 rounded-full border border-primary text-primary px-5 py-2.5 text-sm font-medium transition-colors hover:bg-primary hover:text-primary-foreground w-full justify-center"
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
