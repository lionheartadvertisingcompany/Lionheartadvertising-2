import Link from 'next/link'
import { buildPageMetadata, buildSpeakableSchema, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage } from '@/lib/hero-images'
import { buildArticleAuthorSchema } from '@/lib/authors'
import { allBlogPosts } from '@/lib/blog-data'
import { getBlogDiyMeta } from '@/lib/blog-diy-meta'
import { diyData } from '@/lib/diy-data'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { BlogDirectory, type BlogDiyItem, type DiySopSummary } from '@/components/blog-directory'

const hero = getHeroImage('hero-blog')
const pageUrl = `${SITE_URL}/blog`

export const metadata = buildPageMetadata({
  path: '/blog',
  title: `DIY & Industry Marketing Library: ${allBlogPosts.length} SEO, AEO & CRO Guides`,
  description: `Free marketing library with ${allBlogPosts.length} plain-English DIY, CRO & industry guides plus 9 SOPs for Google Maps, ChatGPT AI visibility, and 24/7 call rescue.`,
  image: hero.publicPath,
  imageAlt: hero.alt,
})

const blogFaqs = [
  {
    question: 'Can I really follow these guides and fix my Google Maps, website, and calls myself?',
    answer:
      'Yes. Every guide is organized into 7 clear tracks — 5 core DIY tracks (Site & Speed, Google & Maps, ChatGPT & AI, Calls & Follow-Up, Ads & Tracking) plus 2 industry playbook tracks covering Home Trades and Healthcare, Legal, Commercial & Local Pros — paired directly with our 9 free step-by-step SOP checklists and downloadable 2:3 visual blueprints.',
  },
  {
    question: 'Where should a local business owner start first if they feel overwhelmed?',
    answer:
      'Start with Track 01 (fix your mobile landing page clarity and speed) and Track 02 (verify and expand your Google Business Profile across a 20-mile radius). If your phone already rings but calls go to voicemail after 5:00 PM, jump straight to Track 04 to calculate your missed-call leak and turn on 60-second text-back.',
  },
  {
    question: 'Why does an advertising agency publish free DIY guides instead of gating everything?',
    answer:
      'Because informed business owners make our best long-term clients. Some owners want to learn and execute these systems themselves: and we genuinely want to help them stop overpaying for slow legacy retainers. Others read our checklists, see the depth of technical work required, and hire us month-to-month from $499/mo to build and run it for them.',
  },
]

export default function BlogIndexPage() {
  const diySopsBySlug: Record<string, DiySopSummary> = Object.fromEntries(
    Object.values(diyData).map((d) => [d.slug, { slug: d.slug, h1: d.h1 }]),
  )

  const items: BlogDiyItem[] = allBlogPosts.map((post) => {
    const meta = getBlogDiyMeta(post.slug)
    return {
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      category: post.category,
      serviceSlug: post.serviceSlug,
      serviceLabel: post.serviceLabel,
      dateDisplay: post.dateDisplay,
      readingTime: post.readingTime,
      trackId: meta.trackId,
      diyOutcome: meta.diyOutcome,
      diyLevel: meta.diyLevel,
      diyTime: meta.diyTime,
      startHere: meta.startHere,
      relatedDiySlug: post.relatedDiySlug,
      relatedDiyTitle: diySopsBySlug[post.relatedDiySlug]?.h1,
    }
  })

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['CollectionPage', 'Blog'],
        '@id': `${pageUrl}#blog`,
        url: pageUrl,
        name: 'Lion Heart Advertising DIY & Industry Marketing Library',
        description:
          `${allBlogPosts.length} plain-English DIY, CRO, and industry marketing guides with visual Pinterest blueprints, embeddable infographics, and 9 SOPs covering local SEO, ChatGPT AI visibility, and 24/7 missed-call recovery.`,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        publisher: { '@id': `${SITE_URL}/#agency` },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        speakable: buildSpeakableSchema(['h1', '.lh-prose p:first-of-type']),
        blogPost: allBlogPosts.slice(0, 6).map((p) => ({
          '@type': 'BlogPosting',
          headline: p.title,
          url: `${SITE_URL}/blog/${p.slug}`,
          image: `${SITE_URL}${getHeroImage(p.imageKey).publicPath}`,
          author: buildArticleAuthorSchema(),
          publisher: { '@id': `${SITE_URL}/#agency` },
          datePublished: p.datePublished,
        })),
      },
      buildImageObjectSchema('hero-blog', pageUrl),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'DIY Learning Library', item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: blogFaqs.map((f) => ({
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
        {/* Calm Warm-Paper Editorial Masthead — Guides Immediately Accessible */}
        <section className="lh-editorial-hero">
          <div className="lh-wrap">
            <nav aria-label="Breadcrumb" className="lh-crumb-ink">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#7a631f]">DIY Learning Library</span>
            </nav>

            <p className="lh-eyebrow">
              FREE DIY &amp; INDUSTRY LIBRARY · {allBlogPosts.length} ILLUSTRATED GUIDES + 9 STEP-BY-STEP SOPS
            </p>
            <h1 className="lh-h1-ink max-w-3xl">
              Learn &amp; Build Your Own Local Growth System.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#263b50] sm:text-lg">
              Written for business owners who want to understand, and fix, their own website speed, Google Maps ranking, ChatGPT visibility, and missed calls first. Follow any track below at your own pace, completely free.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#071a2f]/18 pt-5 sm:grid-cols-3 sm:gap-6">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c24e10]">
                  Step 01 · Diagnose Free
                </p>
                <p className="mt-1 text-sm text-[#263b50]">
                  Spot your biggest speed, schema, or call-capture leak first.
                </p>
                <Link href="/#ai-audit" className="lh-text-link mt-1 text-sm">
                  Open free live site scanner →
                </Link>
              </div>
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a631f]">
                  Step 02 · Fix It Yourself
                </p>
                <p className="mt-1 text-sm text-[#263b50]">
                  Pick the matching DIY track below and follow the step-by-step checklist.
                </p>
              </div>
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#071a2f]">
                  Step 03 · Outsource Only If Needed
                </p>
                <p className="mt-1 text-sm text-[#263b50]">
                  Prefer to stay on jobs? We automate the whole stack from $499/mo.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Categorized DIY Learning Tracks */}
        <section className="lh-section">
          <div className="lh-wrap">
            <BlogDirectory posts={items} diySopsBySlug={diySopsBySlug} />
          </div>
        </section>

        {/* Honest Editorial Note & FAQ */}
        <section className="lh-section-tint">
          <div className="lh-wrap-narrow">
            <article className="lh-prose">
              <p className="lh-eyebrow">OUR SERVICE PHILOSOPHY · HELP FIRST, ZERO PRESSURE</p>
              <h2>Why We Share Our Exact Playbooks Openly for Local Business Owners</h2>
              <p>
                Most agency blogs exist solely to check a monthly retainer box, publishing hollow 400-word essays that repeat obvious definitions while never giving you a formula, a realistic price benchmark, or a single step you can actually execute on Monday morning. We publish the opposite. Every guide in this library draws from 17+ years running live local campaigns out of our headquarters at <strong>66 West Washington Ave in Atlantic Highlands, NJ 07716</strong> and our hub in <strong>Delray Beach, FL</strong>.
              </p>
              <p>
                Whether you are fixing a slow WordPress website, verifying your <Link href="/diy/claim-google-map">Google Business Profile yourself</Link>, cleaning a <Link href="/diy/clean-phone-number">&ldquo;Spam Likely&rdquo; phone number</Link>, writing an <Link href="/diy/write-press-release">AP-style local press release</Link>, or checking if ChatGPT cites your services, our goal is simple: give you clear, jargon-free documentation you can actually use, paired with our free <Link href="/diy">9 DIY Step-by-Step SOPs</Link> and <Link href="/locations">32 NJ &amp; FL local market guides</Link>.
              </p>
              <h3>DIY vs. Done-For-You: How to Decide What Fits Your Schedule</h3>
              <p>
                If you have a few hours each week and enjoy owning every detail, use these {allBlogPosts.length} guides, visual blueprints, and nine checklists 100% free. If your calendar is already packed running crews, seeing patients, or quoting jobs, and you want the technical SEO, AEO/GEO schema, fast Next.js website, and <Link href="/services/ai-voice-receptionist">24/7 bilingual AI Voice Receptionist</Link> built and automated for you month-to-month, reach out whenever you&apos;re ready.
              </p>
            </article>

            <div className="mt-12 border-t border-[#071a2f]/18 pt-10">
              <p className="lh-eyebrow">DIY LIBRARY FAQ · QUICK ANSWERS</p>
              <h2 className="lh-h2">Common Questions About Using These Guides</h2>
              <div className="lh-faq-list mt-6">
                {blogFaqs.map((faq, idx) => (
                  <details key={faq.question} className="lh-faq" open={idx === 0}>
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Single Clear Non-Pushy Closing Action */}
        <section className="lh-section-navy">
          <div className="lh-wrap">
            <div className="max-w-2xl">
              <p className="lh-eyebrow-gold">WANT A SECOND PAIR OF EYES ON YOUR SITE?</p>
              <h2 className="lh-h2-light">
                Run Your Free Live Site Scan, Then Fix It Yourself or Hand It Off.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-white/85">
                Get an instant report showing your live speed, schema, llms.txt, and call-capture gaps in seconds, with zero email gate required.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
                <Link href="/#ai-audit" className="lh-btn-primary w-full sm:w-auto">
                  Run Your Free Live Site Audit →
                </Link>
                <a
                  href="tel:7327574841"
                  className="lh-text-link-light justify-center sm:justify-start"
                >
                  Or call (732) 757-4841
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
