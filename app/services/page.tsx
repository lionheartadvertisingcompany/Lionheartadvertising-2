import { buildPageMetadata } from '@/lib/seo'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import Link from 'next/link'

const services = [
  {
    slug: 'ai-voice-receptionist',
    img: '/assets/service-custom-app.jpg',
    alt: '24/7 Bilingual AI Voice Receptionist and 60-Second Missed-Call SMS Text-Back Rescue by Lion Heart Advertising',
    title: '24/7 AI Voice & Missed-Call Rescue',
    description:
      'Bilingual English/Spanish AI Voice Receptionist, under-60-second missed-call SMS text-back, Google Business Profile, and 5-star reviews from $499/mo.',
  },
  {
    slug: 'aeo-geo-ai-search',
    img: '/assets/service-seo-ranking.jpg',
    alt: 'Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), and ChatGPT Citation Engine',
    title: 'AEO, GEO & ChatGPT Citations',
    description:
      'Get cited by name in ChatGPT, Perplexity, Gemini, and Google AI Overviews with validated JSON-LD, llms.txt, and Next.js engineering from $995/mo.',
  },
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

export const metadata = buildPageMetadata({
  path: '/services',
  title: 'SEO, AEO, Web Design & AI Voice Services | Lion Heart',
  description:
    'Explore AI-first digital marketing services in Atlantic Highlands, NJ & Delray Beach, FL: SEO, AEO, GEO, Next.js web design, PR, and AI Voice.',
})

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
                Explore our 10 specialized B2B and local AI growth channels built to capture search visibility, earn ChatGPT and Perplexity citations, answer inbound calls 24/7, and maximize conversions across Atlantic Highlands, Monmouth County, and Delray Beach.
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
                        width={1000}
                        height={700}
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
                      className="block w-full rounded-full border border-[#0504aa] px-5 py-2.5 text-center text-sm font-semibold text-[#0504aa] hover:bg-[#0504aa] hover:text-white"
                    >
                      Explore Channel →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-20 border-t border-[#0504aa]/15 pt-16">
              <article className="lh-prose mx-auto max-w-4xl">
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#8c742b]">
                  BUYER’S GUIDE // CHOOSING THE RIGHT GROWTH STACK IN MONMOUTH COUNTY &amp; SOUTH FLORIDA
                </p>
                <h2>How Our Eight Marketing Channels Work Together Without Bloated Retainers</h2>
                <p>
                  Most business owners we meet around Atlantic Highlands, Red Bank, Middletown, and Delray Beach do not suffer from a lack of marketing options—they suffer from fragmented vendors who refuse to talk to one another. One freelancer built a sluggish WordPress theme four years ago. A second agency bills $2,500 a month for generic SEO reports. A third vendor handles Google Ads without ever fixing the broken landing page absorbing those clicks. Meanwhile, nobody notices that 35% of inbound phone calls roll straight to voicemail after 5:00 PM.
                </p>
                <p>
                  At Lion Heart Advertising, every service channel above plugs into one unified, ROI-accountable growth ecosystem. Rather than charging you separate agency retainers to patch disconnected tools, we automate the technical heavy lifting—On-Page SEO, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), AI Optimization (AIO), Core Web Vitals performance, and 24/7 bilingual AI Voice call capture—so your fixed monthly investment stays transparent and predictable starting at $499 to $995/month.
                </p>

                <h3>Where Automation Owns the Heavy Lifting—And Where Senior Humans Still Win</h3>
                <p>
                  Modern search engines and AI models like ChatGPT, Perplexity, Google AI Overviews, and Gemini reward technical clarity and real human authority equally. That is why we split our execution cleanly into two halves:
                </p>
                <ul>
                  <li>
                    <strong>Automated Technical &amp; Conversion Infrastructure:</strong> Semantic Next.js web builds targeting 100/100 Core Web Vitals, Schema.org JSON-LD entity graphs (LocalBusiness, Service, FAQPage, GeoCircle, Offer), <code>llms.txt</code> indexing, clean text-to-HTML ratios, automated Google Business Profile upkeep, 5-star review velocity, and 24/7 AI Voice + under-60-second missed-call SMS text-back.
                  </li>
                  <li>
                    <strong>High-Leverage Human Strategy &amp; Creative Execution:</strong> Direct-response positioning, corporate branding and visual identity, AP-style Digital PR and earned backlink outreach, commercial video storytelling, closed-loop GA4/CPA analytics, and real local market knowledge built over 15+ years serving{' '}
                    <Link href="/locations">Atlantic Highlands and Monmouth County, NJ</Link> alongside Delray Beach, FL.
                  </li>
                </ul>

                <blockquote>
                  <strong>Not Sure Which Channel to Start With?</strong> Almost every local service business sees its fastest return in the same order: first, plug missed calls and fix your Google Business Profile ($499/mo); second, upgrade to a fast, AEO/GEO-ready website architecture ($995/mo); third, layer in Digital PR, earned links, and targeted ads once every click converts profitably.
                </blockquote>

                <h3>Serving Our 20-Mile Atlantic Highlands, NJ Circumference and Nationwide Clients</h3>
                <p>
                  Whether you run a local trade business off Route 35 in{' '}
                  <Link href="/locations/middletown-nj">Middletown</Link>, a medical or legal firm on Broad Street in{' '}
                  <Link href="/locations/red-bank-nj">Red Bank</Link>, a luxury remodeling or advisory practice in{' '}
                  <Link href="/locations/rumson-fair-haven-nj">Rumson and Fair Haven</Link>, a B2B team inside Bell Works in{' '}
                  <Link href="/locations/holmdel-hazlet-nj">Holmdel</Link>, or a multi-location company scaling across South Florida and the Northeast, we tailor every scope strictly around measurable Cost Per Acquisition and net profit.
                </p>
                <h3>Why Month-to-Month Accountability Beats Every 12-Month Retainer</h3>
                <p>
                  When an agency requires a twelve-month commitment and $20,000 upfront before proving a single lead, all the risk sits on your shoulders. By automating the technical foundation (Next.js performance, semantic SEO, AEO, GEO, llms.txt, and 24/7 AI Voice call handling), we launch fast, keep monthly costs grounded at $499 to $995/month, and let real inbound phone calls and booked calendar appointments earn your renewal every thirty days.
                </p>
                <p>
                  Every channel in our portfolio—from Search Engine Optimization, <Link href="/services/ai-voice-receptionist">24/7 AI Voice Receptionists</Link>, and <Link href="/services/aeo-geo-ai-search">AEO &amp; GEO ChatGPT Citation Engineering</Link> to Next.js Web Development, Corporate Branding, Public Relations, Strategy Analytics, Custom AI Apps, Video Production, and Authority Content Creation—is built with one standard: full asset ownership for the client, transparent attribution from first search impression to closed invoice, and human-written clarity that converts neighbors across Atlantic Highlands, Monmouth County, and Delray Beach. You also get direct access to senior strategists who explain every metric in plain English, show you exact call and citation logs each month, and never hide performance behind confusing vanity dashboards. Every deliverable is verified against Google Search Essentials, Bing Webmaster Guidelines, and modern LLM crawler standards before launch, ensuring fast Core Web Vitals, clean structured data, and compounding local search equity from week one across both traditional Google rankings and modern AI answer engines like ChatGPT, Perplexity, and Gemini. Call us directly at{' '}
                  <a href="tel:7327574841">(732) 757-4841</a>, run our{' '}
                  <Link href="/#ai-audit">Free Instant AI &amp; AEO Visibility Scanner</Link>, or inspect proven results on our{' '}
                  <Link href="/showcase">Client Showcase</Link>.
                </p>
              </article>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
