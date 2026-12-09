import { notFound } from 'next/navigation'
import { buildPageMetadata } from '@/lib/seo'
import { diyData } from '@/lib/diy-data'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { ServiceFaq } from '@/app/services/[slug]/faq'
import { DiyChecklist } from './checklist'
import { ArrowUpRight } from 'lucide-react'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return Object.keys(diyData).map((slug) => ({
    slug,
  }))
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const guide = diyData[slug]
  if (!guide) return {}

  return buildPageMetadata({
    path: `/diy/${slug}`,
    title: guide.metaTitle,
    description: guide.metaDesc,
    type: 'article',
  })
}

export default async function DiyDetailsPage({ params }: PageProps) {
  const { slug } = await params
  const guide = diyData[slug]
  if (!guide) {
    notFound()
  }

  // Generate structured FAQ schema
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': guide.faqs.map((f) => ({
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
                {guide.tagline || 'DIY Outsourcing blueprint'}
              </span>
              <h1 className="mt-4 text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl text-white">
                {guide.h1 || guide.metaTitle.split('|')[0].strip()}
              </h1>
              <p className="mt-6 text-pretty text-lg leading-relaxed text-white/85">
                {guide.lead}
              </p>
            </div>
          </div>
        </section>

        {/* The Hook / Burn Statement */}
        <section className="py-16 border-b border-border/60">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <article className="lh-prose">
              <h2>{guide.burnTitle || 'The Agency Middleman Mark-up'}</h2>
              {guide.burnParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <p>
                Whether you are running a business in{' '}
                <a href="/locations/atlantic-highlands-nj">Atlantic Highlands</a>,{' '}
                <a href="/locations/middletown-nj">Middletown</a>,{' '}
                <a href="/locations/red-bank-nj">Red Bank</a>,{' '}
                <a href="/locations/holmdel-hazlet-nj">Holmdel</a>, or Delray Beach, following the exact brief and verification steps below saves you thousands in unnecessary agency markups. And whenever you want Lion Heart Advertising to automate your entire SEO, AEO, GEO, and 24/7 AI Voice stack on a simple month-to-month plan ($499–$995/mo), call{' '}
                <a href="tel:7327574841">(732) 757-4841</a>.
              </p>
              <h3>Three Quality-Control Rules Before Approving Any Freelance Order</h3>
              <p>
                Even top-rated marketplace freelancers work faster and cleaner when they know the client checks deliverables thoroughly. Before accepting any finished gig, verify three basics: first, confirm all edits are applied directly to your owned accounts rather than hidden inside a third-party vendor dashboard; second, test mobile speed, clickable phone links, and structured data with free browser tools so nothing broke during implementation; and third, document the baseline metrics (rankings, calls, or load time) in a simple spreadsheet so you can measure true return on investment thirty days later. Keeping clean written records of every outsourced task also makes future audits, site migrations, and AI search upgrades dramatically faster.
              </p>
            </article>
          </div>
        </section>

        {/* Step-by-Step Instructions */}
        <section className="py-20 border-b border-border/60">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="mb-14">
              <span className="font-mono text-xs uppercase tracking-widest text-primary font-bold">
                Workflow execution
              </span>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
                Step-by-Step Instructions
              </h2>
            </div>

            <div className="space-y-8">
              {guide.steps.map((step, idx) => (
                <div key={idx} className="flex gap-6 items-start border-b border-border/40 pb-8 last:border-0 last:pb-0">
                  <div className="flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-sm flex-shrink-0 shadow-sm">
                    {step.number || (idx + 1)}
                  </div>
                  <div>
                    {step.title && (
                      <h3 className="text-xl font-semibold text-foreground tracking-tight mb-2">
                        {step.title}
                      </h3>
                    )}
                    <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-line">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Legiit Affiliate Bridge */}
        {guide.legiitLink && (
          <section className="py-16 border-b border-border/60 bg-muted/20">
            <div className="mx-auto max-w-3xl px-4 sm:px-6">
              <div className="rounded-2xl border border-primary/30 bg-card p-8 shadow-sm space-y-6">
                <h3 className="text-2xl font-semibold tracking-tight text-foreground">
                  {guide.legiitTitle || 'Outsource this step directly on Legiit'}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-line">
                  {guide.legiitDesc || 'Buy vetted services directly from freelancers on Legiit without monthly retainers.'}
                </p>
                <div className="pt-2">
                  <a
                    href={guide.legiitLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 w-full sm:w-auto"
                  >
                    Find Vetted Freelancers on Legiit
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Vetting Checklist */}
        {guide.checklist && guide.checklist.length > 0 && (
          <section className="py-20 border-b border-border/60">
            <div className="mx-auto max-w-3xl px-4 sm:px-6">
              <div className="mb-10">
                <span className="font-mono text-xs uppercase tracking-widest text-primary font-bold">
                  Quality Assurance
                </span>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
                  Freelancer Vetting & QA Checklist
                </h2>
              </div>
              <DiyChecklist items={guide.checklist} />
            </div>
          </section>
        )}

        {/* FAQ Accordion Section */}
        {guide.faqs && guide.faqs.length > 0 && (
          <section className="py-20">
            <div className="mx-auto max-w-3xl px-4 sm:px-6">
              <div className="text-center mb-12">
                <span className="font-mono text-xs uppercase tracking-widest text-primary font-bold">
                  FAQ & AEO
                </span>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
                  Frequently Asked Questions
                </h2>
              </div>
              <ServiceFaq faqs={guide.faqs} />
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  )
}
