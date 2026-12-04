import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

const articles = [
  {
    id: 'post-cx',
    date: 'October 26, 2025',
    category: 'Lead Generation',
    author: 'Lion Heart Editorial',
    img: '/assets/blog-cx.jpg',
    alt: 'Using lead generation metrics and analytics to improve B2B customer experience and conversion rates',
    title: 'Using Lead Generation Metrics to Improve Customer Experience',
    content: (
      <>
        <p>
          Analyzing metrics is more than just tracking conversion percentages; it is about examining how users engage with your digital footprint. By aligning metrics with user actions, you can identify speed bottlenecks, confusing menus, or friction points in your signup sheets.
        </p>
        <h3 className="text-lg font-semibold text-foreground mt-6 mb-2">Aligning Tracking with the Customer Journey</h3>
        <p>
          Every customer goes through phases: Awareness, Consideration, and Action. Tracking specific parameters at each phase tells you where your prospective clients are dropping off:
        </p>
        <ul className="list-disc pl-5 mt-2 space-y-2 text-sm">
          <li><strong>Bounce Ratios:</strong> High bounces on landing pages mean your search copy doesn't align with what users see when they land.</li>
          <li><strong>Time on Site:</strong> Short session times mean your text copy isn't engaging or answering the visitors' questions quickly.</li>
          <li><strong>Form Fills:</strong> Abandoned signups usually suggest your forms ask for too much personal info too soon.</li>
        </ul>
        <h3 className="text-lg font-semibold text-foreground mt-6 mb-2">Actionable Optimization Steps</h3>
        <p>
          Minimize field inputs to increase conversion rates. Remove secondary navigation menus on localized landing pages to keep prospects focused on a single call to action. Test call buttons (e.g. &quot;Get Started&quot; vs. &quot;Request Free Quote&quot;) to see which wording matches client expectations.
        </p>
      </>
    ),
  },
  {
    id: 'post-effectiveness',
    date: 'October 26, 2025',
    category: 'Strategies',
    author: 'Lion Heart Editorial',
    img: '/assets/blog-metrics.jpg',
    alt: 'Measuring the effectiveness of lead generation strategies using CPL, CAC, and ROI attribution models',
    title: 'Measuring the Effectiveness of Lead Generation Strategies: A Comprehensive Guide',
    content: (
      <>
        <p>
          Many businesses waste ad budgets because they fail to tie their lead outputs back to actual acquisition costs. To establish an effective strategy, you must measure key performance indicators and trace them to marketing channels (search vs. social).
        </p>
        <h3 className="text-lg font-semibold text-foreground mt-6 mb-2">Key Metrics You Must Calculate</h3>
        <p>
          Ensure your tracking setup captures these three core parameters:
        </p>
        <ul className="list-disc pl-5 mt-2 space-y-2 text-sm">
          <li><strong>Cost Per Lead (CPL):</strong> Divide total ad channel spend by the number of captured leads. This determines your short-term funnel efficiency.</li>
          <li><strong>Lead-to-Customer Ratio:</strong> The percentage of leads that actually sign a contract or purchase. Determines the quality of the incoming calls.</li>
          <li><strong>Customer Acquisition Cost (CAC):</strong> Total campaign costs divided by new customers acquired. This must be lower than customer lifetime value (LTV).</li>
        </ul>
        <h3 className="text-lg font-semibold text-foreground mt-6 mb-2">Optimizing the Funnel</h3>
        <p>
          Identify underperforming keyword groups on Google Ads and reallocate that budget to high-converting local searches. Continually run A/B copy tests on form descriptions to drive down CPL while preserving candidate lead quality.
        </p>
      </>
    ),
  },
  {
    id: 'post-guide',
    date: 'October 26, 2025',
    category: 'Guides',
    author: 'Lion Heart Editorial',
    img: '/assets/blog-strategy.jpg',
    alt: 'Comprehensive guide to modern SEO, PPC, and content-based lead generation strategies',
    title: 'What is Lead Generation? A Comprehensive Guide',
    content: (
      <>
        <p>
          At its core, lead generation is the process of identifying, attracting, and nurturing prospective buyers to spark commercial interest in your services. Instead of cold calling, lead generation structures your digital footprint so that prospects find your company and request to talk to your team.
        </p>
        <h3 className="text-lg font-semibold text-foreground mt-6 mb-2">Primary Lead Gen Channels</h3>
        <p>
          Modern lead generation relies on a mix of search visibility and paid funnels:
        </p>
        <ul className="list-disc pl-5 mt-2 space-y-2 text-sm">
          <li><strong>Search Engine Optimization (SEO):</strong> Optimizing pages for commercial keywords. This drives inbound leads without paying per click.</li>
          <li><strong>Pay-Per-Click (PPC) Advertising:</strong> Running targeted keyword bids on Google/Bing to place your business at the top of search listings immediately.</li>
          <li><strong>Content Marketing:</strong> Offering premium ebooks, check-lists, or guides in exchange for client contact parameters.</li>
        </ul>
        <h3 className="text-lg font-semibold text-foreground mt-6 mb-2">Getting Started</h3>
        <p>
          Start by auditing your local directory presence (Yelp, Google Business Profile) and identifying the top 10 search phrases your local clients use. Build a clean, quick-loading landing page that answers these search queries, and add a simple call-to-action form to collect client name, phone, and email.
        </p>
      </>
    ),
  },
]

export const metadata = {
  title: 'Lead Gen & SEO Strategy Blog',
  description: 'Read our digital advertising blog for B2B guides, keyword research techniques, attribution models, and conversion rate optimization strategies.',
}

export default function BlogPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-background text-foreground min-h-screen pt-16 lg:pt-24 pb-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-[#8c742b]/30 bg-gradient-to-br from-[#0b132b] via-[#0b3655] to-[#0504aa] py-16 text-white lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto">
              <span className="font-mono text-xs uppercase tracking-widest text-[#dd9933] font-bold">
                Insights &amp; Strategy
              </span>
              <h1 className="mt-4 text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl text-white">
                Advertising &amp; Marketing Blog
              </h1>
              <p className="mt-6 text-pretty text-lg leading-relaxed text-white/85">
                Guides, metrics, and actionable advice to help optimize your customer experience and ROI.
              </p>
            </div>
          </div>
        </section>

        {/* Blog Content Section */}
        <section className="py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="space-y-16">
              {articles.map((art) => (
                <article
                  key={art.id}
                  id={art.id}
                  className="border-b border-border/60 pb-16 last:border-0 last:pb-0"
                >
                  <div className="mb-6 overflow-hidden rounded-2xl border border-border/60 bg-muted/30 shadow-sm">
                    <img
                      src={art.img}
                      alt={art.alt}
                      loading="lazy"
                      className="aspect-[16/9] w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-wrap gap-x-4 text-xs font-mono text-muted-foreground uppercase tracking-wider mb-4">
                    <span>📅 {art.date}</span>
                    <span>•</span>
                    <span>🏷️ {art.category}</span>
                    <span>•</span>
                    <span>👤 {art.author}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground leading-snug">
                    {art.title}
                  </h2>
                  <div className="mt-6 text-muted-foreground leading-relaxed space-y-4 text-base">
                    {art.content}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
