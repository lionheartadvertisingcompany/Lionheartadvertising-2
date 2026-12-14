import type { ImageManifestKey } from './hero-images'

export interface CaseStudyFaq {
  question: string
  answer: string
}

export interface CaseStudySection {
  heading: string
  paragraphs: string[]
  bullets?: string[]
}

export interface CaseStudyData {
  slug: string
  clientName: string
  locationLabel: string
  category: string
  imageKey: ImageManifestKey
  headlineMetric: string
  secondaryMetric: string
  liveUrl?: string
  liveUrlLabel?: string
  clientLogo?: {
    src: string
    width: number
    height: number
    alt: string
  }
  livePreview?: {
    src: string
    width: number
    height: number
    alt: string
    caption: string
  }
  metaTitle: string
  metaDesc: string
  h1: string
  eyebrow: string
  lead: string
  directAnswer: string
  verifiedMetrics: { label: string; value: string; note: string }[]
  sections: CaseStudySection[]
  faqs: CaseStudyFaq[]
  relatedServiceSlugs: string[]
  relatedIndustrySlugs: string[]
  relatedLocationSlugs: string[]
}

export const allCaseStudies: CaseStudyData[] = [
  {
    slug: 'movers-to-trust',
    clientName: 'Movers To Trust',
    locationLabel: 'Atlanta, GA · Nationwide (All 50 States + DC)',
    category: 'Custom Next.js SaaS, AI Tools & Programmatic SEO',
    imageKey: 'case-movers-to-trust',
    headlineMetric: '22,480 FMCSA-Verified Movers Live',
    secondaryMetric: '512 Prerendered Pages · 51 Jurisdictions',
    liveUrl: 'https://www.moverstotrust.com',
    liveUrlLabel: 'Visit Live Platform: moverstotrust.com ↗',
    clientLogo: {
      src: '/assets/case-movers-to-trust-logo.webp',
      width: 280,
      height: 240,
      alt: 'Movers To Trust shield emblem and verified moving directory logo',
    },
    metaTitle: 'Movers To Trust Case Study: 22,480-Mover SaaS | Lion Heart',
    metaDesc:
      'How Lion Heart built Movers To Trust: 22,480 FMCSA-verified movers across 51 jurisdictions, 512 Next.js pages, AI vetting tools, and B2B carrier billing.',
    h1: 'Movers To Trust: 22,480-Mover FMCSA Directory, AI Safety Suite & B2B Carrier SaaS',
    eyebrow: 'VERIFIED CASE STUDY · NATIONAL MARKETPLACE, AI TOOLS & B2B SAAS',
    lead: 'How we architected an independent two-sided moving safety directory and B2B carrier SaaS platform on Next.js 16, Supabase, and live FMCSA compliance telemetry across all 50 US states and DC.',
    directAnswer:
      'Lion Heart Advertising engineered Movers To Trust (moverstotrust.com) from the ground up as a two-sided consumer protection marketplace and B2B moving carrier SaaS platform. Built on Next.js 16.4, React 19, TypeScript, and Supabase with Row-Level Security, the production platform serves 22,480 federal FMCSA and state-regulated moving company profiles across all 51 US jurisdictions, 512 prerendered static pages, AI-powered consumer vetting tools, and automated recurring PayPal and card billing.',
    verifiedMetrics: [
      {
        label: 'Live Carrier Database',
        value: '22,480 Profiles',
        note: 'Federal FMCSA and state-regulated moving companies across all 50 states + DC',
      },
      {
        label: 'Static / SSG Scale',
        value: '512 Pages',
        note: 'Prerendered Next.js 16.4 App Router pages plus dynamic SSR carrier directories',
      },
      {
        label: 'Research & Content',
        value: '112 Articles',
        note: 'Published moving safety guides, 7 service hubs, 4 podcasts & 2026 Industry Report',
      },
      {
        label: 'Monetization Stack',
        value: '4 Tiers + 9 Plans',
        note: 'Embedded PayPal & card checkout ($0-$199/mo directory + $399-$1,499/mo growth)',
      },
    ],
    sections: [
      {
        heading: 'The Market Problem: Moving Brokers and Resold Lead Aggregators',
        paragraphs: [
          'National moving search results and quote marketplaces have long been dominated by non-asset moving brokers and shared lead aggregators. Families planning interstate relocations, military PCS moves, or senior transitions routinely get hit with bait-and-switch estimates and delivery disputes because brokers sell their contact details to multiple bidders without verifying truck ownership or active federal authority.',
          'At the same time, reputable, asset-based moving carriers operating their own trucks get trapped bidding on resold leads in a race to the bottom. Movers To Trust set out to fix both sides of the market by combining live federal FMCSA and state compliance verification, plain-English AI consumer safety tools, and direct carrier memberships that eliminate shared lead brokers.',
        ],
      },
      {
        heading: 'Full-Stack Next.js, Supabase & Automated Operations Architecture',
        paragraphs: [
          'We designed the complete visual shield brand identity and built the platform on Next.js 16.4 (App Router and Turbopack), React 19, TypeScript 5.7, Tailwind CSS 4, Radix UI, and Recharts, backed by Supabase PostgreSQL with Row-Level Security and column-level access grants.',
          'To keep compliance data and search indexing accurate without manual upkeep, the production deployment on Vercel runs automated daily cron pipelines alongside GitHub Actions Playwright synthetic health checks every 12 hours, plus a Progressive Web App and Capacitor 8 mobile shell with offline support.',
        ],
        bullets: [
          'Automated daily Vercel cron jobs handling FMCSA carrier sync (fmcsa-sync), instant IndexNow search pings, PayPal card renewal sync, and B2B outreach drips.',
          'Consumer AI Vetting Suite: live USDOT/MC and state-permit search, Fair-Report FMCSA Safety and Complaint Intelligence, Scam Risk Analyzer, AI Room-Photo Inventory and Moving Cost Estimator (plus white-label embeddable widget), AI Contract Analyzer, AI Dispute Letter Generator, Shuttle Accessorial Checker, and Move Concierge portal.',
          'B2B Carrier Portal & Billing: 3-step AI-assisted document verification cross-referencing utility bills and moving licenses against FMCSA records, tier-gated Partner Portal (Free, Starter $49/mo, Pro $99/mo, Elite $199/mo), custom hourly rates in search, and embedded PayPal plus direct card checkout.',
          'Direct Moving CRM Integrations: webhook routing into Granot, SmartMoving, and CallTrackingMetrics (CTM), paired with B2B Central Dispatch and Empty Backhaul route matching.',
        ],
      },
      {
        heading: 'Programmatic National SEO, AEO, GEO & Editorial Authority',
        paragraphs: [
          'Ranking nationwide across 51 US jurisdictions against legacy directory conglomerates requires strict technical discipline. We engineered programmatic local directory routing (/near-me/[state]/[city]/[service]), 7 relocation service hubs, 50-state route and scam prevention guides, and 112 editorial consumer-protection articles plus the 2026 Annual Moving Industry Report and 4 Watchdog Podcast episodes.',
          'Every directory route and research article ships with connected Schema.org JSON-LD (Organization, MovingCompany, Service, FAQPage, SpeakableSpecification, and BreadcrumbList), machine-readable /llms.txt and /llms-full.txt AI discovery feeds, geotargeted EXIF hero photography, and automated IndexNow submission so both traditional search engines and AI answer engines cite Movers To Trust directly.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How does Movers To Trust verify moving companies automatically?',
        answer:
          'The platform pairs a live 22,480-carrier database synced against federal FMCSA USDOT/MC and state regulatory records with a 3-step AI-assisted document claim flow that cross-references carrier licenses and utility documentation before granting verified badges.',
      },
      {
        question: 'Can Lion Heart build custom multi-sided SaaS directories and AI calculators like this for other industries?',
        answer:
          'Yes. We architect full-stack Next.js, Supabase, and PostgreSQL marketplaces, vertical directories, AI photo estimators, CRM webhook bridges, and recurring subscription billing with 100% client ownership of the codebase and database.',
      },
      {
        question: 'How are carrier quote leads routed without broker reselling?',
        answer:
          'Verified carriers connect their existing Granot, SmartMoving, or CallTrackingMetrics (CTM) accounts directly via webhooks inside the Partner Portal so homeowner quote requests flow exclusively to the chosen mover.',
      },
    ],
    relatedServiceSlugs: [
      'custom-app-development',
      'web-development',
      'crm-dispatch-ai-integrations',
      'digital-marketing',
    ],
    relatedIndustrySlugs: ['moving-junk-removal-dumpsters', 'roofing-storm-restoration'],
    relatedLocationSlugs: ['atlantic-highlands-nj', 'red-bank-nj', 'delray-beach-fl'],
  },
  {
    slug: 'barba-shop',
    clientName: 'Barba Shop',
    locationLabel: 'West Palm Beach, FL (6501 S Dixie Hwy)',
    category: 'Bilingual Next.js Web Design, Local SEO & GBP Funnel',
    imageKey: 'case-barba-shop',
    headlineMetric: 'Bilingual EN/ES + Sign Language Launch',
    secondaryMetric: '5.0 ★ (5,061 Reviews) GBP Funnel',
    liveUrl: 'https://www.barbashopwpb.com/',
    liveUrlLabel: 'Visit Live Site: barbashopwpb.com ↗',
    clientLogo: {
      src: '/assets/case-barba-shop-logo.webp',
      width: 240,
      height: 240,
      alt: 'The Barba Shop West Palm Beach vintage crossed-clippers barbershop logo',
    },
    livePreview: {
      src: '/assets/case-barba-shop-preview.webp',
      width: 1200,
      height: 750,
      alt: 'Live desktop hero capture of barbashopwpb.com showing vintage heritage styling, 5.0 star rating across 5,061 Google Reviews, bilingual Bilingues y Listos copy, and Call to Book button',
      caption: 'Live production desktop view of barbashopwpb.com featuring vintage heritage design, bilingual EN/ES toggle, 5.0-star Google Review proof, and direct Call to Book routing.',
    },
    metaTitle: 'Barba Shop WPB Case Study: Bilingual Local SEO | Lion Heart',
    metaDesc:
      'How Lion Heart built Barba Shop in West Palm Beach FL: bilingual EN/ES and Sign Language Next.js site, call-to-book flow, BarberShop schema, and GBP funnel.',
    h1: 'Barba Shop West Palm Beach: Bilingual Next.js Launch, Call-to-Book UX & GBP Funnel',
    eyebrow: 'VERIFIED CASE STUDY · WEST PALM BEACH BILINGUAL LOCAL SEO & WEB DESIGN',
    lead: 'How we crafted a Vintage Heritage bilingual English, Spanish, and Sign Language Next.js website aligned with a real call-to-book workflow and direct Google Business Profile routing across Palm Beach County.',
    directAnswer:
      'Lion Heart Advertising designed and launched Barba Shop (barbashopwpb.com) at 6501 S Dixie Hwy Suite 109 in West Palm Beach, FL 33405 on Next.js 16.2.6, React 19, and Tailwind CSS 4.2. Built around the shop’s real phone-booking workflow, the site pairs a full English/Spanish header toggle, Sign Language accessibility highlights, transparent 8-service pricing ($20-$55), verified 4-node BarberShop JSON-LD schema with Speakable voice markup, and direct click-to-call plus Google Business Profile directions routing.',
    verifiedMetrics: [
      {
        label: 'Reputation Surfaced',
        value: '5.0 ★ (5,061)',
        note: 'Client-reported Google Review baseline surfaced sitewide with direct GBP review links',
      },
      {
        label: 'Languages Served',
        value: 'EN · ES · ASL',
        note: 'Bilingual English/Spanish toggle plus Master Barber Sign Language visibility',
      },
      {
        label: 'Schema & AI Ready',
        value: '4-Node @graph',
        note: 'BarberShop, WebSite, WebPage (Speakable), FAQPage, llms.txt & zero TS errors',
      },
      {
        label: 'Conversion Flow',
        value: 'Call + GBP Map',
        note: 'Click-to-call (561) 331-9847 & sticky mobile bar routed straight to GPS directions',
      },
    ],
    sections: [
      {
        heading: 'Aligning the Website With How a Real Neighborhood Barbershop Operates',
        paragraphs: [
          'Too many local barbershops get handed bloated WordPress templates with broken booking forms that nobody at the chairs has time to monitor between fades and beard trims. Barba Shop in West Palm Beach (serving South End/SoSo, El Cid, Flamingo Park, Grandview Heights, Downtown WPB, Lake Worth Beach, and surrounding Palm Beach County) needed a fast, high-trust digital flagship built around how clients actually book: picking up the phone or tapping GPS directions straight to Suite 109 on South Dixie Highway.',
          'Equally important, their clientele spans English speakers, Spanish-speaking families (Bilingues y Listos), seniors (65+), kids (12 and under), and Deaf or hard-of-hearing clients who communicate via Sign Language. Every visual element, service card, and structured-data tag needed to communicate that welcoming neighborhood identity immediately.',
        ],
      },
      {
        heading: 'Vintage Heritage Design System & Frictionless Call-to-Book UX',
        paragraphs: [
          'We built the custom responsive application on Next.js 16.2.6 (App Router, Turbopack static prerendering), React 19, TypeScript 5.7, and Tailwind CSS 4.2, styled in Heritage Blue (#1A365D), Cream White (#F4EFEA), and Heritage Red (#A61C1C) paired with Playfair Display and Montserrat typography.',
          'A single-source-of-truth business data module keeps NAP details, hours, all 8 service prices, barber profiles, client reviews, FAQs, and Google Business Profile links synchronized across both visible components and JSON-LD structured data with zero drift.',
        ],
        bullets: [
          'Full bilingual English and Spanish experience with a clean header language switcher, transparent 8-service menu ($20-$55), and Master Barber profile cards (Josh and Jaylin) highlighting English, Spanish, and Sign Language fluency.',
          'Replaced placeholder web forms with high-contrast click-to-call ((561) 331-9847) Call to Book buttons across the header, hero, barber cards, pricing banner, location hub, FAQ, and dual-action sticky mobile bar (Call to Book + Directions).',
          'Interactive lightbox shop gallery, Embla autoplay client reviews carousel with social sharing, and direct routing to Barba Shop’s verified Google Business Profile for live directions, photos, and reviews.',
        ],
      },
      {
        heading: 'Local SEO, Voice Search, AEO & AI Crawler Readiness',
        paragraphs: [
          'To capture high-intent "barber shop near me," bilingual West Palm Beach haircut queries, and Siri/Google Assistant voice searches, we engineered a dedicated Location and Directions Hub featuring an embedded Google Map, semantic HTML5 address markup, and a Palm Beach County Areas Served matrix covering West Palm Beach, Lake Worth Beach, Palm Beach, Lantana, Boynton Beach, and Palm Beach Gardens.',
          'Under the hood, the site ships with a validated 4-node Schema.org @graph (BarberShop, WebSite, WebPage with SpeakableSpecification, and an 8-question bilingual FAQPage matching visible HTML verbatim), explicit geo meta tags, /llms.txt and /llms-full.txt linked via alternate markdown tags, open AI crawler policies in robots.ts, image-enabled sitemap.ts, and deployed Google Search Console verification.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why did Barba Shop choose click-to-call instead of an online booking form?',
        answer:
          'Active barbers at the chair rarely have time to manage unmonitored web booking queues. Routing every CTA directly to click-to-call ((561) 331-9847) and Google Maps GPS directions matches how the shop actually runs so high-intent walk-ins and callers never wait on unanswered form emails.',
      },
      {
        question: 'How does the bilingual English, Spanish, and Sign Language setup help local SEO?',
        answer:
          'Surfacing natural bilingual English and Spanish service details, FAQs, and barber accessibility credentials captures underserved local Palm Beach County searches that English-only competitors miss completely, without creating broken duplicate hreflang URLs.',
      },
      {
        question: 'Were post-launch traffic numbers estimated or fabricated in this case study?',
        answer:
          'No. All reported launch milestones are strictly factual: live deployment on barbashopwpb.com, Google Search Console verification, clean static prerendering with zero TypeScript errors, validated 4-node BarberShop JSON-LD parity, and Barba Shop’s verified 5.0-star rating across 5,061 Google Reviews.',
      },
    ],
    relatedServiceSlugs: [
      'web-development',
      'bilingual-hispanic-marketing',
      'geo-exif-gbp-velocity',
      'branding-design',
    ],
    relatedIndustrySlugs: ['med-spa-aesthetics-dermatology', 'real-estate-commercial-hospitality'],
    relatedLocationSlugs: [
      'west-palm-beach-palm-beach-fl',
      'lake-worth-beach-greenacres-fl',
      'boynton-beach-fl',
    ],
  },
  {
    slug: 'diversified-roofing',
    clientName: 'Diversified Roofing Solutions, Inc.',
    locationLabel: 'Jupiter, FL · Palm Beach, Martin, St. Lucie & Broward',
    category: 'Next.js Rebuild, Calculators, Voice AI CRM & 4-County SEO',
    imageKey: 'case-diversified',
    headlineMetric: '93-96 Mobile PSI · 280 SSG Pages',
    secondaryMetric: '$45.81 Blended CPA · 385 GBP Photos',
    liveUrl: 'https://www.diversifiedroofingfl.com/',
    liveUrlLabel: 'Visit Live Site: diversifiedroofingfl.com ↗',
    clientLogo: {
      src: '/assets/case-diversified-logo.webp',
      width: 170,
      height: 79,
      alt: 'Diversified Roofing Solutions Inc. Jupiter Florida licensed roofing contractor logo',
    },
    metaTitle: 'Diversified Roofing Case Study: 96 PSI & AI CRM | Lion Heart',
    metaDesc:
      'How Lion Heart rebuilt Diversified Roofing Solutions in Jupiter FL: 280 Next.js pages, 93-96 PageSpeed, roof calculators, GoHighLevel AI, and 385 GBP photos.',
    h1: 'Diversified Roofing Solutions: 280-Page Next.js Rebuild, Roof Calculators, AI CRM & 96 Mobile PSI',
    eyebrow: 'VERIFIED CASE STUDY · FL CONTRACTOR #CCC1330205 · FULL-STACK GROWTH ENGINE',
    lead: 'How we migrated a South Florida roofing contractor off a bloated legacy WordPress setup onto a 280-page Next.js 16 authority site with satellite cost calculators, 24/7 Voice & Conversation AI, direct GoHighLevel API v2 sync, and a 385-photo GBP overhaul.',
    directAnswer:
      'Lion Heart Advertising rebuilt Diversified Roofing Solutions, Inc. (FL #CCC1330205, Jupiter FL) from a slow legacy WordPress site with buried forms and leaky lead routing into a 280-page Next.js 16.2.10 conversion engine. Verified Dec 2026 milestones include 93 Mobile / 95 Desktop / 96 Roof Inspection LP PageSpeed scores (100 Accessibility, Best Practices, and SEO; 69% payload reduction), three interactive homeowner calculators, 1.07-second direct GoHighLevel API v2 CRM sync with 24/7 Abby Voice & Conversation AI, 385 geo-tagged GBP photos across 4 counties, and 7 verified Google Ads primary conversions in a 7-day window at $45.81 blended CPA.',
    verifiedMetrics: [
      {
        label: 'Verified PageSpeed',
        value: '93-96 PSI',
        note: 'Mobile 93, Desktop 95 (+25 pts), Inspection LP 96, 100 A11y/SEO & 69% lighter payload',
      },
      {
        label: 'Static Site Footprint',
        value: '280 Pages',
        note: '12 material hubs, 4 counties, 54 city pages, 156 localized guides & 3 calculators',
      },
      {
        label: 'Paid Search CPA',
        value: '$45.81 CPA',
        note: '7 verified Google Ads conversions Dec 5-11 ($17.73 Branded CPA, 100% Enhanced Conv.)',
      },
      {
        label: 'GBP & CRM Speed',
        value: '385 Photos · 1.07s',
        note: '100% approved GBP rebuild (27 FL services, 20 products) + 1.07s GHL API v2 sync',
      },
    ],
    sections: [
      {
        heading: 'From Legacy WordPress Bloat and Leaky Routing to Full-Stack Ownership',
        paragraphs: [
          'Diversified Roofing Solutions, Inc. serves coastal homeowners, condominium HOA boards navigating Florida SIRS compliance, and commercial property managers across Palm Beach, Martin, St. Lucie, and Broward Counties. Before our rebuild, their legacy WordPress footprint suffered from redirect chains, heavy mobile payloads, buried landing-page quote forms (sitting nearly 9,000 pixels down the page on mobile), brittle webhook-only form routing, and a Google Business Profile cluttered with 113 broken or off-climate entries including snow and ice copy.',
          'Our initial funnel audit rescued direct homeowner lead routing so inquiries stopped leaking to third parties. From there, we engineered a complete Next.js 16.2.10 (App Router + Turbopack), React 19, TypeScript, and Tailwind CSS v4 architecture hosted on Vercel with 280 cleanly prerendered static pages covering 12 HVHZ residential and commercial roofing materials, 4 county hubs, 54 city pages, a drone project portfolio, and 156 localized Florida roofing guides.',
        ],
      },
      {
        heading: 'Interactive Florida Homeowner Tools & 24/7 GoHighLevel AI Intake',
        paragraphs: [
          'Rather than asking South Florida homeowners to fill out a generic contact box and wait two days for a callback, we built high-utility interactive tools paired with instant AI and CRM capture so every qualified lead hits the sales pipeline in ~1 second with full paid and organic attribution.',
        ],
        bullets: [
          'Three custom conversion tools: Satellite Roof Cost Calculator (Google Maps roof measurement plus instant material estimate), Florida Wind Mitigation Savings Calculator (Form OIR-B1-1802 insurance discount estimator), and My Safe Florida Home ($10,000 grant) Eligibility Checker.',
          'Deployed 24/7 Voice AI (Abby) for nights, weekends, and daytime overflow plus Conversation AI across Web Chat, SMS, Facebook, and Instagram DMs with real-time front-office alerts.',
          'Direct Next.js to GoHighLevel API v2 CRM sync (live-verified at 1.07s delivery) creating opportunities in a 9-stage Roofing Lead Pipeline with full first-touch and last-touch UTM, gclid, gbraid, wbraid, and fbclid attribution.',
          'Automated 8-channel Social Planner engine (GBP, Facebook, Instagram, LinkedIn Company and Executive, TikTok, YouTube Shorts, Pinterest) live with 71 platform-native posts queued and 0 failures.',
        ],
      },
      {
        heading: 'Verified PageSpeed, 4-County GBP Overhaul & Closed-Loop Paid Attribution',
        paragraphs: [
          'On pagespeed.web.dev (verified Dec 12, 2026), homepage Mobile Performance jumped to 93 (1.7s LCP, 69% payload reduction from 6,065 KiB to 1,855 KiB), Desktop Performance climbed +25 points from 70 to 95 (Total Blocking Time cut 88% from 1,260ms to 150ms, CLS 0), and the Roof Inspection landing page hit 96 Mobile Performance after moving the quote form up from 8,948px to 719.5px right below the hero. Every audited page scored 100 in Accessibility, Best Practices, and SEO plus 3/3 Agentic Browsing pass via llms.txt.',
          'Simultaneously, we executed a 100% live-approved Google Business Profile rebuild purging 106 junk entries down to 27 Florida-code roofing services, 20 UTM-tracked Products, 20/20 service areas, and 385 total geo-EXIF photos (+58 new 4-county uploads). On the paid side, unified GA4, Google Ads Enhanced Conversions, Dynamic Number Insertion, 300 phrase negative keywords, and direct server-side Meta Conversions API (v26.0) deduplication produced 7 verified Google Ads primary conversions during Dec 5-11 at $45.81 blended CPA ($17.73 Branded Search CPA).',
        ],
      },
    ],
    faqs: [
      {
        question: 'How fast did Diversified Roofing mobile speed improve after migrating from WordPress to Next.js?',
        answer:
          'Verified PageSpeed Insights tests on Dec 12, 2026 recorded 93 Mobile and 95 Desktop (+25 points) on the homepage with a 69% payload reduction (6,065 KiB down to 1,855 KiB), 88% lower Desktop Total Blocking Time, 1.7s mobile LCP, and 96 Mobile Performance on the Roof Inspection landing page.',
      },
      {
        question: 'How do the Satellite Roof Cost Calculator and AI Receptionist connect to GoHighLevel?',
        answer:
          'Form and calculator submissions post directly into GoHighLevel API v2 in 1.07 seconds, creating tracked contacts and 9-stage pipeline opportunities with full UTM, gclid, and fbclid attribution while Voice AI and Conversation AI answer after-hours calls, SMS, and social DMs automatically.',
      },
      {
        question: 'What was fixed on the Diversified Roofing Google Business Profile?',
        answer:
          'We removed 106 broken and off-climate services (including snow and ice text), rebuilt 27 Florida HVHZ roofing services and 20 UTM-tracked products, verified 20/20 four-county service areas, and expanded live geo-EXIF job-site photography from 327 to 385 approved photos.',
      },
    ],
    relatedServiceSlugs: [
      'web-development',
      'crm-dispatch-ai-integrations',
      'geo-exif-gbp-velocity',
      'digital-marketing',
    ],
    relatedIndustrySlugs: ['roofing-storm-restoration', 'remodeling-impact-windows-pools'],
    relatedLocationSlugs: [
      'west-palm-beach-palm-beach-fl',
      'wellington-royal-palm-beach-fl',
      'delray-beach-fl',
      'boca-raton-fl',
    ],
  },
  {
    slug: 'aastro-roofing',
    clientName: 'AASTRO Roofing',
    locationLabel: 'Delray Beach & Boca Raton, FL',
    category: 'Local SEO & Paid Search (SEM)',
    imageKey: 'case-aastro',
    headlineMetric: '+300% Organic Ranking Increase',
    secondaryMetric: '> $50 Lower Paid CPA Per Conversion',
    metaTitle: 'AASTRO Roofing Case Study: +300% SEO Lift | Lion Heart',
    metaDesc:
      'How Lion Heart Advertising expanded AASTRO Roofing organic keyword rankings by 300% across South Florida while cutting paid Cost Per Acquisition by over $50.',
    h1: 'AASTRO Roofing: +300% Organic Ranking Lift and Over $50 Lower Paid CPA',
    eyebrow: 'VERIFIED CASE STUDY · SOUTH FLORIDA ROOFING SEO & SEM',
    lead: 'How technical Local SEO, 20-mile territory architecture, and tight paid-search restructuring scaled residential roofing calls while cutting cost per conversion by more than $50.',
    directAnswer:
      'Lion Heart Advertising partnered with AASTRO Roofing in the Delray Beach and Boca Raton, FL corridor to rebuild local search visibility and stop wasted Google Ads spend. By tightening geographic keyword intent, optimizing on-page architecture, and restructuring paid search targeting, organic keyword rankings rose 300% across the target service radius while paid Cost Per Acquisition dropped by more than $50 per conversion.',
    verifiedMetrics: [
      {
        label: 'Organic Ranking Expansion',
        value: '+300%',
        note: 'Verified ranking increase across the target South Florida roofing service radius',
      },
      {
        label: 'Paid Search Efficiency',
        value: '> $50 Drop',
        note: 'Verified reduction in paid advertising Cost Per Acquisition per conversion',
      },
      {
        label: 'Primary Coverage Zone',
        value: '20-Mile Radius',
        note: 'Delray Beach, Boca Raton, Boynton Beach, and Palm Beach County homeowners',
      },
      {
        label: 'Channels Unified',
        value: 'SEO + Paid SEM',
        note: 'Organic Map Pack and local search paired with high-intent paid campaigns',
      },
    ],
    sections: [
      {
        heading: 'The Commercial Problem: Sky-High Roofing Clicks and Thin Local Reach',
        paragraphs: [
          'South Florida residential roofing is one of the most expensive local advertising battles in the United States. Homeowners searching for roof replacement, storm leak repairs, and hurricane-rated tile or metal roofs regularly trigger Google Ads clicks ranging from $65 to $130+ per click during storm season.',
          'Before working with Lion Heart Advertising, AASTRO Roofing faced the exact squeeze trapping most established Palm Beach County contractors: paid search acquisition costs were climbing fast while organic search visibility failed to cover neighboring cities across their full 20-mile service footprint.',
        ],
      },
      {
        heading: 'What Our Technical SEO and SEM Audit Uncovered',
        paragraphs: [
          'Instead of asking the client to raise ad budgets, we audited search term waste, landing page relevance, geographic signal strength, and mobile conversion paths from first impression to phone call.',
        ],
        bullets: [
          'Broad match paid queries were draining ad spend on low-intent DIY queries, out-of-territory searches, and non-commercial competitor research.',
          'Core roofing service pages lacked clean local corridor relevance across surrounding Palm Beach County cities outside the immediate office block.',
          'Organic and paid channels were operating in disconnected silos without shared negative keyword intelligence or aligned conversion copy.',
        ],
      },
      {
        heading: 'The Execution Blueprint: 20-Mile Local SEO Paired With Disciplined SEM',
        paragraphs: [
          'We rebuilt the search architecture around how South Florida homeowners actually look for trusted roofers by material, storm urgency, and city, then synced paid search campaigns directly to those high-converting local destinations.',
        ],
        bullets: [
          'Expanded organic service and local market footprint to capture ready-to-book roof repair and replacement searches across the 20-mile radius.',
          'Eliminated wasted non-buying paid clicks through disciplined negative keyword lists and tighter geographic bid boundaries.',
          'Aligned landing page copy, trust signals, and tap-to-call conversion cues directly with each searcher query to lift conversion rates.',
        ],
      },
      {
        heading: 'Verified Outcome and Lessons for Local Contractors',
        paragraphs: [
          'Organic keyword visibility climbed 300% across the target service territory while paid Cost Per Acquisition fell by more than $50 per conversion. That dual lift is why roofing and home-service owners should never treat SEO and paid search as two separate vendor silos.',
          'When fast local pages, verified Google Business Profile signals, and disciplined paid search work inside one closed loop, every dollar spent works harder and organic rankings compound into long-term equity you keep month after month.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How did Lion Heart reduce AASTRO Roofing paid CPA by over $50?',
        answer:
          'We cut wasted clicks from broad non-buying search terms, tightened geographic radius targeting to profitable service zip codes, and aligned landing page conversion flows directly with each roofing search intent so more clicks converted into real calls.',
      },
      {
        question: 'Can this same SEO and SEM framework work for roofing companies in Monmouth County NJ and South FL?',
        answer:
          'Yes. Today we pair this exact local SEO and paid-search framework with sub-second Next.js web builds, Answer Engine Optimization (AEO/GEO) for ChatGPT and AI Overviews, and 24/7 bilingual AI Voice call capture so crews never lose storm-season leads to voicemail.',
      },
      {
        question: 'How long does it take to see measurable paid CPA savings vs. organic ranking gains?',
        answer:
          'Paid search waste elimination and conversion tracking fixes typically begin improving Cost Per Acquisition within the first 14 to 30 days, while 20-mile organic ranking and Map Pack coverage compound steadily over 60 to 120 days.',
      },
    ],
    relatedServiceSlugs: ['digital-marketing', 'google-lsa-management', 'geo-exif-gbp-velocity'],
    relatedIndustrySlugs: ['roofing-storm-restoration', 'remodeling-impact-windows-pools'],
    relatedLocationSlugs: ['delray-beach-fl', 'boca-raton-fl', 'boynton-beach-fl'],
  },
  {
    slug: 'big-apple-shopping-bazaar',
    clientName: 'The Big Apple Shopping Bazaar',
    locationLabel: 'Delray Beach & Palm Beach County, FL',
    category: 'Microsoft (Bing) Ads & Google Local SEM',
    imageKey: 'case-bigapple',
    headlineMetric: 'Lower Paid CPC via Dual-Engine SEM',
    secondaryMetric: 'Higher Regional Foot Traffic & Merchant Leads',
    metaTitle: 'Big Apple Bazaar Case Study: Bing & Google SEM | Lion Heart',
    metaDesc:
      'How Lion Heart Advertising built dual Microsoft (Bing) and Google localized search campaigns for The Big Apple Shopping Bazaar to cut CPC and grow traffic.',
    h1: 'The Big Apple Shopping Bazaar: Lower CPC and Higher Foot Traffic via Bing & Google SEM',
    eyebrow: 'VERIFIED CASE STUDY · DUAL-ENGINE PAID SEARCH & LOCAL DISCOVERY',
    lead: 'How pairing under-contested Microsoft (Bing) Ads with localized Google Search and clean directory hygiene drove regional Palm Beach County visitors and vendor inquiries at lower click costs.',
    directAnswer:
      'Lion Heart Advertising built dual Microsoft Advertising (Bing Ads) and localized Google Search campaigns for The Big Apple Shopping Bazaar in South Florida. By capturing affluent Palm Beach County desktop and local searchers on Bing alongside Google, the campaign lowered Cost Per Click while increasing regional shopper foot traffic and merchant booth inquiries.',
    verifiedMetrics: [
      {
        label: 'Paid Search Channels',
        value: 'Bing + Google',
        note: 'Dual-engine SEM capturing overlooked high-intent Microsoft Search buyers',
      },
      {
        label: 'Click Efficiency',
        value: 'Lower CPC',
        note: 'Meaningfully lower click costs on Microsoft Advertising vs. Google-only auctions',
      },
      {
        label: 'Commercial Goals',
        value: 'Traffic + Vendors',
        note: 'Simultaneous shopper foot-traffic growth and commercial merchant booth inquiries',
      },
      {
        label: 'Local Entity Layer',
        value: 'Directory Hygiene',
        note: 'Consistent NAP, hours, and local venue signals across search ecosystems',
      },
    ],
    sections: [
      {
        heading: 'The Opportunity Most South Florida Advertisers Ignore',
        paragraphs: [
          'Local venues, specialty retail destinations, and jewelry exchanges in Palm Beach County face fierce Google Ads bidding wars every winter season. Most agencies dump 100% of a client paid search budget into Google Ads and ignore Microsoft Advertising (Bing) completely.',
          'For The Big Apple Shopping Bazaar, that blind spot created an immediate advantage: Palm Beach County seasonal residents, jewelry shoppers, and local merchants heavily over-index on Windows desktop browsers running Bing and Microsoft Edge by default.',
        ],
      },
      {
        heading: 'Dual-Engine Paid Search and Local Directory Architecture',
        paragraphs: [
          'We engineered localized search campaigns across both Microsoft Advertising (Bing) and Google Ads, separating shopper-intent venue searches from commercial vendor and merchant booth queries so ad copy and landing paths spoke directly to each audience.',
        ],
        bullets: [
          'Built tightly geo-targeted Microsoft (Bing) Ads campaigns capturing high-intent local desktop searches at lower Cost Per Click than Google-only auctions.',
          'Paired high-CTR local ad extensions (location, callouts, structured venue highlights) with cleaned-up local directory citations and consistent business hours.',
          'Segmented shopper foot-traffic messaging from vendor-leasing inquiries so budget stayed accountable to both sides of the marketplace.',
        ],
      },
      {
        heading: 'Why Bing + Directory Hygiene Matters Even More in the AI Era',
        paragraphs: [
          'Lowering Cost Per Click through Microsoft Ads was already a proven direct-response edge. Today, Bing index cleanliness and Bing Places accuracy carry a second multiplier: Bing directly feeds live web retrieval for Microsoft Copilot and ChatGPT Search.',
          'Businesses across South Florida and Monmouth County NJ that maintain clean Bing Webmaster indexing, IndexNow pings, and verified local entity data earn both cheaper paid clicks and stronger AI recommendation visibility.',
          'In seasonal retail and local hospitality markets like Delray Beach and Palm Beach County, separating winter-season visitor ad groups from year-round local shopper and merchant-booth keywords prevents wasted impressions while capturing affluent desktop buyers actively planning weekend visits. Pairing Microsoft Advertising UET tracking with clean Google Ads geo-fencing and consistent directory hours turns search intent directly into measurable venue visits and commercial vendor inquiries.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why does Lion Heart still recommend Microsoft (Bing) Ads alongside Google Ads in Florida and NJ?',
        answer:
          'Microsoft Search reaches high-income desktop users and seasonal residents across Palm Beach County and Monmouth County at meaningfully lower Cost Per Click because far fewer local businesses actively bid on Bing.',
      },
      {
        question: 'Does Bing optimization also help our business appear in ChatGPT Search?',
        answer:
          'Yes. Bing Webmaster Tools indexing, IndexNow instant submissions, and clean Bing Places NAP consistency feed the exact search index relied on by Microsoft Copilot and ChatGPT web retrieval.',
      },
      {
        question: 'Can you run both local retail/venue foot-traffic campaigns and B2B vendor acquisition?',
        answer:
          'Yes. We separate consumer and B2B audiences into distinct ad groups, landing pages, and call-tracking lines so you see exact Cost Per Acquisition for every channel.',
      },
    ],
    relatedServiceSlugs: ['digital-marketing', 'strategy-analytics', 'geo-exif-gbp-velocity'],
    relatedIndustrySlugs: ['real-estate-commercial-hospitality', 'remodeling-impact-windows-pools'],
    relatedLocationSlugs: ['delray-beach-fl', 'west-delray-kings-point-fl', 'boca-raton-fl'],
  },
  {
    slug: 'safebound-junk-removal',
    clientName: 'Safebound Junk Removal',
    locationLabel: 'West Palm Beach & 38 Palm Beach County Cities, FL',
    category: 'Astro SSG Web Build, 38-City Local SEO & Quote Funnel',
    imageKey: 'case-safebound-junk-removal',
    headlineMetric: '70 Static Pages · 0 Audit Errors',
    secondaryMetric: '38-City 25-Mile SEO & 2-Step Quote Funnel',
    clientLogo: {
      src: '/assets/case-safebound-logo.webp',
      width: 280,
      height: 170,
      alt: 'Safebound Junk Removal SAFE With Safebound transparent logo',
    },
    livePreview: {
      src: '/assets/case-safebound-preview.webp',
      width: 1200,
      height: 750,
      alt: 'Safebound Junk Removal 1440x900 desktop homepage UI showing navigation, local crew photography, and above-the-fold 2-step guided quote funnel',
      caption:
        'Verified 1440x900 desktop capture of Safebound Junk Removal displaying brand header, local crew hero photography, and the above-the-fold 2-step ZIP and load-size quote funnel.',
    },
    metaTitle: 'Safebound Junk Removal: 70-Page Astro Local SEO | Lion Heart',
    metaDesc:
      'How Lion Heart built a 70-page Astro website, 2-step quote funnel, volume calculator, and 38-city West Palm Beach geo-EXIF SEO engine for Safebound.',
    h1: 'Safebound Junk Removal: 70-Page Astro Build, 2-Step Quote Funnel & 38-City Palm Beach SEO',
    eyebrow: 'VERIFIED BUILD · ASTRO SSG, CRO FUNNEL & 25-MILE GEO-SEO',
    lead: 'How Lion Heart Advertising engineered a zero-bloat Astro 7.4 static website, interactive volume estimator, and 38-city geo-EXIF local search footprint for Safebound Junk Removal across West Palm Beach, Florida.',
    directAnswer:
      'Lion Heart Advertising built a 70-page Astro 7.4 static website for Safebound Junk Removal (6051 Southern Blvd, Suite 400, West Palm Beach, FL 33413), featuring a 2-step guided quote funnel, 18-cubic-yard volume estimator, interactive 25-mile SVG coverage map, 38 uniquely authored city pages, 12 service hubs, and 17 geo-EXIF tagged WebP images passing automated SEO, voice, and multi-viewport QA with zero errors.',
    verifiedMetrics: [
      {
        label: 'Prerendered Architecture',
        value: '70 Static Pages',
        note: 'Astro 7.4.14 SSG compiling in ~0.5s across 12 services, 38 cities, and 10 blog guides',
      },
      {
        label: 'Technical SEO Audit',
        value: '0 Errors / 0 Warns',
        note: '100% unique titles & metas, 2-click max depth, 96%+ city uniqueness (max 4.0% overlap)',
      },
      {
        label: 'Geo-EXIF Media Pipeline',
        value: '17/17 Images',
        note: 'Binary EXIF GPS (0.0-24.4 mi), XMP/IPTC metadata, and 81 geo-tagged sitemap entries',
      },
      {
        label: 'Human-Voice QA',
        value: '0 Clichés',
        note: '0 banned AI phrases and 0 em-dashes across 67 rewritten marketing & editorial pages',
      },
    ],
    sections: [
      {
        heading: 'The Local Franchise Challenge Across Palm Beach County',
        paragraphs: [
          'Safebound Junk Removal (operated in conjunction with Safebound Moving & Storage from 6051 Southern Blvd, Suite 400, West Palm Beach, FL 33413) needed a ground-up digital presence built to compete directly against national hauling franchises including 1-800-GOT-JUNK?, Junk King, College Hunks, LoadUp, and The Junkluggers across every municipality within 25 miles of West Palm Beach.',
          'Rather than launching a thin five-page brochure template, the build started with a structured teardown of five national junk removal leaders across social media, conversion UX, local SEO/AEO/GEO, Google Local Services Ads, and paid search negative-keyword structure.',
        ],
      },
      {
        heading: 'Zero-Bloat Astro 7.4 Architecture & Brand-Matched Visual System',
        paragraphs: [
          'We engineered the platform on Astro 7.4.14 Static Site Generation with a custom zero-bloat CSS design system deployed via GitHub to Vercel with strict HSTS security headers, clean trailing-slash URLs, and one-year immutable asset caching. All 70 static pages (69 indexable routes plus a noindex 404) compile in roughly half a second.',
          'Every color token was sampled straight from the client logo (#0660AA Safebound Blue, #090B0E Obsidian Black, and #FFFFFF Pure White), paired with exterior-transparent WebP/PNG logo cuts, custom favicons, web manifest, and 14 custom commercial WebP photographs matched 1-to-1 from homepage cards to each dedicated service page.',
        ],
        bullets: [
          'Above-the-fold 2-Step Guided Quote Funnel (QuoteForm.astro) with live 25-mile Palm Beach County ZIP code validation, clickable truck-load chips, pickup window selector, live photo thumbnail previews, and CRM webhook endpoint support.',
          'Interactive 18-Cubic-Yard Volume Pricing Estimator (VolumeCalculator.astro) that carries the homeowner chosen truck tier straight into /contact/?load=<tier>#quote-form.',
          'Interactive 25-Mile Palm Beach SVG Coverage Map (CoverageMap.astro) with clickable city pins, filterable 38-city directory, sticky mobile call-and-quote bar, and 44px+ WCAG touch targets.',
        ],
      },
      {
        heading: '38-City Local SEO, AEO/GEO Schema & Geo-EXIF Photography',
        paragraphs: [
          'To win both Google Maps and AI search citations without duplicate doorway copy, we authored 12 dedicated hauling service pages, 38 city pages across the 25-mile West Palm Beach radius (targeting coastal condo COI rules, HOA guidelines, estate cleanouts, and remodeling crews), and 10 interlinked Palm Beach County blog guides connected bidirectionally to their matching service hubs.',
          'Every page emits connected nested JSON-LD @graph markup (LocalBusiness / HomeAndConstructionBusiness, WebSite, Service, HowTo, FAQPage, BlogPosting, BreadcrumbList, and geo-anchored ImageObject) alongside sitemap-index.xml, an 81-entry geo-tagged image-sitemap.xml, open AI-crawler robots.txt, llms.txt, llms-full.txt, and a Bing IndexNow key.',
        ],
        bullets: [
          'All 17 site images compressed to 58.9-168.7 KB WebPs and embedded with binary EXIF IFD3 WGS-84 GPS coordinates spanning 0.0 to 24.4 miles from Downtown West Palm Beach, plus Adobe XMP, Dublin Core, IPTC Core, and sRGB ICC profiles.',
          '61 of 61 content pages verified with geo-anchored ImageObject JSON-LD and 81 of 81 image-sitemap.xml entries verified with image:geo_location tags.',
          'All 60 service, location, and blog pages measure between 910 and 992 editorial words (959-word average) with a maximum pairwise 5-gram overlap of just 4.0% across all 38 city pages (96%+ unique copy per municipality).',
        ],
      },
      {
        heading: 'Verified Pre-DNS Launch Baseline & Automated QA Scripts',
        paragraphs: [
          'Before handoff, we rewrote all 67 marketing and editorial pages in natural South Florida voice and built three repeatable project QA scripts (audit, voice-audit, and image-audit). Live multi-viewport browser QA at 1440x900, 1120x800, and 390x844 confirmed zero console errors, zero failed requests, zero broken images, zero horizontal mobile overflow, and Step 1 quote CTA visibility well above the 900px desktop fold (y = 655 to 712px).',
          'Launch scope disclosure: The production static build is pushed to GitHub and imported into Vercel configured for https://www.safeboundjunkremoval.com, awaiting final client custom-domain DNS cutover, live CRM webhook connection, GA4, and Google Search Console activation. Accordingly, no post-launch search traffic, ranking, or lead-volume claims are published here.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why did Lion Heart build Safebound Junk Removal on Astro instead of WordPress?',
        answer:
          'Astro Static Site Generation ships pure pre-rendered HTML and lightweight islands for interactive calculators with zero plugin bloat, compiling all 70 pages in ~0.5 seconds and delivering fast mobile load performance across 38 Palm Beach County city pages.',
      },
      {
        question: 'How did you keep 38 local city pages from triggering duplicate-content filters?',
        answer:
          'Every city page was individually authored around local housing stock, condo COI rules, HOA constraints, and disposal logistics, then verified programmatically: all 38 city pages scored 96%+ unique with a maximum pairwise 5-gram overlap of 4.0%.',
      },
      {
        question: 'Are live traffic or quote counts reported for Safebound Junk Removal yet?',
        answer:
          'No. The Vercel production build and automated QA audits are complete and verified, while custom-domain DNS cutover, live CRM webhook routing, GA4, and Search Console are pending client connection. Lion Heart publishes only verified baseline and engineering milestones.',
      },
    ],
    relatedServiceSlugs: ['web-development', 'digital-marketing', 'geo-exif-gbp-velocity'],
    relatedIndustrySlugs: ['moving-junk-removal-dumpsters', 'real-estate-commercial-hospitality'],
    relatedLocationSlugs: [
      'west-palm-beach-palm-beach-fl',
      'lake-worth-beach-greenacres-fl',
      'wellington-royal-palm-beach-fl',
    ],
  },
  {
    slug: 'palm-beach-truck-scale',
    clientName: 'Palm Beach Truck Weigh Scale',
    locationLabel: 'West Palm Beach & Palm Beach County, FL',
    category: 'Local SEO, GBP Alignment & 5-Schema AI Search Upgrade',
    imageKey: 'case-palm-beach-truck-scale',
    headlineMetric: '5 Sitewide JSON-LD Schemas',
    secondaryMetric: '28 Routes Verified · Zero Kiosk Downtime',
    liveUrl: 'https://palmbeachtruckscale.com',
    liveUrlLabel: 'Visit Live Site: palmbeachtruckscale.com ↗',
    clientLogo: {
      src: '/assets/case-palm-beach-truck-scale-logo.webp',
      width: 240,
      height: 240,
      alt: 'Palm Beach Truck Scale official dark-navy and bronze emblem logo',
    },
    metaTitle: 'Palm Beach Truck Scale: Local SEO & 5-Schema AEO | Lion Heart',
    metaDesc:
      'How Lion Heart upgraded Palm Beach Truck Weigh Scale in West Palm Beach with GBP alignment, 5 sitewide JSON-LD schemas, and zero kiosk downtime.',
    h1: 'Palm Beach Truck Weigh Scale: Non-Disruptive Local SEO, GBP Alignment & AI Search Architecture',
    eyebrow: 'VERIFIED UPGRADE · NEXT.JS LOCAL SEO, AEO & BRAND UNIFICATION',
    lead: 'How Lion Heart Advertising aligned a live 24/7 automated commercial truck weigh station in West Palm Beach with Google Business Profile, five sitewide JSON-LD schemas, and unified branding without touching its kiosk APIs.',
    directAnswer:
      'Lion Heart Advertising upgraded Palm Beach Truck Weigh Scale (2900 Tuxedo Ave, West Palm Beach, FL 33405; Weighmaster License #WM-774921) for Local SEO, GEO, AEO, and AIO across its live Next.js 16.2.6 kiosk platform. Across eight clean production commits, we unified brand logos and alt tags, wired GBP-matched NAP and Google Maps links globally, and deployed five sitewide JSON-LD schemas with zero changes to interior weighing workflows or APIs.',
    verifiedMetrics: [
      {
        label: 'Production Build',
        value: '28/28 Routes Clean',
        note: '0 TypeScript or build errors across static + dynamic Next.js 16.2.6 App Router routes',
      },
      {
        label: 'Structured Data Stack',
        value: '5 JSON-LD Schemas',
        note: 'LocalBusiness (50-mi GeoCircle + $20 Offer), WebSite, FAQPage, BreadcrumbList & Speakable',
      },
      {
        label: 'Operational Safety',
        value: '0 Kiosk Changes',
        note: '24/7 automated /lane-1, /dmv, QR /verify/[ticketId] & Supabase APIs preserved intact',
      },
      {
        label: 'Brand & Image Hygiene',
        value: '100% Unified',
        note: 'Legacy SafeBound Moving logos replaced sitewide plus branded alt text across 7 core files',
      },
    ],
    sections: [
      {
        heading: 'The Real-World Constraint: Fix Search & Brand Visibility Without Touching Live Kiosk Ops',
        paragraphs: [
          'Palm Beach Truck Weigh Scale (branded on-site as Palm Beach Truck Scale and operated by SafeBound at 2900 Tuxedo Ave, West Palm Beach, FL 33405, Weighmaster License #WM-774921) serves commercial trucking fleets, independent owner-operators, construction haulers, waste fleets, and local Florida drivers needing DMV-accepted certified weight certificates for homemade trailers, boat trailers, utility vehicles, and RVs.',
          'Their existing Next.js 16.2.6, React 19.2.4, TypeScript 5, Tailwind CSS v4, and Supabase web application already ran 24/7 automated lane weighing, fleet PIN check-in, QR ticket verification, and Microsoft Graph email receipts cleanly. The problem was external discovery and identity: the site lacked Google Business Profile NAP parity, structured data for search and AI assistants, route-level Open Graph metadata, and unified branding (still showing legacy SafeBound Moving & Storage logos, favicons, alt text, and generic map links).',
        ],
      },
      {
        heading: 'Google Business Profile Alignment & Route-Level Technical SEO',
        paragraphs: [
          'Working strictly around the live weighing logic so zero automated kiosk lanes or backend endpoints were disturbed, we built a global GBP-matched NAP footer component (NapFooter.tsx) wired into the root Next.js layout.',
        ],
        bullets: [
          'Embedded inline Schema.org LocalBusiness, PostalAddress, and GeoCoordinates microdata, click-to-call (561) 683-5000 links, 24/7 operating hours metadata, and a live Google Maps Place iframe.',
          'Replaced generic map search links across page.tsx, NapFooter.tsx, and jsonLd.tsx with the client exact Google Maps directions URL for 2900 Tuxedo Ave.',
          'Installed Google Search Console site verification in layout.tsx, expanded root local/service keywords from 9 to 18 terms, and added geo.region, geo.placename, geo.position, and ICBM meta tags.',
          'Upgraded route-level metadata and Open Graph tags on /dmv and /lane-1, created metadata layout support for /verify, and hardened sitemap.ts and robots.ts with explicit Googlebot rules and canonical host directives.',
        ],
      },
      {
        heading: '5-Schema JSON-LD Architecture for Voice & AI Answer Engines',
        paragraphs: [
          'Commercial drivers on I-95 or Florida Turnpike and local trailer owners frequently ask Google Assistant, Siri, or ChatGPT where to get a certified public weigh ticket open 24/7 near West Palm Beach. We created jsonLd.tsx to inject five synchronized JSON-LD schemas sitewide alongside visible semantic HTML.',
        ],
        bullets: [
          'LocalBusiness schema specifying 3 structured Offer entries (including the $20 flat-rate certified public weigh-in), a 50-mile GeoCircle covering Palm Beach, Broward, Martin County, and the Treasure Coast, and explicit knowsAbout logistics topics.',
          'WebSite, BreadcrumbList, FAQPage (7 driver & DMV questions), and WebPage with SpeakableSpecification wired directly to a visible semantic FAQ list (<dl>/<dt>/<dd>), third-person entity <article> overview, and machine-readable <aside> service cards.',
        ],
      },
      {
        heading: 'Unified Branding & Verified Production Deployment',
        paragraphs: [
          'We swapped legacy SafeBound Moving & Storage artwork sitewide for the official Palm Beach Truck Scale logo and gold Palm Beach emblem icons (/icon.png and /apple-icon.png), and updated image alt attributes across all seven web and transactional-email templates (including live receipts and QR verification views).',
          'Eight clean commits shipped directly to origin/main with npm run build compiling all 28 static and dynamic routes cleanly with zero TypeScript errors and zero changes to interior kiosk workflows, APIs, or database schema. Scope transparency: post-launch search traffic, rankings, and GBP Insights metrics are not included in this workspace and are never estimated.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Did upgrading Local SEO and schema require rewriting Palm Beach Truck Scale kiosk software?',
        answer:
          'No. All existing 24/7 self-service weighing lanes (/lane-1), DMV certificate flows (/dmv), QR ticket verification (/verify/[ticketId]), admin tools, Supabase database schema, and Microsoft Graph receipt emails remained completely untouched.',
      },
      {
        question: 'What structured data schemas were deployed for Palm Beach Truck Weigh Scale?',
        answer:
          'Five sitewide JSON-LD schemas: LocalBusiness (including the $20 flat-rate public weigh-in Offer and a 50-mile GeoCircle across South Florida and the Treasure Coast), WebSite, FAQPage with 7 Q&As, BreadcrumbList, and WebPage with SpeakableSpecification for voice assistants.',
      },
      {
        question: 'Can Lion Heart perform a similar non-disruptive SEO/AEO upgrade on an existing custom web app?',
        answer:
          'Yes. When a business already owns a working Next.js, React, or custom SaaS application, we layer in clean technical SEO, GBP alignment, JSON-LD entity graphs, and brand hygiene without disrupting production backend logic.',
      },
    ],
    relatedServiceSlugs: ['digital-marketing', 'web-development', 'geo-exif-gbp-velocity'],
    relatedIndustrySlugs: ['moving-junk-removal-dumpsters', 'real-estate-commercial-hospitality'],
    relatedLocationSlugs: [
      'west-palm-beach-palm-beach-fl',
      'lake-worth-beach-greenacres-fl',
      'boynton-beach-fl',
    ],
  },
  {
    slug: 'tech-service-today',
    clientName: 'Tech Service Today',
    locationLabel: 'Boynton Beach, FL (Nationwide 24/7 IT Field Dispatch)',
    category: 'Custom Next.js 15 Enterprise Operations Prototype',
    imageKey: 'case-tech-service-today',
    headlineMetric: '14 Custom Dispatch UI Modules',
    secondaryMetric: '6-Tool SaaS Consolidation Prototype',
    liveUrl: 'https://techservicetoday.com',
    liveUrlLabel: 'Client Corporate Site: techservicetoday.com ↗',
    metaTitle: 'Tech Service Today: Custom Next.js Field Dispatch | Lion Heart',
    metaDesc:
      'Interactive Next.js 15, Leaflet GPS, and Haversine skill-matching field IT dispatch prototype built for Boynton Beach FL nationwide firm Tech Service Today.',
    h1: 'Tech Service Today: Custom Enterprise IT Field Dispatch & Operations Platform Prototype',
    eyebrow: 'CUSTOM APP PROTOTYPE · NEXT.JS 15, LEAFLET GPS & SAAS CONSOLIDATION',
    lead: 'How Lion Heart Advertising architected an interactive Next.js 15 and Leaflet GPS dispatch platform prototype unifying six operational workflows for Boynton Beach nationwide IT field-services dispatcher Tech Service Today.',
    directAnswer:
      'Lion Heart Advertising engineered an interactive Next.js 15, React 19, TypeScript 5.7, and Leaflet 1.9.4 enterprise IT field-service dispatch prototype for Boynton Beach, Florida firm Tech Service Today. Across 14 custom UI components, the pre-production prototype models a 16-hour drag-and-drop Gantt timeline, GPS radius map, Haversine skill-matching dispatcher, mobile technician portal, unified inbox, quoting calculator, and QuickBooks REST v3 JSON billing preview.',
    verifiedMetrics: [
      {
        label: 'Prototype Modules Built',
        value: '14 UI Components',
        note: 'Role-switching enterprise workspace covering Month 1-2 dispatch core & Month 3-5 previews',
      },
      {
        label: 'Dispatch Engine Views',
        value: '4 Live Modes',
        note: '16-hr drag-and-drop Gantt, Leaflet GPS map (15-mi radii), Kanban board & skill table',
      },
      {
        label: 'Production Build Health',
        value: '0 TS Errors',
        note: 'Clean Next.js 15 compilation: 31.5 kB page JS and 143 kB First Load JS bundle',
      },
      {
        label: 'Delivery Stage',
        value: 'Pre-Prod Prototype',
        note: 'Local interactive prototype prior to live DB, Twilio, and QuickBooks API integration',
      },
    ],
    sections: [
      {
        heading: 'The Legacy SaaS Sprawl Problem in 24/7 Nationwide IT Dispatch',
        paragraphs: [
          'Headquartered in Boynton Beach, Florida, Tech Service Today dispatches 1099 and W-2 field technicians nationwide under tight commercial SLAs for retail, banking, and hospitality enterprises covering structured Cat6/fiber cabling, Cisco/Meraki networking, POS hardware, server racks, A/V signage, VoIP, and access control.',
          'Operating that 24/7 dispatch network across six disconnected off-the-shelf SaaS products (Fieldpoint for dispatch, Salesforce and HubSpot for CRM/sales, Front and Dialpad for communications, plus QuickBooks seat add-ons) created manual double-entry, coordinator-to-technician silos, delayed billing cycles, and steep per-seat scaling limits. Per the client planning proposal, consolidating all six workflows into one custom-owned enterprise platform along a 6-month roadmap aimed to eliminate an estimated $250,000/month in legacy SaaS overhead (a planning target, not a realized post-launch metric).',
        ],
      },
      {
        heading: 'Month 1-2 Core Delivered: Intelligent Dispatch Grid & Haversine Skill Matching',
        paragraphs: [
          'Built in Next.js 15 (App Router), React 19, TypeScript 5.7, Tailwind CSS 3.4, Lucide React, and Leaflet 1.9.4 over a centralized React Context store and seeded nationwide dataset, the dark-mode enterprise workspace lets stakeholders switch live between Lead Dispatcher, Field Tech, Accounting & Billing, and Executive / Architect roles alongside a live KPI bar and 6-month SLA architecture roadmap.',
        ],
        bullets: [
          '4 Synchronized Dispatch Views: a 16-hour HTML5 drag-and-drop Gantt timeline with 8-hour technician utilization and overtime bars; an interactive Leaflet GPS map with live technician pins, 15-mile coverage circles, priority markers, and metro quick-zoom (Boynton Beach / S. FL HQ, Dallas, Atlanta, Nationwide); a Kanban stage board; and a searchable skill/radius table (15 to 150 miles).',
          'Weighted Geo-Routing & Skill-Matching Engine: computes exact Haversine mileage and ranks candidate field techs using weighted scoring (50% skills and certifications, 30% geographic proximity, 20% availability and rating) with 1-click dispatch.',
          'Full Work-Order Lifecycle & Digital Sign-Off: ticket intake modal, status stepper from Triage through Invoiced, live SLA countdowns, deliverables checklist, site photo gallery, immutable audit trail, and HTML5 canvas customer signature capture.',
        ],
      },
      {
        heading: 'Month 3-5 Functional Module Previews Built Into the Prototype',
        paragraphs: [
          'To give executive stakeholders and coordinators a tangible blueprint before Phase 2 backend provisioning, we also shipped working front-end previews of the downstream field, communication, quoting, and accounting workflows inside the same application.',
        ],
        bullets: [
          'Zero-Install Mobile Field Technician Portal: mobile/tablet web interface with 1-tap Accept or Decline (with reason modal), En Route and simulated GPS geofence check-in, live on-site stopwatch, Google Maps navigation handoff, photo upload simulator, on-glass signature canvas, and direct SMS to dispatch.',
          'Unified Coordinator Inbox: ticket-linked multi-channel stream combining SMS, call logs, internal notes, and SLA breach alerts in one pane.',
          'CRM & Dynamic Quoting Engine: commercial account/site directory, live labor/parts/travel/tax/gross-margin quote calculator, simulated client approval, and 1-click conversion into an active dispatch work order.',
          'Financials & QuickBooks API Preview: completed-order revenue, technician payout, and gross-margin ledger with simulated single/batch sync and live QuickBooks REST API v3 JSON payload inspection.',
        ],
      },
      {
        heading: 'Verified Build Status & Transparent Scope Boundaries',
        paragraphs: [
          'The prototype compiled with zero TypeScript or production build errors (31.5 kB page JS, 143 kB First Load JS), passed local verification at http://localhost:3000 with HTTP 200, and underwent responsive visual review to resolve header wrapping.',
          'Honest scope disclosure: This engagement represents a pre-production interactive software prototype only. It has not yet been deployed to a public production domain, and live PostgreSQL/Prisma databases, Twilio SMS/voice trunks, QuickBooks OAuth credentials, marketing website redesign, and Local SEO were explicitly outside Phase 1 scope. The $250,000/month SaaS recovery figure and 99.99% uptime benchmark represent client planning targets rather than measured post-launch results.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is the Tech Service Today dispatch platform currently live in production?',
        answer:
          'No. The deliverables documented here are an interactive Next.js 15 pre-production prototype covering the Month 1-2 dispatch core and Month 3-5 module previews prior to live PostgreSQL, Twilio, and QuickBooks API provisioning. Their corporate site remains at techservicetoday.com.',
      },
      {
        question: 'How does the technician matching engine rank field engineers?',
        answer:
          'The geo-routing module computes Haversine mileage between each work-order site and nationwide technicians, then scores candidates across three weighted criteria: 50% required skills and certifications, 30% distance/proximity, and 20% availability and technician rating.',
      },
      {
        question: 'Does Lion Heart build full-stack custom internal web apps beyond marketing websites?',
        answer:
          'Yes. Alongside SEO, AEO, GEO, and high-converting marketing sites, Lion Heart engineers custom Next.js portals, CRM/dispatch API bridges, and interactive operational prototypes that help service companies replace fragmented per-seat SaaS stacks.',
      },
    ],
    relatedServiceSlugs: ['custom-app-development', 'crm-dispatch-ai-integrations', 'strategy-analytics'],
    relatedIndustrySlugs: ['commercial-refrigeration-fire-security', 'electrical-generators-solar'],
    relatedLocationSlugs: ['boynton-beach-fl', 'delray-beach-fl', 'boca-raton-fl'],
  },
  {
    slug: 'safebound-realty',
    clientName: 'Safebound Realty',
    locationLabel: 'West Palm Beach & South Florida (Miami-Dade, Palm Beach & St. Lucie)',
    category: 'Luxury Brokerage Platform, Custom CRM, Client Portal & Gemini AI',
    imageKey: 'case-safebound-realty',
    headlineMetric: '84 Pages · 60 APIs · Custom CRM',
    secondaryMetric: 'Official FL Realtors Form Simplicity Partner',
    liveUrl: 'https://www.safeboundrealty.com',
    liveUrlLabel: 'Visit Live Site: safeboundrealty.com ↗',
    clientLogo: {
      src: '/assets/case-safebound-realty-logo.webp',
      width: 279,
      height: 180,
      alt: 'Safebound Realty brushed-gold emblem logo on dark charcoal',
    },
    metaTitle: 'Safebound Realty: Custom Brokerage CRM & AI Suite | Lion Heart',
    metaDesc:
      'How Lion Heart built an 84-page Next.js luxury brokerage, custom Supabase CRM, client portal, Gemini AI suite, and Form Simplicity partner app.',
    h1: 'Safebound Realty: Full-Stack Luxury Brokerage Platform, Custom CRM, Client Portal & Gemini AI Suite',
    eyebrow: 'FLAGSHIP FULL-STACK BUILD · NEXT.JS 16, SUPABASE CRM & AI SUITE',
    lead: 'How Lion Heart Advertising built a vertically integrated luxury real estate platform unifying an 84-page public brokerage, custom agent/broker CRM, private client portal, Gemini AI studio, and Python CMA valuation engine across South Florida.',
    directAnswer:
      'Lion Heart Advertising built the full-stack Next.js 16, React 19, and Supabase platform for Safebound Realty (6051 Southern Blvd, Suite 400, West Palm Beach, FL 33413), spanning 84 App Router pages, 60 API endpoints, 23 PostgreSQL RLS migrations, an in-house Agent & Broker CRM, a private Client Portal, an official Florida Realtors Form Simplicity partner integration, a Google Gemini AI suite, a Python CMA valuation engine, and 7 automated n8n/Twilio workflows.',
    verifiedMetrics: [
      {
        label: 'Full-Stack Scale',
        value: '84 Pages / 60 APIs',
        note: '99 compiled Next.js 16 Turbopack routes across 240 commits with 0 TypeScript errors',
      },
      {
        label: 'Database & Security',
        value: '23 RLS Migrations',
        note: 'Production Supabase PostgreSQL (us-east-2) with agent/broker/admin RBAC & bucket RLS',
      },
      {
        label: 'Industry Integration',
        value: 'Form Simplicity',
        note: 'Approved & listed inside Florida Realtors Form Simplicity Integration Partners directory',
      },
      {
        label: 'AI & Automation',
        value: 'Gemini + 7 n8n Flows',
        note: 'AI lead scoring, flyer/carousel studio, listing/bio writers, Python CMA & Twilio SMS drips',
      },
    ],
    sections: [
      {
        heading: 'Replacing Fragmented Luxury Brokerage Stacks With One Unified Platform',
        paragraphs: [
          'Safebound Realty (headquartered at 6051 Southern Blvd, Suite 400, West Palm Beach, FL 33413, serving Miami-Dade, Palm Beach, and St. Lucie Counties from Fisher Island and Boca Raton to Palm Beach, Wellington, Jupiter, and Vero Beach) operates a vertically integrated luxury residential brokerage paired with in-house white-glove moving and fine-art installation through Safebound Moving and Safebound Luxury.',
          'Most South Florida luxury brokerages stitch together generic IDX site templates, bloated per-seat third-party CRMs, disconnected legal form portals, and outside moving vendors. Safebound Realty partnered with Lion Heart Advertising to build one custom-owned digital platform covering editorial public discovery, a role-scoped Agent & Broker CRM, a private Client Portal, and direct Florida Realtors legal transaction workflows.',
        ],
      },
      {
        heading: 'Editorial Luxury Public Experience & Equestrian Property Architecture',
        paragraphs: [
          'We designed a custom ivory, deep charcoal, and antique-brass design system pairing Cormorant Garamond serif display headlines with Inter interface typography, light/dark theme support, a sticky mobile call bar, and responsive layouts across all 84 public and portal App Router pages.',
        ],
        bullets: [
          'Searchable MLS & pocket listings paired with interactive Google Maps (@react-google-maps/api) and dedicated equestrian/agricultural property specs (barn count, arena size and footing, zoning restrictions, and Wellington showground proximity).',
          'Full public content suite: About, Agents, Buying and Selling Guides, Domestic & Corporate Relocation hubs, Market Reports, Open House QR check-in pages, Knowledge Base FAQ, Careers, Contact, and a 17-article luxury real estate editorial blog.',
          'On-site Local SEO, AEO & News architecture: dynamic sitemap.xml, dedicated Google News /news-sitemap.xml, llms.txt & llms-full.txt, 3 county hubs (Miami-Dade, Palm Beach, St. Lucie), 3 luxury destination spotlights (Fisher Island, Palm Beach Island, Boca Raton), programmatic /neighborhoods/[city]/[subdivision] routes, and RealEstateAgent, RealEstateListing, BreadcrumbList, FAQPage + SpeakableSpecification, AboutPage, Person, and NewsArticle JSON-LD.',
        ],
      },
      {
        heading: 'Custom Agent & Broker CRM (/admin), Client Portal (/portal) & Form Simplicity',
        paragraphs: [
          'Beneath the public brokerage sits a production Supabase PostgreSQL backend (SafeboundRealty in us-east-2) fortified with 23 SQL migrations, granular agent/broker/admin permission RPCs, and ownership-enforced Row Level Security (RLS) across both database records and private document storage buckets.',
        ],
        bullets: [
          'Custom Agent & Broker CRM (/admin): global command-bar search, My Day KPI dashboard, urgency-bucketed lead pipeline with co-buyer intake, transactions and parties tracking, commissions ledger and owner metrics, compliance review queue, automated MLS/Zillow RapidAPI sync, Microsoft Azure/Graph Outlook email and showing calendar sync, Twilio two-way SMS, and official Florida Realtors Form Simplicity integration (active-user sync, transaction creation, file/provider sync, and PDF archiving).',
          'Private Client & Co-Buyer Portal (/portal): dedicated login and password flows, live deal progress, People On Your File directory, ownership-verified document downloads, saved searches, favorite listings, showing feedback ratings, and direct agent messaging.',
          'Public Showing Intake & Calendar Sync: /api/showings creates CRM leads and showing records, triggers automated confirmation/reminder drips, and pushes events directly to Outlook calendars and iCal feeds.',
        ],
      },
      {
        heading: 'Google Gemini AI Suite, Python CMA Engine & 7 n8n/Twilio Workflows',
        paragraphs: [
          'To cut administrative drag for luxury agents without sacrificing brand polish, we integrated the Vercel AI SDK with Google Gemini models alongside a custom Python comparative market analysis (CMA) service and seven automated n8n plus Twilio workflows.',
        ],
        bullets: [
          'AI Lead Scoring (gemini-2.0-flash) scoring incoming prospects 1-100 into hot, warm, and cold tiers with concrete next actions, plus AI Listing Description Writer (gemini-2.0-flash) and AI Agent Bio Generator (gemini-1.5-flash).',
          'AI Marketing Studio & Social Asset Exporter (gemini-1.5-pro tool-calling assistant paired with html2canvas/jsPDF) creating live property copy and exporting 8.5x11 print PDFs, 1:1 Instagram PNGs, 9:16 Story PNGs, and 3-slide social carousels.',
          'Python CMA Home Valuation Engine (comps_calculator.py via /api/valuation/estimate and interactive CompsMap) modeling residential, gated-community, and agricultural/equestrian comparables.',
          '7 Automated n8n + Twilio Workflows: instant lead SMS alerts, 5-touch and Day 3-30 nurture drips, showing confirmations, after-hours AI SMS replies, matched-buyer listing alerts, and weekly cold-lead re-engagement.',
        ],
      },
      {
        heading: 'Verified Engineering Milestones & Honest Launch Scope Notes',
        paragraphs: [
          'Across 240 Git commits, all 99 compiled Next.js 16 Turbopack build routes (84 App Router pages and 60 API endpoints) passed strict TypeScript checks (tsc --noEmit) and clean production builds. Production Supabase tables, permission RPCs, RLS policies, and storage buckets were verified live, matching Vercel environment variables across Supabase, Azure, Form Simplicity, Twilio, n8n, Google Maps, RapidAPI, and Gemini, plus GA4, Google Search Console, Bing Webmaster verification, Vercel Analytics, and CallRail dynamic call tracking wired in root layout.',
          'Scope transparency: Safebound Realty is officially approved and listed inside Florida Realtors Form Simplicity Integration Partners directory, and passed internal portal security hardening locking down compliance queues, automation stats, storage RLS, and broker scoping. Off-site Google Business Profile claiming and directory citations were delivered as an action checklist, final live QA for Azure Entra tenant admin consent and Form Simplicity production tokens sits on the client launch checklist, and no post-launch GA4 traffic or lead-conversion metrics are claimed yet.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Did Lion Heart build Safebound Realty CRM and Client Portal from scratch or reskin a third-party tool?',
        answer:
          'We built both the Agent & Broker CRM (/admin) and the private Client & Co-Buyer Portal (/portal) custom in Next.js 16, TypeScript, and Supabase PostgreSQL with 23 RLS migrations, 60 custom API routes, and direct integrations to Form Simplicity, Microsoft Graph/Outlook, Twilio, n8n, and Google Gemini.',
      },
      {
        question: 'What is Safebound Realty Form Simplicity integration?',
        answer:
          'Safebound Realty was approved and listed inside Florida Realtors Form Simplicity Integration Partners directory. The platform implements active-user sync, legal transaction creation, file and provider syncing, and archived PDF document workflows directly from the CRM.',
      },
      {
        question: 'Does this case study report post-launch GA4 traffic or closed deal volume yet?',
        answer:
          'No. All reported numbers reflect verified codebase, database, security-audit, and partner-approval milestones (84 App Router pages, 60 API endpoints, 23 Supabase migrations, 17 published articles, and Form Simplicity partner listing). Lion Heart never invents post-launch analytics.',
      },
    ],
    relatedServiceSlugs: ['custom-app-development', 'web-development', 'crm-dispatch-ai-integrations'],
    relatedIndustrySlugs: ['real-estate-commercial-hospitality', 'moving-junk-removal-dumpsters'],
    relatedLocationSlugs: [
      'west-palm-beach-palm-beach-fl',
      'wellington-royal-palm-beach-fl',
      'boca-raton-fl',
    ],
  },
  {
    slug: 'best-american-van-lines',
    clientName: 'Best American Van Lines',
    locationLabel: 'Las Vegas, NV & Western Interstate Corridors (CA, NV, AZ, UT)',
    category: 'Paid-Search Lead Funnel, Cost Calculator & Granot CRM',
    imageKey: 'case-best-american-van-lines',
    headlineMetric: '34 SSG Pages · 60+ UTM Variants',
    secondaryMetric: '50-Item Cost Calculator & Granot CRM',
    liveUrl: 'https://www.bestmovingvanline.com',
    liveUrlLabel: 'Visit Live Site: bestmovingvanline.com ↗',
    clientLogo: {
      src: '/assets/case-best-american-van-lines-logo.webp',
      width: 240,
      height: 208,
      alt: 'Best American Van Lines mascot logo',
    },
    metaTitle: 'Best American Van Lines: PPC Funnel & Cost Tool | Lion Heart',
    metaDesc:
      'How Lion Heart built a 34-page Next.js interstate moving funnel, 50-item Haversine cost calculator, 60+ UTM variants, and Granot CRM integration.',
    h1: 'Best American Van Lines: Cross-Country Moving Funnel, 50-Item Cost Calculator & Granot CRM Gateway',
    eyebrow: 'VERIFIED FUNNEL BUILD · NEXT.JS 16, PAID SEARCH CRO & GRANOT API',
    lead: 'How Lion Heart Advertising evolved a single-carrier moving funnel into Best American Van Lines, pairing an interactive 50-item Haversine cost calculator, 60+ PPC message-match variants, and dual-layer anti-fraud Granot CRM routing.',
    directAnswer:
      'Lion Heart Advertising built and rebranded Best American Van Lines (bestmovingvanline.com, headquartered in Las Vegas, NV, serving cross-country and Western CA, NV, AZ, and UT corridors) on Next.js 16, React 19, and Vercel. Across 34 pre-rendered SSG pages and 73 production commits, the platform combines a 3-step ZIP-validated quote funnel, an interactive 50-item Haversine moving cost calculator, 60+ utm_content ad-group variants, anti-fraud Granot CRM routing, and clean GTM, GA4, Google Ads, Microsoft UET, Clarity, and CallRail attribution.',
    verifiedMetrics: [
      {
        label: 'Deployed SSG Footprint',
        value: '34 Static Pages',
        note: '12 core/funnel pages, 4 state hubs (CA/AZ/NV/UT), 9 city pages, 6 articles & 3 guides',
      },
      {
        label: 'PPC Message Match',
        value: '60+ UTM Variants',
        note: 'Dynamic utm_content ad-group and corridor copy matching for Google & Microsoft Ads',
      },
      {
        label: 'Lead Gate Tooling',
        value: '50-Item Calculator',
        note: '8 room categories, 4 service tiers, Haversine ZIP mileage & blurred-estimate reveal',
      },
      {
        label: 'CRM & Attribution',
        value: 'Granot + 6 Trackers',
        note: 'Anti-fraud Granot/HelloMoving API, GTM, GA4, Google Ads, Bing UET, Clarity & CallRail',
      },
    ],
    sections: [
      {
        heading: 'Rebranding From a Single-Carrier Funnel Into a Consumer Comparison Platform',
        paragraphs: [
          'Originally launched as a single-carrier paid-search funnel for US Safe Moving, the client needed to evolve into an independent interstate mover comparison and consumer advocacy brand (Best American Van Lines, featuring US Safe Moving, American Made Mover, and Safebound Moving & Storage) targeting cross-country relocators and high-value Western corridors across California, Nevada, Arizona, and Utah.',
          'At the same time, paid moving traffic on Google Ads and Microsoft Ads suffers from steep click costs, fake or bot submissions, double-counted conversion tags, CallRail React hydration errors, and broken styling inside Instagram in-app WebViews. Every technical conversion leak had to be fixed at the code level.',
        ],
      },
      {
        heading: 'Interactive 50-Item Moving Cost Calculator & 3-Step ZIP Quote Funnel',
        paragraphs: [
          'Built in Next.js 16.1.6 (App Router, Turbopack, SSG), React 19.2.4, TypeScript 5.7.3, Tailwind CSS v4.2, Radix UI, and React Hook Form + Zod, the redesigned site unifies a custom mascot brand identity (#1B263B Navy, #FF9F1C Orange, #E0FBFC Mint; Inter and Quicksand typography) with hex-safe WebView styling and mobile-first conversion UX.',
        ],
        bullets: [
          'ZIP-First 3-Step Funnel (/ -> /lp -> /thank-you): passes origin and destination ZIPs into a progressive 3-step form with live Zippopotam.us city/state validation, auto-advancing inputs, phone auto-formatting, interactive calendar date picker, and an urgency-focused dispatch confirmation view.',
          'Interactive Moving Cost Calculator (/calculator): real-time inventory estimator covering 50 household items across 8 room categories ($5.50/cu ft base rate), 4 service tiers (Self-Service, Basic, Full Service, White Glove), automatic Haversine ZIP-to-ZIP distance math, and a blurred-estimate lead gate that smoothly reveals and scrolls to the quote form once calculated.',
          'Comparison & E-E-A-T Trust Architecture: homepage Top-3 mover grid, ranked /cross-country-moving-experts breakdown, /reviews with Verified Carrier and Verified Broker badges, /about vetting methodology and analyst profile, 3 moving guides, and 6 illustrated consumer-protection blog articles.',
        ],
      },
      {
        heading: 'Granot CRM Anti-Fraud Gateway, 60+ PPC Variants & Clean Attribution',
        paragraphs: [
          'Paid search fails when junk leads pollute the sales floor or duplicate pixels distort bidding algorithms. We engineered /api/submit-lead and lib/validation.ts to scrub traffic before it ever reaches sales reps, while eliminating conversion-tag double-firing and hydration bugs.',
        ],
        bullets: [
          'Direct Server-Side Granot / HelloMoving CRM Integration: maps estimated volume, normalizes multi-key phone formats, passes gclid, msclkid, and full UTMs straight into CRM records, and blocks junk via a honeypot trap, 50+ disposable email blocklist, and fake name/phone validation.',
          'Programmatic State, City & PPC Message Match: 4 state hubs (CA, AZ, NV, UT) and 9 city landing pages (Los Angeles, San Francisco, San Diego, Scottsdale, Phoenix, Las Vegas, Henderson, Salt Lake City, Park City) paired with 60+ utm_content ad-group/route copy variants in lib/utm-content-map.ts for Google Ads Quality Score alignment.',
          'Unified Multi-Channel Analytics & Tracking: Google Tag Manager, GA4, Google Ads conversion tracking, Microsoft Advertising UET, Microsoft Clarity heatmaps and recordings, and CallRail dynamic call tracking with sessionStorage click-ID persistence, plus Organization, MovingCompany, AboutPage, WebApplication, FAQPage, and BreadcrumbList JSON-LD.',
        ],
      },
      {
        heading: 'Verified Launch Milestones & Honest Scope Boundaries',
        paragraphs: [
          'Across 73 production commits deployed live on Vercel (https://www.bestmovingvanline.com), all 34 static/SSG user-facing pages, /api/submit-lead, dynamic sitemap.ts, and robots.ts compile with zero TypeScript or build errors. Microsoft Clarity session reviews directly drove shipped UX upgrades including the mobile navigation drawer, interactive calendar date picker, and auto-scrolling calculator reveal.',
          'Scope transparency: This engagement focused strictly on rebranding, Next.js CRO engineering, paid-search message match, Granot CRM lead routing, and analytics hygiene (no AI chatbot or Google Business Profile management was part of this codebase). Live ad spend, CPL, conversion rate, and traffic counts live inside the client GA4, Google Ads, Microsoft Ads, CallRail, and Granot accounts rather than in the repo, so no unverified performance KPIs are invented here.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How does the Best American Van Lines moving cost calculator drive qualified leads?',
        answer:
          'Homeowners select from 50 household items across 8 rooms, choose one of 4 service tiers, and enter origin/destination ZIP codes for live Haversine distance pricing. The blurred-estimate lead gate requires real contact details validated against disposable email and fake-phone filters before routing directly into Granot CRM.',
      },
      {
        question: 'What did Lion Heart fix on the tracking and paid-search attribution side?',
        answer:
          'We eliminated double-firing lead conversion tags, resolved CallRail React hydration errors and Instagram in-app WebView rendering issues, persisted gclid/msclkid/UTM parameters across pages in sessionStorage, and mapped 60+ utm_content copy variants to lift ad-to-page message match.',
      },
      {
        question: 'Does Lion Heart publish live ad spend or Cost Per Lead numbers for Best American Van Lines?',
        answer:
          'No. Those live advertising metrics reside privately inside the client Google Ads, Microsoft Ads, GA4, CallRail, and Granot accounts. Every milestone listed above is verified strictly from the deployed production codebase.',
      },
    ],
    relatedServiceSlugs: ['web-development', 'digital-marketing', 'strategy-analytics'],
    relatedIndustrySlugs: ['moving-junk-removal-dumpsters'],
    relatedLocationSlugs: ['atlantic-highlands-nj', 'delray-beach-fl'],
  },
]

export const caseStudiesBySlug: Record<string, CaseStudyData> = Object.fromEntries(
  allCaseStudies.map((c) => [c.slug, c]),
)
