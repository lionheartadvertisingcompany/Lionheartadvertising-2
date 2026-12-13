import Link from 'next/link'
import { buildPageMetadata, buildSpeakableSchema, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage } from '@/lib/hero-images'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { ShowcaseGrid, type ShowcaseCase } from '@/components/showcase-grid'
import { InlineAuditCapture } from '@/components/inline-audit-capture'
import { InterlinkMesh } from '@/components/interlink-mesh'

const hero = getHeroImage('hero-showcase')
const pageUrl = `${SITE_URL}/showcase`

const cases: ShowcaseCase[] = [
  {
    id: 'safebound-realty',
    img: '/images/heroes/case-safebound-realty-wpb-fl-sm.webp',
    alt: 'Safebound Realty South Florida waterfront luxury estate brokerage platform, custom CRM, and Gemini AI suite case study',
    category: 'Next.js Brokerage, CRM & AI',
    filterGroup: 'platform',
    metric: '84 Pages · 60 APIs',
    title: 'Safebound Realty',
    goal: 'Unify a South Florida luxury brokerage, white-glove relocation brand, custom Agent/Broker CRM, Client Portal, and Florida Realtors legal paperwork under one roof.',
    results:
      'Shipped 84 App Router pages, 60 APIs, 23 Supabase RLS migrations, Form Simplicity partner listing, Gemini AI studio, Python CMA engine, and 7 n8n/Twilio workflows.',
    ctaLabel: 'Read Full Safebound Realty Case',
    ctaHref: '/showcase/safebound-realty',
    liveUrl: 'https://www.safeboundrealty.com',
  },
  {
    id: 'movers-to-trust',
    img: '/images/heroes/case-movers-to-trust-saas-directory-sm.webp',
    alt: 'Movers To Trust nationwide FMCSA verified moving companies directory and B2B carrier SaaS case study',
    category: 'National SaaS & Directory',
    filterGroup: 'platform',
    metric: '22,480 Movers · 512 SSG',
    title: 'Movers To Trust',
    goal: 'Build a nationwide consumer-protection moving directory and recurring B2B carrier SaaS countering broker bait-and-switch quotes.',
    results:
      'Launched 22,480 FMCSA/state carrier profiles across 51 US jurisdictions, 512 Next.js SSG pages, 112 editorial articles, AI vetting tools, and live PayPal/card billing.',
    ctaLabel: 'Read Full Movers To Trust Case',
    ctaHref: '/showcase/movers-to-trust',
    liveUrl: 'https://www.moverstotrust.com',
  },
  {
    id: 'best-american-van-lines',
    img: '/images/heroes/case-best-american-van-lines-funnel-sm.webp',
    alt: 'Best American Van Lines interstate moving lead generation funnel, 50-item cost calculator, and Granot CRM case study',
    category: 'PPC Funnel & Granot CRM',
    filterGroup: 'funnel',
    metric: '34 SSG · 60+ UTM Flows',
    title: 'Best American Van Lines',
    goal: 'Rebrand a single-carrier moving funnel into an interstate mover comparison platform with clean Google/Microsoft Ads attribution and zero bot leads.',
    results:
      'Deployed 34 SSG pages, 50-item Haversine cost calculator, 3-step ZIP funnel, 60+ UTM message-match variants, anti-fraud Granot CRM routing, and 6 fixed analytics trackers.',
    ctaLabel: 'Read Full Moving Funnel Case',
    ctaHref: '/showcase/best-american-van-lines',
    liveUrl: 'https://www.bestmovingvanline.com',
  },
  {
    id: 'diversified',
    img: '/images/heroes/case-diversified-roofing-fl-sm.webp',
    alt: 'Diversified Roofing Solutions Jupiter Florida Next.js rebuild, calculators, Voice AI, and GBP overhaul case study',
    category: 'Next.js, AI & Funnel Overhaul',
    filterGroup: 'funnel',
    metric: '93-96 PSI · $45.81 CPA',
    title: 'Diversified Roofing Solutions',
    goal: 'Replace a slow WordPress site, stop lead leaks, clean 113 broken GBP services, and unify 4-county South Florida paid search, CRM, and 24/7 AI intake.',
    results:
      'Built 280 SSG pages hitting 93-96 PageSpeed (69% smaller payload), 3 roof calculators, 1.07s GHL API v2 Voice AI sync, 385 GBP photos, and $45.81 blended Ads CPA.',
    ctaLabel: 'Read Full Diversified Case Study',
    ctaHref: '/showcase/diversified-roofing',
    liveUrl: 'https://www.diversifiedroofingfl.com/',
  },
  {
    id: 'safebound-junk-removal',
    img: '/assets/case-safebound-card.webp',
    alt: 'Safebound Junk Removal West Palm Beach Astro website, 2-step guided quote funnel, and 38-city local SEO case study',
    category: 'Astro SSG & 38-City SEO',
    filterGroup: 'platform',
    metric: '70 Pages · 0 Errors',
    title: 'Safebound Junk Removal',
    goal: 'Launch a conversion-first website and 25-mile Palm Beach County local SEO footprint built to compete head-to-head with national hauling franchises.',
    results:
      'Shipped 70 Astro static pages (38 unique city pages at 96%+ uniqueness), a 2-step ZIP quote funnel, 18-cu-yd estimator, 17 geo-EXIF WebPs, and 0 audit errors (awaiting DNS cutover).',
    ctaLabel: 'Read Full Safebound Junk Case',
    ctaHref: '/showcase/safebound-junk-removal',
  },
  {
    id: 'barba-shop',
    img: '/assets/case-barba-shop-card.webp',
    alt: 'Barba Shop West Palm Beach bilingual English, Spanish, and Sign Language Next.js website and GBP funnel case study',
    category: 'Bilingual Local SEO & GBP',
    filterGroup: 'seo',
    metric: 'Bilingual · 5.0★ (5,061)',
    title: 'Barba Shop (West Palm Beach)',
    goal: 'Create a fast bilingual English, Spanish, and Sign Language web presence funneling West Palm Beach searches straight into phone calls and Google Maps.',
    results:
      'Launched live Next.js 16 heritage site with transparent 8-service menu ($20-$55), click-to-call CTAs, 4-node JSON-LD @graph, llms.txt, and direct GBP directions routing.',
    ctaLabel: 'Read Full Barba Shop Case Study',
    ctaHref: '/showcase/barba-shop',
    liveUrl: 'https://www.barbashopwpb.com/',
  },
  {
    id: 'palm-beach-truck-scale',
    img: '/images/heroes/case-palm-beach-truck-scale-wpb-fl-sm.webp',
    alt: 'Palm Beach Truck Weigh Scale West Palm Beach Local SEO, GBP alignment, and 5-schema JSON-LD upgrade case study',
    category: 'Local SEO & 5-Schema AEO',
    filterGroup: 'seo',
    metric: '5 Schemas · 0 Downtime',
    title: 'Palm Beach Truck Weigh Scale',
    goal: 'Upgrade a live 24/7 automated commercial truck weigh station app for Local SEO, GBP NAP alignment, and AI discovery without touching live kiosk APIs.',
    results:
      'Shipped global GBP NAP + embedded map, 5 sitewide JSON-LD schemas (50-mi GeoCircle + $20 Offer), unified logos/alt text across 7 files, and 28/28 clean Next.js routes.',
    ctaLabel: 'Read Full Truck Scale Case Study',
    ctaHref: '/showcase/palm-beach-truck-scale',
    liveUrl: 'https://palmbeachtruckscale.com',
  },
  {
    id: 'tech-service-today',
    img: '/images/heroes/case-tech-service-today-fl-sm.webp',
    alt: 'Tech Service Today Boynton Beach custom Next.js 15 nationwide IT field dispatch and Leaflet GPS platform prototype case study',
    category: 'Custom Dispatch Prototype',
    filterGroup: 'platform',
    metric: '14 Modules · Prototype',
    title: 'Tech Service Today',
    goal: 'Model a custom-owned nationwide 24/7 IT field-dispatch platform consolidating six legacy SaaS tools (dispatch, CRM, comms, and billing) into one workspace.',
    results:
      'Built an interactive Next.js 15 / Leaflet GPS pre-production prototype with 4 dispatch views, Haversine skill matching, mobile tech portal, quoting, and QuickBooks JSON preview (0 TS errors).',
    ctaLabel: 'Read Full Tech Service Case',
    ctaHref: '/showcase/tech-service-today',
    liveUrl: 'https://techservicetoday.com',
  },
  {
    id: 'aastro',
    img: '/images/heroes/case-aastro-roofing-fl-sm.webp',
    alt: 'AASTRO Roofing Company Delray Beach SEO and SEM local search marketing case study',
    category: 'SEO & SEM',
    filterGroup: 'seo',
    metric: '+300% Organic • -$50+ CPA',
    title: 'AASTRO Roofing',
    goal: 'Scale local lead calls for a residential roofing company while slashing bloated paid search acquisition costs.',
    results:
      'Organic rankings jumped 300% across the target service radius while paid Cost Per Acquisition fell by more than $50 per conversion.',
    ctaLabel: 'Read Full AASTRO Case Study',
    ctaHref: '/showcase/aastro-roofing',
  },
  {
    id: 'bigapple',
    img: '/images/heroes/case-big-apple-bazaar-fl-sm.webp',
    alt: 'The Big Apple Shopping Bazaar regional paid ads and Bing local marketing case study',
    category: 'Bing & Google SEM',
    filterGroup: 'sem',
    metric: 'Lower CPC • Higher Traffic',
    title: 'The Big Apple Shopping Bazaar',
    goal: 'Drive regional foot traffic and merchant inquiries to a high-volume Delray Beach jewelry exchange and bazaar venue.',
    results:
      'Engineered high-CTR Microsoft (Bing) and Google localized search ads paired with directory hygiene, boosting seasonal visitor volume at lower CPCs.',
    ctaLabel: 'Read Full Bing SEM Case Study',
    ctaHref: '/showcase/big-apple-shopping-bazaar',
  },
  {
    id: 'dragon',
    img: '/images/heroes/case-dragon-drops-coffee-nj-sm.webp',
    alt: 'Dragon Drops Coffee specialty beverage brand identity and packaging architecture case study',
    category: 'Branding & Packaging',
    filterGroup: 'branding',
    metric: 'Executive Pitch Approved',
    title: 'Dragon Drops Coffee',
    goal: 'Create a high-impact visual identity and packaging architecture for an ambitious specialty beverage brand.',
    results:
      'Delivered complete brand positioning, logo architecture, and tactile package mockups pitched directly to Shannon Lee featuring Bruce Lee.',
    ctaLabel: 'See Branding & Creative Design',
    ctaHref: '/services/branding-design',
  },
  {
    id: 'panchos',
    img: '/images/heroes/case-los-panchos-restaurant-fl-sm.webp',
    alt: 'Local Restaurant Grand Opening SEO maps and social launch case study',
    category: 'Local SEO & Launch',
    filterGroup: 'branding',
    metric: 'Packed Opening Week',
    title: 'Los Panchos Restaurant Launch',
    goal: 'Build immediate local awareness, visual identity, and Map Pack dominance for a neighborhood restaurant grand opening.',
    results:
      'Created signature mascot branding, verified Google Maps footprint, conversion landing page, and local launch campaigns driving packed tables.',
    ctaLabel: 'See Hospitality & Local Launch SEO',
    ctaHref: '/industries/real-estate-commercial-hospitality',
  },
  {
    id: 'fred',
    img: '/images/heroes/case-real-estate-auctioneer-nj-sm.webp',
    alt: 'Real Estate Auctioneer local directory optimization and search engine visibility case study',
    category: 'Zero-to-One SEO',
    filterGroup: 'seo',
    metric: 'Page-1 Local Visibility',
    title: 'Real Estate Auctioneer SEO',
    goal: 'Establish prominent local search visibility from zero online presence for an independent real estate auctioneer.',
    results:
      'Built clean semantic architecture, structured Schema.org entity markup, and verified local citations capturing page-one geographic rankings.',
    ctaLabel: 'See AEO, GEO & Local Search',
    ctaHref: '/services/aeo-geo-ai-search',
  },
]

const technicalBenchmarks = [
  { label: '4-Pillar Technical Audit Score', value: '100 / 100', sub: 'Zero P0 issues • Zero orphan routes' },
  { label: 'Average Server TTFB', value: '< 120ms', sub: 'Sub-second Next.js SSR vs. 1–3s WP rivals' },
  { label: 'AI Agent Readiness', value: '100% Parity', sub: 'llms.txt + llms-full.txt + native .md routes' },
  { label: 'Verified Google Rating', value: '5.0 ★', sub: '7 verified Google reviews • Atlantic Highlands HQ' },
]

const showcaseFaqs = [
  {
    question: 'What commercial KPIs does Lion Heart track on every client engagement?',
    answer:
      'Every campaign is measured by four hard business numbers: local Google Map Pack grid positions across target towns, named citations inside ChatGPT, Perplexity, and Google AI Overviews, live answered and <60s SMS-rescued inbound phone calls, and net Cost Per Acquisition (CPA).',
  },
  {
    question: 'Can these exact frameworks work for my industry across a 25-mile Monmouth & Central NJ radius?',
    answer:
      'Yes. Whether you operate a roofing, HVAC, plumbing, or remodeling trade, medical or dental practice, law firm, restaurant, or B2B advisory across Atlantic Highlands, Middletown, Red Bank, Rumson, Holmdel, Freehold, Belmar, Edison, or Staten Island, our technical SEO/AEO/GEO foundation and 24/7 AI call capture adapt directly to your local buyers.',
  },
]

export const metadata = buildPageMetadata({
  path: '/showcase',
  title: 'Client Portfolio, Next.js Builds & ROI Cases | Lion Heart',
  description:
    'Verified NJ, FL & national portfolio: custom Next.js CRMs, 22,480-mover SaaS, 93-96 PageSpeed builds, 38-city Astro SEO, +300% rank lifts & lower CPA.',
  image: hero.publicPath,
  imageAlt: hero.alt,
})

export default function ShowcasePage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Lion Heart Advertising Client Case Studies & ROI Results',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        speakable: buildSpeakableSchema(['h1', '.lh-prose p:first-of-type']),
      },
      buildImageObjectSchema('hero-showcase', pageUrl),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Client Showcase', item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: showcaseFaqs.map((f) => ({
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
          imageKey="hero-showcase"
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Client Showcase' },
          ]}
          eyebrow="VERIFIED CLIENT PORTFOLIO // NEW JERSEY & FLORIDA"
          title="Real Turnarounds, Lower CPA & Measurable ROI"
          lead="Vanity impression decks don’t pay payroll. Filter verified client engagements by channel: plus inspect our live 100/100 SEO, AEO, GEO & Next.js technical benchmarks."
          primaryCta={{ label: 'Get My Free Portfolio Audit ↓', href: '#inline-audit' }}
          secondaryCta={{ label: 'Call (732) 757-4841', href: 'tel:7327574841', isTel: true }}
          quickProof={[
            { value: '13 Verified Builds', label: 'NJ, FL & nationwide proof' },
            { value: '93-96 PSI', label: 'Verified mobile/desktop builds' },
            { value: '100% Owned', label: 'Zero lock-in · Zero fake claims' },
          ]}
        />

        <section className="lh-section-tint">
          <div className="lh-wrap">
            <div className="max-w-2xl">
              <p className="lh-eyebrow">CHANNEL-SEGMENTED PROOF PORTFOLIO</p>
              <h2 className="lh-h2">Thirteen Verified NJ, FL &amp; Nationwide Client Builds</h2>
              <p className="mt-2 text-sm text-[#3f5368]">
                Filter by engineering or growth channel below to inspect live platforms, custom CRMs, local SEO rollouts, and verified ROI turnarounds.
              </p>
            </div>

            <ShowcaseGrid cases={cases} />
          </div>
        </section>

        {/* Live Technical AEO / GEO & Speed Proof Strip */}
        <section className="border-y border-[#0504aa]/15 bg-[#071a2f] py-14 text-white">
          <div className="lh-wrap">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="lh-eyebrow-gold">LIVE ENGINEERING BENCHMARK // WE EAT OUR OWN COOKING</p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Inspect Our Own Live AEO, GEO &amp; Next.js Architecture Proof
                </h2>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href="/llms.txt"
                  className="inline-flex min-h-[44px] items-center rounded-full border border-white/25 px-4 py-2 font-mono text-xs font-bold text-[#e8b84b] hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8b84b]"
                >
                  Inspect /llms.txt ↗
                </a>
                <a
                  href="/showcase.md"
                  className="inline-flex min-h-[44px] items-center rounded-full border border-white/25 px-4 py-2 font-mono text-xs font-bold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8b84b]"
                >
                  View This Page as .md ↗
                </a>
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {technicalBenchmarks.map((b) => (
                <div key={b.label} className="rounded-2xl border border-white/15 bg-white/5 p-5">
                  <p className="font-mono text-[0.68rem] font-bold uppercase tracking-wider text-[#dd9933]">
                    {b.label}
                  </p>
                  <p className="mt-1.5 text-2xl font-extrabold text-white">{b.value}</p>
                  <p className="mt-1 text-xs text-white/75">{b.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="lh-section">
          <div className="lh-wrap-narrow">
            <article className="lh-prose">
              <p className="lh-eyebrow">INSIDE THE NUMBERS // WHAT ACTUALLY DRIVES TURNAROUNDS</p>
              <h2>Why Fixing Leaks &amp; Local Entity Signals Beats Doubling Ad Budgets</h2>
              <p>
                Every turnaround above followed the exact same straight-talking playbook: diagnose where warm buyers are already leaking out (broken forms, slow pages, narrow 2-mile Map Pack ceilings, or after-hours voicemail), rebuild the technical foundation cleanly, and measure every dollar strictly against Cost Per Acquisition.
              </p>
              <h3>1. Breaking Out of the 2-Mile Local Map Pack Trap (AASTRO Roofing)</h3>
              <p>
                Home-service contractors, whether roofing crews in Palm Beach County or HVAC, remodeling, and plumbing companies radiating out from <Link href="/locations/atlantic-highlands-nj">Atlantic Highlands</Link> and <Link href="/locations/middletown-nj">Middletown, NJ</Link>, routinely get stuck ranking only within two miles of their office street address. By rebuilding local geo-radius signals, aligning landing pages tightly to commercial buyer intent, and eliminating wasteful paid-search keyword bleed, we expanded organic rankings by 300% while cutting paid Cost Per Acquisition by more than $50 per conversion.
              </p>
              <h3>2. Full-Stack Platforms, Custom CRMs &amp; AI Automation (Safebound Realty, Movers To Trust &amp; Diversified Roofing)</h3>
              <p>
                Modern growth requires far more than brochures. Across <Link href="/showcase/safebound-realty">Safebound Realty</Link> (84 Next.js pages, 60 API endpoints, custom Supabase CRM, Client Portal, Gemini AI studio, and Florida Realtors Form Simplicity partner listing), <Link href="/showcase/movers-to-trust">Movers To Trust</Link> (22,480 live FMCSA carrier profiles across 51 jurisdictions), and <Link href="/showcase/diversified-roofing">Diversified Roofing Solutions</Link> (280 SSG pages hitting 93-96 PageSpeed, three interactive calculators, 1.07-second GoHighLevel API v2 Voice AI sync, and $45.81 blended Google Ads CPA), we own the code, speed, attribution, and AI intake end to end.
              </p>
              <h3>3. Lowering Acquisition Costs With Dual-Engine Bing &amp; Google SEM (Big Apple Shopping Bazaar)</h3>
              <p>
                While local competitors fought tooth and nail over expensive Google clicks, we paired localized Google Search campaigns with disciplined Microsoft Advertising (Bing Ads) targeting affluent desktop searchers: capturing regional foot traffic and merchant leads at dramatically lower Cost Per Click. Today, that exact Bing Webmaster + IndexNow discipline also accelerates brand visibility inside Microsoft Copilot and ChatGPT Search.
              </p>
              <p>
                Today, we combine those proven direct-response frameworks with modern Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), lean 100/100 Core Web Vitals Next.js engineering, and our <Link href="/services/ai-voice-receptionist">24/7 Bilingual AI Voice Receptionist</Link> across{' '}
                <Link href="/locations">our 25-mile Atlantic Highlands NJ hub</Link> as well as South Florida: starting at $499 to $995/mo month-to-month with zero lock-in contracts. Ready to benchmark your own numbers? Call <a href="tel:7327574841">(732) 757-4841</a>, inspect our <Link href="/compare">Agency Comparison Matrix</Link>, or run our <Link href="/#ai-audit">Free Live Domain AI Scanner</Link>.
              </p>
            </article>

            <div className="mt-14 border-t border-[#071a2f]/10 pt-12">
              <p className="lh-eyebrow">CASE STUDY FAQ</p>
              <h2 className="lh-h2">How We Measure Client ROI</h2>
              <div className="lh-faq-list mt-6">
                {showcaseFaqs.map((faq, idx) => (
                  <details key={faq.question} className="lh-faq" open={idx === 0}>
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <InterlinkMesh
          eyebrow="HOW WE DO IT"
          heading="Read the Exact Playbooks Behind These Results"
          links={[
            {
              href: '/compare',
              tag: 'Agency Benchmark',
              title: 'Compare Lion Heart vs. Legacy NJ Agencies & AI Wrappers',
              description: 'Inspect pricing, Next.js speed, AEO depth, and 100% ownership side by side.',
            },
            {
              href: '/blog/local-seo-google-map-pack-20-mile-radius-monmouth-county',
              tag: 'Local SEO',
              title: 'Expand Google Map Pack Visibility Across a 25-Mile Radius',
              description: 'How regional trades break out of 2-mile proximity traps.',
            },
            {
              href: '/blog/benefits-of-bing-ads-microsoft-advertising-guide',
              tag: 'Lower-CPC SEM',
              title: 'The Benefits of Microsoft Advertising (Bing Ads) in 2026',
              description: 'Why Bing + Google paid search lowered CPCs for regional retail and B2B clients.',
            },
          ]}
        />
        <InlineAuditCapture
          contextLabel="Portfolio Strategy"
          defaultPlan="Free 15-Minute Strategy Audit"
          sourceTag="showcase-hub"
          heading="Want Results Like These Built Under Your Own Brand?"
          subcopy="Enter your site below. We will walk you through your speed, local search, AI visibility, and lead-capture gaps in 15 plain-English minutes."
          ctaLabel="Get My Free Site Audit →"
        />
      </main>
      <SiteFooter />
    </>
  )
}
