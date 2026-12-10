import Link from 'next/link'
import { buildPageMetadata, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage } from '@/lib/hero-images'
import { allBlogPosts, blogCategories } from '@/lib/blog-data'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { BlogDirectory } from '@/components/blog-directory'

const hero = getHeroImage('hero-blog')
const pageUrl = `${SITE_URL}/blog`

export const metadata = buildPageMetadata({
  path: '/blog',
  title: 'SEO, AEO, GEO & Lead Gen Strategy Blog (20 Guides)',
  description:
    'Read 20 human-voiced guides on SEO, AEO, GEO, ChatGPT search, Bing Ads, 24/7 AI Voice, Next.js Core Web Vitals, Digital PR, and Monmouth County growth.',
  image: hero.publicPath,
  imageAlt: hero.alt,
})

const blogFaqs = [
  {
    question: 'What topics are covered across the 20 Lion Heart Advertising strategy guides?',
    answer:
      'Our 20-guide library maps directly across all 10 core growth disciplines: Local SEO & Lead Generation, Microsoft (Bing) Ads, Answer Engine & Generative Engine Optimization (AEO/GEO), llms.txt & Schema Markup, 24/7 Bilingual AI Voice & 60-second SMS Rescue, Next.js Core Web Vitals & Mobile UX, Digital PR & Earned Backlinks, Branding & Zero-Drop Redesign Migrations, Custom CRM AI Employees, Video SEO, and Human-Voice Content Clusters.',
  },
  {
    question: 'Are these articles written in a genuine human voice or mass-generated AI filler?',
    answer:
      'Every guide is written in straight-talking, candid human prose anchored in 15+ years running real campaigns across Atlantic Highlands, Monmouth County NJ, and Delray Beach FL—complete with honest cost breakdowns, comparison tables, and verifiable technical checklists.',
  },
  {
    question: 'How does this blog structure support SEO, AEO, and GEO rankings?',
    answer:
      'Each article follows a disciplined hub-and-spoke internal linking architecture connecting directly to its parent service page, complementary services, local Monmouth County town guides, DIY SOPs, and sibling posts—backed by BlogPosting, FAQPage, BreadcrumbList, and geo-anchored ImageObject JSON-LD.',
  },
]

export default function BlogIndexPage() {
  const cards = allBlogPosts.map((post) => {
    const img = getHeroImage(post.imageKey)
    return {
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      category: post.category,
      serviceSlug: post.serviceSlug,
      serviceLabel: post.serviceLabel,
      dateDisplay: post.dateDisplay,
      readingTime: post.readingTime,
      imgSrc: img.smallWebpPath,
      imgAlt: img.alt,
    }
  })

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['CollectionPage', 'Blog'],
        '@id': `${pageUrl}#blog`,
        url: pageUrl,
        name: 'Lion Heart Advertising SEO, AEO, GEO & AI Voice Strategy Blog',
        description:
          '20 human-voiced field guides covering lead generation, AI search citations, 24/7 voice capture, Next.js Core Web Vitals, and Monmouth County NJ local growth.',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        publisher: { '@id': `${SITE_URL}/#agency` },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        blogPost: allBlogPosts.slice(0, 6).map((p) => ({
          '@type': 'BlogPosting',
          headline: p.title,
          url: `${SITE_URL}/blog/${p.slug}`,
          datePublished: p.datePublished,
        })),
      },
      buildImageObjectSchema('hero-blog', pageUrl),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Strategy Blog', item: pageUrl },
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
        <PageHero
          imageKey="hero-blog"
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Strategy Blog' },
          ]}
          eyebrow="20 SERVICE-MAPPED FIELD GUIDES // ZERO FLUFF"
          title="SEO, AEO, GEO & Lead Generation Strategy Blog"
          lead="Twenty candid, human-written playbooks mapped directly across our ten growth disciplines—built to help Monmouth County NJ, South Florida, and nationwide owners win Google Search, ChatGPT citations, and every inbound phone call."
          primaryCta={{ label: 'Run Free Live AI Audit ↗', href: '/#ai-audit' }}
          secondaryCta={{ label: 'Call (732) 757-4841', href: 'tel:7327574841', isTel: true }}
        />

        <section className="lh-section-tint">
          <div className="lh-wrap">
            <BlogDirectory posts={cards} categories={blogCategories} />
          </div>
        </section>

        <section className="lh-section">
          <div className="lh-wrap-narrow">
            <article className="lh-prose">
              <p className="lh-eyebrow">EDITORIAL PHILOSOPHY // REAL ANSWERS OVER AI FILLER</p>
              <h2>Why Every Guide Here Connects Strategy Straight to Measurable ROI</h2>
              <p>
                Most agency blogs exist solely to check a monthly retainer box—publishing hollow 400-word essays that repeat obvious definitions while never giving you a formula, a realistic price benchmark, or a step you can execute on Monday morning. We publish the opposite. Every single one of the twenty guides above draws from fifteen-plus years running live campaigns out of our headquarters at <strong>66 West Washington Ave in Atlantic Highlands, NJ 07716</strong> and our hub in <strong>Delray Beach, FL</strong>.
              </p>
              <p>
                Whether you are diagnosing why an older WordPress website is failing Semrush text-to-HTML audits, mapping a zero-drop 301 redirect migration, launching lower-CPC Microsoft (Bing) Ads, or plugging a $100,000+ after-hours voicemail leak with a <Link href="/services/ai-voice-receptionist">24/7 bilingual AI Voice Receptionist</Link>, every guide connects directly to our core <Link href="/services">10 Agency Services</Link>, our <Link href="/locations">12 Monmouth County NJ Geo-Circumference Guides</Link>, and our free <Link href="/diy">DIY Outsourcing SOPs</Link>.
              </p>
              <h3>How to Use This 20-Guide Library Based on Your Biggest Bottleneck Today</h3>
              <p>
                If your phone is ringing less than competitors down Route 35 or Broad Street, start with our <Link href="/blog/local-seo-google-map-pack-20-mile-radius-monmouth-county">20-Mile Google Map Pack Guide</Link> and <Link href="/blog/how-to-rank-in-chatgpt-perplexity-google-ai-overviews">ChatGPT &amp; Google AI Overviews Playbook</Link>. If you already generate traffic and calls but feel revenue slipping away after 5:00 PM, read our <Link href="/blog/why-missed-calls-cost-local-businesses-thousands-ai-voice-fix">Missed-Call Cost Breakdown</Link> and <Link href="/blog/bilingual-ai-receptionist-60-second-missed-call-text-back">60-Second Missed-Call SMS Guide</Link>. And if you are planning a major site rebuild or rebrand, check our <Link href="/blog/rebranding-without-losing-google-rankings-or-local-equity">Zero-Drop 301 Migration SOP</Link> before changing a single URL.
              </p>
              <p>
                Every single guide in this library is structured cleanly for both human decision-makers and modern search crawlers—combining a 50-word AEO direct-answer summary at the top, real cost and ROI comparison tables, connected Schema.org JSON-LD entity graphs, geo-EXIF-optimized original photography, and deliberate hub-and-spoke internal links into our service channels and Monmouth County NJ location guides. Have a specific marketing challenge in Atlantic Highlands, Red Bank, Middletown, Holmdel, or Delray Beach you want us to dissect next? Call our editorial and engineering team directly at <a href="tel:7327574841">(732) 757-4841</a>.
              </p>
            </article>

            <div className="mt-14 border-t border-[#071a2f]/10 pt-12">
              <p className="lh-eyebrow">BLOG FAQ // QUICK ANSWERS</p>
              <h2 className="lh-h2">Frequently Asked Questions About Our Strategy Guides</h2>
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
      </main>
      <SiteFooter />
    </>
  )
}
