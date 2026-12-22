import type { ImageManifestKey } from './hero-images'

export interface SubService {
  title: string
  description: string
  badge: string
}

export interface FAQItem {
  question: string
  answer: string
}

export interface ServiceData {
  slug: string
  heroImageKey: ImageManifestKey
  metaTitle: string
  metaDesc: string
  tagline: string
  h1: string
  lead: string
  directAnswer: string
  startingPrice: string
  paragraphs: string[]
  subServices: SubService[]
  faqs: FAQItem[]
  relatedBlogSlugs: string[]
  relatedServiceSlugs: string[]
  relatedDiySlugs: string[]
  relatedLocationSlugs: string[]
}

export const servicesData: Record<string, ServiceData> = {
  'digital-marketing': {
    slug: 'digital-marketing',
    heroImageKey: 'hero-digital-marketing',
    metaTitle: 'Local Marketing & Advertising Agency NJ FL | Lion Heart',
    metaDesc:
      'Local marketing & advertising agency for Atlantic Highlands NJ & Delray Beach FL. Local SEO, Google Maps, Bing Ads & 24/7 AI Voice from $499/mo.',
    tagline: 'LOCAL MARKETING & ADVERTISING // SEO • SEM • MAP PACK',
    h1: 'Local Digital Marketing & Advertising',
    lead: 'One accountable local marketing and advertising company delivering predictable inbound calls and lower Cost Per Acquisition across Google Search, Google Maps, Bing Ads, and AI discovery: without 12-month agency lock-in.',
    directAnswer:
      'Lion Heart Advertising is a full-service local marketing and advertising company serving Atlantic Highlands, Monmouth County NJ, and Delray Beach FL: unifying Local SEO, Google Map Pack dominance, high-intent Google and Microsoft (Bing) Ads, brand campaigns, and 24/7 bilingual AI call capture starting at $499 to $995/month month-to-month.',
    startingPrice: 'From $499/mo',
    paragraphs: [
      'Most business owners we talk with along Route 35, Route 36, Broad Street in Red Bank, or down in Delray Beach are tired of hiring two or three disconnected vendors to run their local marketing and advertising. Your SEO vendor blames the landing page, your paid search manager blames the front desk, and nobody owns the single number that actually pays payroll: Cost Per Qualified Acquisition.',
      'We built our Local Digital Marketing & Advertising practice around single-team, closed-loop accountability. Every click you earn, whether organic from Google Maps, cited by ChatGPT Search and Google AI Overviews, or paid via high-intent Google and Microsoft (Bing) Ads, lands on fast, mobile-first Next.js pages engineered to turn local visitors into booked phone calls and calendar appointments.',
      'Over 17+ years serving contractors, medical clinics, attorneys, hospitality venues, and B2B firms across New Jersey and Florida, we have proven this discipline repeatedly: lifting residential roofing organic rankings by 300% while cutting paid cost per conversion by more than $50 per lead.',
      'Instead of burying your budget inside manual monthly busywork, we automate technical On-Page SEO, AEO, GEO, schema markup, and Google Business Profile upkeep so your monthly spend stays focused on real revenue capture and compounding local authority.',
    ],
    subServices: [
      {
        badge: 'LOCAL MAP PACK',
        title: '20-Mile Geo-Circumference Local SEO',
        description:
          'Expand Google Business Profile rankings beyond your immediate block with clean NAP citations, geo-tagged photography, localized service hubs, and automated 5-star review velocity.',
      },
      {
        badge: 'PAID SEARCH',
        title: 'Google Ads & Local Service Ads (LSA)',
        description:
          'High-intent commercial search campaigns protected by aggressive negative keyword sculpting so you stop paying for DIY researchers and out-of-area clicks.',
      },
      {
        badge: 'LOWER CPC',
        title: 'Microsoft Advertising (Bing Ads) & Copilot',
        description:
          'Capture affluent desktop homeowners and B2B buyers at 30–45% lower Cost Per Click than Google while directly strengthening the index that powers ChatGPT Search.',
      },
      {
        badge: 'AI SEARCH',
        title: 'Integrated AEO & GEO Visibility',
        description:
          'Pair traditional search rankings with Answer Engine and Generative Engine entity architecture so buyers find your name inside Google AI Overviews and ChatGPT.',
      },
      {
        badge: 'CONVERSION',
        title: 'Dedicated High-Conversion Landing Pages',
        description:
          'Every paid and organic campaign routes to fast, distraction-free mobile landing pages with instant click-to-call, social proof, and under-60-second SMS backup.',
      },
      {
        badge: 'RETARGETING',
        title: 'Warm Prospect Retargeting & Reactivation',
        description:
          'Stay top-of-mind with website visitors and revive unclosed past estimates through compliant display retargeting and automated SMS/email follow-up.',
      },
    ],
    faqs: [
      {
        question: 'Can Lion Heart Advertising handle all of our local business marketing and advertising under one roof?',
        answer:
          'Yes. Headquartered at 66 West Washington Ave in Atlantic Highlands, NJ with a regional hub in Delray Beach, FL, Lion Heart Advertising manages full-funnel local marketing and advertising in one coordinated system: Google Business Profile optimization, 20-mile Local SEO, AEO and GEO for ChatGPT and Google AI Overviews, Google and Bing paid search, branding, Next.js web design, and 24/7 bilingual AI voice lead capture starting at $499/mo with zero long-term lock-in.',
      },
      {
        question: 'How does Lion Heart Advertising lower our Cost Per Acquisition (CPA)?',
        answer:
          'We fix the conversion bucket before scaling ad spend. By pairing fast Next.js landing pages, strict negative keyword filtering on Google and Bing Ads, local Map Pack authority, and 24/7 AI call answering with 60-second missed-call text-back, more of your existing clicks turn into booked jobs: driving CPA down immediately.',
      },
      {
        question: 'Should we run Google Ads, Microsoft (Bing) Ads, or Local SEO first?',
        answer:
          'If you need immediate calls this week, Google Local Service Ads and tightly targeted Google/Bing Search campaigns deliver cash flow fast while Local SEO, AEO, and GEO compound permanent unpaid traffic underneath. Our $499/mo AI Voice & Local Map Pack Rescue plugs phone leaks first so no ad click is wasted.',
      },
      {
        question: 'How fast do local SEO and Map Pack rankings move in Monmouth County?',
        answer:
          'Call capture and missed-call SMS recovery generate measurable revenue within week one. Google Business Profile and Map Pack visibility shifts typically build across days 30 to 90, while competitive multi-town organic rankings compound steadily across months 3 through 12.',
      },
      {
        question: 'Do we keep ownership of our Google Ads, Bing Ads, and Analytics accounts?',
        answer:
          'Yes, 100%. Every ad account, Google Business Profile, GA4 property, and landing page is registered under your company name with zero hostage fees and month-to-month flexibility.',
      },
    ],
    relatedBlogSlugs: [
      'what-is-lead-generation-comprehensive-guide',
      'benefits-of-bing-ads-microsoft-advertising-guide',
      'local-seo-google-map-pack-20-mile-radius-monmouth-county',
    ],
    relatedServiceSlugs: ['ai-voice-receptionist', 'aeo-geo-ai-search', 'strategy-analytics'],
    relatedDiySlugs: ['local-seo', 'claim-google-map', 'keyword-research'],
    relatedLocationSlugs: ['atlantic-highlands-nj', 'middletown-nj', 'red-bank-nj'],
  },

  'web-development': {
    slug: 'web-development',
    heroImageKey: 'hero-web-development',
    metaTitle: 'Next.js Web Development & CRO Agency NJ | Lion Heart',
    metaDesc:
      'Replace sluggish WordPress bloat with 100/100 Core Web Vitals Next.js web design, high text-to-HTML ratios, and mobile CRO in Monmouth County NJ.',
    tagline: 'NEXT.JS ARCHITECTURE // 100/100 CORE WEB VITALS',
    h1: 'Web Development & Conversion Engineering',
    lead: 'Sub-second Next.js websites built to pass Semrush, Ahrefs, and Google Core Web Vitals at 100/100: while turning mobile visitors into immediate calls.',
    directAnswer:
      'Lion Heart Advertising replaces slow, plugin-heavy WordPress sites with lean semantic Next.js websites targeting 100/100 Core Web Vitals, 15%+ text-to-HTML ratios, validated JSON-LD entity graphs, and mobile-first conversion architecture: included inside our $995/mo Autonomous Growth Engine with 100% client ownership.',
    startingPrice: 'Included in $995/mo Engine',
    paragraphs: [
      'Your website is not a digital brochure sitting in a waiting room: it is the core engine determining whether Google ranks you, whether ChatGPT cites you, and whether a homeowner on an iPhone near Sandy Hook Bay calls you or hits Back in three seconds.',
      'Traditional agencies around Red Bank, Shrewsbury, and Boca Raton still charge $15,000 to $30,000 and take four months to hand you a bloated WordPress theme stuffed with forty plugins. Under the hood, those builds collapse on mobile Core Web Vitals, drop below a 10% text-to-HTML ratio in Semrush Site Audit, and break every time a plugin updates.',
      'We engineer modern Next.js websites with crisp editorial UX, lean semantic HTML5, explicit image dimensions (zero Cumulative Layout Shift), geo-EXIF-optimized photography, and frictionless thumb-zone mobile CTAs. Every single page ships with connected Schema.org JSON-LD, clean canonicals, and machine-readable llms.txt discovery baked in from commit one.',
      'Best of all, you own your domain, your repository, and every creative asset outright: with zero proprietary hosting lock-in.',
    ],
    subServices: [
      {
        badge: 'SPEED & CWV',
        title: '100/100 Core Web Vitals Next.js Builds',
        description:
          'Server-rendered React & Next.js architecture engineered for sub-second Largest Contentful Paint (LCP), zero layout shift, and instant mobile responsiveness.',
      },
      {
        badge: 'MOBILE UX',
        title: 'Mobile-First Thumb-Zone Conversion Design',
        description:
          'Over 74% of local service buyers browse on phones. We design 48px+ tap targets, sticky click-to-call docks, scannable proof, and fast 3-field quote forms.',
      },
      {
        badge: 'SEO & AIO CODE',
        title: 'High Text-to-HTML Semantic Architecture',
        description:
          'Eliminate div soup and bloated page builders so Semrush, Ahrefs, Bing Webmaster Tools, and LLM crawlers extract clean meaning smoothly.',
      },
      {
        badge: 'ZERO-DROP',
        title: 'Safe WordPress-to-Next.js 301 Migrations',
        description:
          'Preserve 100% of existing Google rankings, impressions, and earned backlinks using complete URL mapping and permanent 301 redirects verified in GSC.',
      },
      {
        badge: 'CRO TESTING',
        title: 'Conversion Rate Optimization & Funnel Audits',
        description:
          'Identify exact form abandonment, slow asset leaks, and weak above-the-fold messaging to convert more of the traffic you already pay for.',
      },
      {
        badge: 'ACCESSIBILITY',
        title: 'WCAG Accessibility & Enterprise Security Headers',
        description:
          'Strict HSTS, nosniff, clean ARIA landmarks, high-contrast typography, and keyboard navigation passing modern accessibility and security scanners.',
      },
    ],
    faqs: [
      {
        question: 'Why does Lion Heart build on Next.js instead of WordPress page builders?',
        answer:
          'WordPress page builders inject massive JavaScript and nested HTML wrappers that hurt mobile Core Web Vitals, drag text-to-HTML ratios under 10%, and invite plugin security vulnerabilities. Next.js delivers sub-second speed, rock-solid security, and spotless technical scores in GSC, Bing, Semrush, and Ahrefs.',
      },
      {
        question: 'Will redesigning our site hurt our current Google rankings or backlinks?',
        answer:
          'Not when migrated properly. Before launching any rebuild, we export every indexed URL and backlink target from Google Search Console, Bing Webmaster Tools, and Ahrefs, map 1-to-1 permanent 301 redirects, and submit the new XML sitemap immediately so equity transfers cleanly.',
      },
      {
        question: 'How fast can a new high-conversion website go live?',
        answer:
          'Most local service and B2B websites launch in 1 to 2 weeks instead of four months: because our technical SEO, AEO, GEO, schema, and Core Web Vitals architecture is cleanly systematized while all copy and imagery are crafted fresh for your brand.',
      },
      {
        question: 'Do we own the website code and domain when we work with you?',
        answer:
          'Yes, 100%. Unlike agencies that rent you a proprietary builder and shut your site off if you cancel, you retain full ownership of your domain, code repository, and content.',
      },
    ],
    relatedBlogSlugs: [
      'nextjs-vs-wordpress-core-web-vitals-text-to-html-ratio',
      'high-converting-local-service-landing-page-ux-checklist',
      'rebranding-without-losing-google-rankings-or-local-equity',
    ],
    relatedServiceSlugs: ['aeo-geo-ai-search', 'branding-design', 'digital-marketing'],
    relatedDiySlugs: ['on-page', 'image-optimization', 'local-seo'],
    relatedLocationSlugs: ['rumson-fair-haven-nj', 'red-bank-nj', 'shrewsbury-eatontown-tinton-falls-nj'],
  },

  'branding-design': {
    slug: 'branding-design',
    heroImageKey: 'hero-branding-design',
    metaTitle: 'Creative Design Agency & Brand Identity NJ | Lion Heart',
    metaDesc:
      'Creative design agency for brand identity in Monmouth County NJ & Delray Beach FL. Custom logos, style guides, packaging & rebrands since 2009.',
    tagline: 'CREATIVE DESIGN AGENCY // NEW BRAND IDENTITY & SYSTEMS',
    h1: 'Creative Design Agency & Brand Identity',
    lead: 'Hire a senior creative design agency to craft a new brand identity, custom logo system, executive brand rulebook, and sharp messaging that makes buyers choose you before comparing quotes.',
    directAnswer:
      'Lion Heart Advertising is a creative design agency headquartered in Atlantic Highlands, NJ with a Delray Beach, FL hub that builds new brand identities, original vector logo systems, color and typography style guides, packaging, and SEO-safe rebrands for Monmouth County and South Florida businesses with 100% source-file ownership.',
    startingPrice: 'Custom Brand Packages',
    paragraphs: [
      'Whether you are launching a new venture and searching for a creative design agency to hire for a new brand identity, or modernizing a 20-year regional company, buyers form a trust judgment in under two seconds. When a homeowner in Rumson, Colts Neck, Red Bank, or Delray Beach compares three providers on a phone, a stretched logo or generic template immediately forces you to compete on the lowest price.',
      'Great creative design is not decorative fluff: it is commercial authority. Our senior creative studio translates your real operational strengths into an unmistakable new brand identity system: original vector logos, disciplined color architecture, executive typography, and sharp positioning copy that commands higher pricing power.',
      'From launching startup beverage concepts like Dragon Drops Coffee (pitched directly to Shannon Lee) and neighborhood restaurant grand openings to modernizing established family trades and B2B advisories across New Jersey and Florida, our creative design team builds brand identities that scale cleanly from mobile screens and Next.js websites to fleet wraps, packaging, and storefront signage.',
      'And when an established business rebrands, we protect every ounce of historical Google equity: coordinating Google Business Profile updates, Schema.org sameAs and alternateName entities, and 301 redirect architecture so your new brand identity lifts both perception and search traffic simultaneously.',
    ],
    subServices: [
      {
        badge: 'IDENTITY',
        title: 'Primary & Responsive Logo Systems',
        description:
          'Original vector wordmarks, monograms, dark-mode lockups, favicons, and social avatars engineered to look crisp on everything from an iPhone tab to a billboard.',
      },
      {
        badge: 'RULEBOOK',
        title: 'Executive Brand Style Guidelines',
        description:
          'Documented HEX, RGB, CMYK, and Pantone standards, typographic hierarchy, photography art direction, and tone-of-voice rules so every vendor stays 100% consistent.',
      },
      {
        badge: 'MESSAGING',
        title: 'Direct-Response Positioning & Copy',
        description:
          'Replace forgettable corporate cliches with plain-English value propositions, guarantees, and proof statements that actually move buyers to pick up the phone.',
      },
      {
        badge: 'COLLATERAL',
        title: 'Sales Decks, Print & Packaging Design',
        description:
          'Cohesive B2B pitch decks, leave-behind estimate folders, trade signage, fleet graphics, and retail packaging aligned tightly to your web presence.',
      },
      {
        badge: 'REBRANDING',
        title: 'SEO-Safe Corporate Rebrand Migrations',
        description:
          'Refresh legacy visuals while safeguarding Google Business Profile history, domain authority, and existing search rankings with zero traffic drop.',
      },
      {
        badge: 'PROOF ASSETS',
        title: 'Trust Badges & Conversion Visuals',
        description:
          'Transform real reviews, certifications, local guarantees, and case study metrics into scannable graphics that lift form fills and inbound calls.',
      },
    ],
    faqs: [
      {
        question: 'Why hire Lion Heart Advertising as your creative design agency for a new brand identity?',
        answer:
          'Founded in 2009 with hubs in Atlantic Highlands, NJ and Delray Beach, FL, Lion Heart Advertising pairs 17+ years of senior creative direction with direct-response marketing and Next.js engineering. You get a complete new brand identity, responsive vector logo suite, documented brand style guide, and sharp positioning copy built to convert across Google, mobile screens, print collateral, and fleet wraps, with 100% copyright and source-file ownership.',
      },
      {
        question: 'What deliverables are included in a Lion Heart brand style guide?',
        answer:
          'You receive master vector logos (SVG, EPS, PNG in light and dark variants), exact HEX/RGB/CMYK/Pantone color palettes, primary and secondary font systems, photography art direction, visual dos and don’ts, and a written brand voice guide.',
      },
      {
        question: 'How does stronger visual branding directly improve digital marketing ROI?',
        answer:
          'Consistent, authoritative visuals increase ad click-through rates, lower landing page bounce rates, lift inbound call conversion, and let you defend healthy margins rather than discounting to beat bargain competitors.',
      },
      {
        question: 'Can we rebrand our business without hurting our Google Map Pack rankings?',
        answer:
          'Yes. If your business name or domain changes, we follow a strict sequence covering Google Business Profile updates, Schema.org alternateName/sameAs alignment, directory NAP synchronization, and permanent 301 redirects so your local equity stays intact.',
      },
      {
        question: 'Do we receive full source files and copyright ownership?',
        answer:
          'Always. Upon project completion, every vector source file, font license reference, and design asset belongs 100% to your company.',
      },
    ],
    relatedBlogSlugs: [
      'corporate-brand-identity-trust-signals-higher-conversion',
      'rebranding-without-losing-google-rankings-or-local-equity',
      'high-converting-local-service-landing-page-ux-checklist',
    ],
    relatedServiceSlugs: ['web-development', 'video-production', 'content-creation'],
    relatedDiySlugs: ['image-optimization', 'claim-google-map', 'local-ads-video'],
    relatedLocationSlugs: ['rumson-fair-haven-nj', 'colts-neck-marlboro-nj', 'red-bank-nj'],
  },

  'public-relations': {
    slug: 'public-relations',
    heroImageKey: 'hero-public-relations',
    metaTitle: 'Digital PR, Press & Authority Backlinks NJ | Lion Heart',
    metaDesc:
      'Build permanent Domain Rating and AI brand citations with AP-style press releases, media pitching, and white-hat Digital PR backlinks in NJ & FL.',
    tagline: 'EARNED MEDIA // DIGITAL PR & WHITE-HAT LINKS',
    h1: 'Public Relations & Earned Media',
    lead: 'Where your reclaimed retainer budget builds a moat AI cannot fake: genuine press coverage, local authority mentions, and high-trust editorial backlinks.',
    directAnswer:
      'Lion Heart Advertising runs white-hat Digital PR, AP-style newsroom syndication, regional media outreach, and earned editorial backlink campaigns that build real Domain Rating in Ahrefs and third-party brand consensus for ChatGPT, Perplexity, and Google AI Overviews.',
    startingPrice: 'Custom / Enterprise Tier',
    paragraphs: [
      'Once our autonomous engine handles your technical SEO, AEO, GEO, schema, and 24/7 AI Voice reception, you stop burning $5,000 a month on routine site maintenance. That frees up capital for the single competitive moat software still cannot counterfeit: third-party earned reputation.',
      'Both Google’s core ranking algorithms and modern Large Language Models like ChatGPT, Perplexity, and Gemini cross-reference what independent publications, local news outlets, industry associations, and reputable directories say about your business. Spammy $99 PBN backlink packages get ignored: or trigger manual penalties. Authentic earned media compounds authority for years.',
      'Our PR team writes crisp, journalist-ready AP-style announcements, packages original local data stories, pitches Monmouth County, New Jersey metro, South Florida, and national trade editors, and turns real company milestones into durable editorial backlinks and verified brand mentions.',
      'Every campaign is built with clean NewsArticle and Organization structured data so press wins immediately reinforce your Search Engine Optimization and Generative Engine Optimization entity footprint.',
    ],
    subServices: [
      {
        badge: 'NEWS WIRE',
        title: 'AP-Style Press Release Writing & Syndication',
        description:
          'Newsworthy, inverted-pyramid press announcements formatted to strict AP editorial standards and distributed cleanly across regional business feeds and Google News.',
      },
      {
        badge: 'BACKLINKS',
        title: 'White-Hat Digital PR & Editorial Links',
        description:
          'Earn clean, natural backlinks from real trade publications, chambers, local media, and authoritative resource pages that pass Ahrefs and Google spam checks cleanly.',
      },
      {
        badge: 'THOUGHT LEADERSHIP',
        title: 'Executive Commentary & Guest Columns',
        description:
          'Position your founders as quoted subject-matter experts in regional business journals, industry magazines, and high-trust digital publications.',
      },
      {
        badge: 'GEO CITATIONS',
        title: 'AI Brand Consensus & Entity Seeding',
        description:
          'Build verifiable third-party brand mentions across the authoritative web sources LLMs ingest when deciding which local companies to recommend by name.',
      },
      {
        badge: 'MEDIA KITS',
        title: 'Press Rooms, Media Kits & Podcast Pitching',
        description:
          'Equip journalists and podcast hosts with executive bios, crisp geo-tagged press photography, fact sheets, and compelling local interview angles.',
      },
      {
        badge: 'REPUTATION',
        title: 'Brand Protection & Crisis Narrative Control',
        description:
          'Proactive reputation engineering and rapid-response communications protocols to protect hard-earned brand equity when sensitive situations arise.',
      },
    ],
    faqs: [
      {
        question: 'How does Digital PR help us rank in both Google and ChatGPT (GEO)?',
        answer:
          'Google weighs earned editorial backlinks as primary authority signals, while AI models like ChatGPT and Perplexity look for consistent third-party brand corroboration across reputable news and industry publications. Digital PR strengthens both simultaneously.',
      },
      {
        question: 'Why do you warn against cheap bulk backlink packages?',
        answer:
          'Automated link farms and private blog networks leave obvious footprints that Google’s SpamBrain discounts or penalizes: and tools like Semrush and Ahrefs flag them as toxic backlinks. Real PR and local authority links are safe, durable, and actually bring referral customers.',
      },
      {
        question: 'What makes a small or mid-sized local business genuinely newsworthy?',
        answer:
          'Local economic data, neighborhood milestones, community sponsorships, new service launches, consumer safety guides (for example, Monmouth County storm-prep checklists for roofers), and industry trend commentary all earn real press attention when pitched cleanly.',
      },
      {
        question: 'Can we learn to write and submit basic AP press releases ourselves?',
        answer:
          'Absolutely: check out our free step-by-step DIY Press Release Guide right on this site. When you are ready for sustained journalist outreach and high-authority link campaigns, our senior PR strategists handle everything.',
      },
    ],
    relatedBlogSlugs: [
      'earned-backlinks-digital-pr-vs-spammy-link-building',
      'how-ap-style-press-releases-boost-geo-brand-citations',
      'how-to-rank-in-chatgpt-perplexity-google-ai-overviews',
    ],
    relatedServiceSlugs: ['aeo-geo-ai-search', 'content-creation', 'digital-marketing'],
    relatedDiySlugs: ['write-press-release', 'local-seo', 'claim-google-map'],
    relatedLocationSlugs: ['red-bank-nj', 'asbury-park-ocean-township-nj', 'shrewsbury-eatontown-tinton-falls-nj'],
  },

  'strategy-analytics': {
    slug: 'strategy-analytics',
    heroImageKey: 'hero-strategy-analytics',
    metaTitle: 'Marketing Strategy, GA4 & ROI Attribution NJ | Lion Heart',
    metaDesc:
      'Replace vanity PDF reports with closed-loop GA4 tracking, CPL/CAC formulas, competitor search intelligence, and funnel leak audits in Monmouth County NJ.',
    tagline: 'DATA INTELLIGENCE // GA4 • CPL • CAC ATTRIBUTION',
    h1: 'Strategy & Closed-Loop Analytics',
    lead: 'Know down to the dollar which keywords, AI citations, and phone calls generate signed invoices: so you cut waste and invest more in what prints ROI.',
    directAnswer:
      'Lion Heart Advertising builds clean GA4 event tracking, call-and-form closed-loop attribution, competitor keyword/AI gap audits, and plain-English ROI scorecards tied directly to Cost Per Lead (CPL), Customer Acquisition Cost (CAC), and closed revenue.',
    startingPrice: 'Included in Growth Plans',
    paragraphs: [
      'Nothing makes a business owner distrust marketing agencies faster than a 40-page automated PDF filled with "impressions," "reach," and colorful pie charts: while your bank account has no idea which campaign paid for itself.',
      'We strip analytics down to commercial reality. Before you spend another dollar scaling traffic, our strategists instrument clean GA4 tracking, call-recording and SMS attribution, Search Console + Bing Webmaster telemetry, and local competitor reconnaissance across your exact Monmouth County or South Florida zip codes.',
      'When we audited Diversified Roofing, our funnel diagnostics caught legacy website routing silently leaking warm homeowner inquiries away from the client. Fixing tracking and routing leaks regularly produces bigger profit jumps in week two than doubling an ad budget ever could.',
      'Every 30 days, you see four plain-English numbers: where you rank across your 20-mile Map Pack grid, where ChatGPT and Google AI cite your name, how many live phone calls and forms converted, and your exact net Cost Per Acquisition.',
      'We also cross-check Google Search Console, Bing Webmaster Tools, Semrush Site Audit, and Ahrefs technical telemetry every month so silent regressions, such as broken canonicals, unindexed landing pages, slow mobile scripts, or dropped 301 redirects, get caught and repaired before they ever cost you a single inbound inquiry.',
    ],
    subServices: [
      {
        badge: 'GA4 & GTM',
        title: 'Clean GA4 & Server-Side Event Tracking',
        description:
          'Track real commercial actions, click-to-call taps, quote form submissions, booked appointments, and live chat leads, without slowing down page speed.',
      },
      {
        badge: 'ATTRIBUTION',
        title: 'Closed-Loop Call-to-Invoice ROI Modeling',
        description:
          'Connect initial Google Search, Map Pack, Bing Ads, or AI referrals all the way through qualified phone calls and signed customer revenue.',
      },
      {
        badge: 'RECONNAISSANCE',
        title: 'Local Competitor Search & AEO Gap Audits',
        description:
          'Dissect exact keywords, backlink profiles, ad angles, review velocities, and AI citation footprints of your top 5 local competitors.',
      },
      {
        badge: 'DIAGNOSTICS',
        title: 'Funnel Friction & Conversion Leak Audits',
        description:
          'Use scroll depth, bounce telemetry, form abandonment metrics, and carrier call logs to pinpoint exactly where warm buyers drop out.',
      },
      {
        badge: 'WEBMASTER OPS',
        title: 'GSC, Bing Webmaster & IndexNow Monitoring',
        description:
          'Continuous crawl-health monitoring catching 404 regressions, canonical drift, unindexed money pages, and Core Web Vitals shifts before rankings slip.',
      },
      {
        badge: 'BUDGETING',
        title: 'Quarterly Capital Allocation Roadmaps',
        description:
          'Clear, honest recommendations showing where to trim underperforming channels and where incremental spend delivers the highest return.',
      },
    ],
    faqs: [
      {
        question: 'What is closed-loop attribution and why do local businesses need it?',
        answer:
          'Closed-loop attribution links your marketing channels directly to real booked jobs and revenue instead of stopping at clicks. It shows you whether a $40 click produced a $12,000 roof replacement or an out-of-area spam call, letting you optimize strictly for profit.',
      },
      {
        question: 'Which core KPIs should every service business track monthly?',
        answer:
          'Focus on five numbers: Cost Per Qualified Lead (CPL), Call Answer & Speed-to-Lead Rate, Lead-to-Customer Close Rate, Customer Acquisition Cost (CAC) vs. Lifetime Value (LTV), and local Map Pack / AI citation share across your target towns.',
      },
      {
        question: 'Can you audit our existing agency’s performance objectively?',
        answer:
          'Yes. Start with our Free Instant AI Visibility Scanner on the homepage or call (732) 757-4841 for a 15-minute review. We will show you in plain English what your current vendor is doing well and where your budget is leaking.',
      },
      {
        question: 'Do you track both Google Search Console and Bing Webmaster Tools?',
        answer:
          'Yes. Monitoring both Google Search Console and Bing Webmaster Tools (plus IndexNow instant submission) is essential today because Bing’s live index directly feeds Microsoft Copilot and ChatGPT Search citations.',
      },
    ],
    relatedBlogSlugs: [
      'measuring-lead-generation-effectiveness-metrics-guide',
      'lead-generation-metrics-customer-experience',
      'what-is-lead-generation-comprehensive-guide',
    ],
    relatedServiceSlugs: ['digital-marketing', 'aeo-geo-ai-search', 'web-development'],
    relatedDiySlugs: ['keyword-research', 'on-page', 'clean-phone-number'],
    relatedLocationSlugs: ['holmdel-hazlet-nj', 'red-bank-nj', 'atlantic-highlands-nj'],
  },

  'custom-app-development': {
    slug: 'custom-app-development',
    heroImageKey: 'hero-custom-app',
    metaTitle: 'Custom App Development & AI CRM Automation NJ | Lion Heart',
    metaDesc:
      'Build custom Next.js web apps, client portals, API bridges, and autonomous CRM AI employees for lead reactivation in Holmdel & Monmouth County NJ.',
    tagline: 'CUSTOM ENGINEERING // SAAS • APIS • AI AGENTS',
    h1: 'Custom App Development & AI Automation',
    lead: 'Practical custom web applications, CRM API bridges, and autonomous AI workflow agents that eliminate manual follow-up and open up dormant revenue.',
    directAnswer:
      'Lion Heart Advertising engineers custom Next.js and Node.js web applications, interactive ROI calculators, secure CRM API integrations, and autonomous AI workflow employees (quote follow-up, database reactivation, review automation) for New Jersey and Florida growth companies.',
    startingPrice: 'Custom Scoped Builds',
    paragraphs: [
      'Growing companies hit an expensive wall when they try to glue six rigid SaaS subscriptions together with spreadsheets and manual copy-pasting. Quotes sit unfollowed for weeks, dormant customer lists collect dust, and your staff wastes ten hours a week retyping the same intake details across disconnected tools.',
      'We build focused, pragmatic custom software and autonomous AI employees designed around clear operational ROI: never bloated six-figure science projects. Whether you need a custom interactive estimator that qualifies leads on your website, a clean client portal, a secure API integration tying your phone system directly to HubSpot, ServiceTitan, or Jobber, or an AI follow-up agent that revives old quotes via SMS, our engineers ship clean production code fast.',
      'Every application is built on modern, maintainable stacks (Next.js, TypeScript, Node.js, PostgreSQL, and vetted LLM/Voice APIs) with strict security hygiene, documented endpoints, and 100% client source-code ownership.',
    ],
    subServices: [
      {
        badge: 'AI EMPLOYEES',
        title: 'Autonomous Quote Follow-Up & Database Reactivation',
        description:
          'Deploy conversational AI agents that reach out to unclosed estimates and dormant past customers via SMS/email, booking warm appointments directly onto your calendar.',
      },
      {
        badge: 'WEB APPS',
        title: 'Custom-built Next.js Portals & B2B SaaS Tools',
        description:
          'Fast, secure web applications with role-based authentication, Stripe billing, custom dashboards, and mobile-responsive UX.',
      },
      {
        badge: 'INTEGRATIONS',
        title: 'CRM, Calendar & Webhook API Bridges',
        description:
          'Connect your website forms, 24/7 AI Voice Receptionist, SMS rescue, and ad platforms directly into ServiceTitan, Jobber, HubSpot, Salesforce, or GoHighLevel.',
      },
      {
        badge: 'LEAD MAGNETS',
        title: 'Interactive ROI Calculators & Instant Scanners',
        description:
          'Build high-converting diagnostic tools (like our own Live AI Audit Scanner and Missed-Call Calculator) that earn backlinks and qualify prospects automatically.',
      },
      {
        badge: 'CHAT & INTAKE',
        title: 'Knowledge-Grounded AI Intake Assistants',
        description:
          'Custom web and SMS assistants trained strictly on your verified pricing ranges, service zones, and scheduling rules: zero hallucinated promises.',
      },
      {
        badge: 'MAINTENANCE',
        title: 'Clean Code Ownership & Security Audits',
        description:
          'Zero black-box dependencies: documented Git repositories, automated deployment pipelines, and strict data-privacy controls owned by your business.',
      },
    ],
    faqs: [
      {
        question: 'When should a business build a custom tool instead of buying another SaaS app?',
        answer:
          'Stick with off-the-shelf software for commodity needs like accounting or email. Build custom when you are paying thousands per year in per-seat bloat for features you barely use, when disconnected tools create manual double-entry, or when a custom customer-facing estimator or portal becomes a unique competitive moat.',
      },
      {
        question: 'How does CRM database reactivation pay for itself so quickly?',
        answer:
          'Almost every contractor, clinic, or B2B company has hundreds of past quotes and former clients sitting untouched in their CRM. An autonomous AI SMS workflow re-engages those warm contacts politely in natural language: often generating five-figure booked jobs within the first 14 days with zero ad spend.',
      },
      {
        question: 'Can you integrate with our existing CRM and dispatch software?',
        answer:
          'Yes. We build clean REST and webhook integrations with major field-service, medical-intake, and B2B CRMs so new leads, call transcripts, and booked appointments sync automatically in real time.',
      },
      {
        question: 'How long does a typical custom automation or web app take to launch?',
        answer:
          'Focused AI CRM workflows and interactive lead calculators typically ship in 2 to 4 weeks. Full multi-user SaaS platforms or client portals generally run 8 to 14 weeks with weekly live staging demos.',
      },
    ],
    relatedBlogSlugs: [
      'custom-ai-employees-crm-automation-small-business-roi',
      'when-to-build-custom-web-app-vs-off-the-shelf-saas',
      'nextjs-vs-wordpress-core-web-vitals-text-to-html-ratio',
    ],
    relatedServiceSlugs: ['ai-voice-receptionist', 'web-development', 'strategy-analytics'],
    relatedDiySlugs: ['lead-generation', 'clean-phone-number', 'on-page'],
    relatedLocationSlugs: ['holmdel-hazlet-nj', 'atlantic-highlands-nj', 'middletown-nj'],
  },

  'video-production': {
    slug: 'video-production',
    heroImageKey: 'hero-video-production',
    metaTitle: 'Commercial Video Production & YouTube SEO NJ | Lion Heart',
    metaDesc:
      'Direct-response commercial videos, local testimonials, vertical Reels/Shorts ads, and VideoObject schema SEO for NJ & FL businesses.',
    tagline: 'VISUAL STORYTELLING // COMMERCIAL ADS & VIDEO SEO',
    h1: 'Commercial Video Production & Video SEO',
    lead: 'Direct-response brand films, customer testimonials, and vertical ad creatives engineered to hook buyers in 3 seconds and rank across Google & YouTube.',
    directAnswer:
      'Lion Heart Advertising scripts, shoots, edits, and search-optimizes commercial video ads, B2B explainers, local client testimonials, and vertical social reels: complete with VideoObject JSON-LD schema and semantic transcripts so every video generates leads across Google, YouTube, and social feeds.',
    startingPrice: 'Project & Retainer Packages',
    paragraphs: [
      'Pretty drone footage set to generic stock music feels nice at a company holiday party, and it almost never makes your phone ring. Effective commercial video obeys the exact same direct-response laws as great sales copy: hook the right local buyer in the first three seconds, show undeniable real-world proof, and give them one clear next step.',
      'We handle the complete pipeline: direct-response scripting, storyboarding, on-location coastal New Jersey and South Florida shoots or crisp studio animation, broadcast audio mastering, vertical cuts for Reels/Shorts/TikTok, and full Video SEO indexing.',
      'Even better, we never dump a finished video file onto a dead page and walk away. Every video deploys with keyword-aligned titles, chapter timestamps, closed-caption transcripts, and validated Schema.org VideoObject markup so Google Search and YouTube index your expertise for high-intent local buyers.',
      'We also pair every finished ad cut and client testimonial directly with your Google Business Profile updates, paid Meta and YouTube retargeting sequences, and Next.js service landing pages using fast facade embeds. That way, one afternoon on location in Monmouth County or Palm Beach County builds months of high-converting social proof without sacrificing mobile load speed or Core Web Vitals.',
    ],
    subServices: [
      {
        badge: 'DIRECT RESPONSE',
        title: '30-Second Local Commercial & Paid Social Ads',
        description:
          'Hook-first vertical and widescreen ad cuts built specifically for YouTube Pre-Roll, Meta Reels, and local awareness campaigns that drive measurable calls.',
      },
      {
        badge: 'SOCIAL PROOF',
        title: 'Authentic Client Testimonial & Case Films',
        description:
          'Real customers and job-site walkthroughs that demolish buyer skepticism far faster than any written claim ever could.',
      },
      {
        badge: 'VIDEO SEO',
        title: 'YouTube Optimization & VideoObject Schema',
        description:
          'Structured VideoObject JSON-LD, rich transcripts, chapter markers, and high-CTR thumbnail architecture designed to win Google Video rich results.',
      },
      {
        badge: 'EXPLAINERS',
        title: 'B2B Product & Service Explainer Videos',
        description:
          'Clear, jargon-free live-action or motion-graphic walkthroughs that shorten complex B2B sales cycles right on your service landing pages.',
      },
      {
        badge: 'REPURPOSING',
        title: 'Multi-Format Vertical Cuts (Reels/Shorts/TikTok)',
        description:
          'Every primary shoot yields widescreen website anchors plus vertical short-form clips with clean burned-in captions for silent mobile scrollers.',
      },
      {
        badge: 'POST-PRODUCTION',
        title: 'Cinema Color Grading & Broadcast Audio',
        description:
          'Crisp vocal mastering, natural color grading, subtle motion titles, and compressed web delivery that keeps your Core Web Vitals blazing fast.',
      },
    ],
    faqs: [
      {
        question: 'How does Video SEO and VideoObject schema help our Google rankings?',
        answer:
          'Embedding VideoObject JSON-LD schema along with clean full transcripts and chapter markers tells Google and AI search engines exactly what questions your video answers: earning eye-catching video thumbnails directly inside search results and increasing time on page.',
      },
      {
        question: 'Will embedding video slow down our website Core Web Vitals?',
        answer:
          'Never when engineered properly. We use lightweight facade players, poster-image placeholders with explicit dimensions, and lazy loading so embedded videos never penalize mobile Largest Contentful Paint (LCP).',
      },
      {
        question: 'How long does a commercial video or testimonial shoot take?',
        answer:
          'Focused commercial ad packages and local testimonial shoots typically go from script approval to final mastered cuts in 3 to 5 weeks, including vertical social edits.',
      },
      {
        question: 'What if we just need a fast budget-friendly spokesperson clip right now?',
        answer:
          'Check out our free DIY Local Ads & Video Outsourcing Guide: we show small businesses how to commission crisp spokesperson clips on a lean budget, and when you want full creative direction and on-location NJ/FL production, our crew steps in.',
      },
    ],
    relatedBlogSlugs: [
      'video-seo-youtube-schema-local-business-lead-generation',
      'short-form-commercial-video-ads-that-actually-convert',
      'corporate-brand-identity-trust-signals-higher-conversion',
    ],
    relatedServiceSlugs: ['branding-design', 'content-creation', 'digital-marketing'],
    relatedDiySlugs: ['local-ads-video', 'image-optimization', 'on-page'],
    relatedLocationSlugs: ['asbury-park-ocean-township-nj', 'long-branch-nj', 'atlantic-highlands-nj'],
  },

  'content-creation': {
    slug: 'content-creation',
    heroImageKey: 'hero-content-creation',
    metaTitle: 'Human-Voice Content & SEO Copywriting NJ | Lion Heart',
    metaDesc:
      'Beat generic AI slop with candid, deeply researched human-voice SEO content, hub-and-spoke topic clusters, and AEO/GEO authority writing in NJ.',
    tagline: 'HUMAN-VOICE EDITORIAL // E-E-A-T TOPIC CLUSTERS',
    h1: 'Human-Voice Content Creation',
    lead: 'Original, straight-talking long-form guides and hub-and-spoke topic clusters engineered to earn buyer trust, high text-to-HTML ratios, and AI citations.',
    directAnswer:
      'Lion Heart Advertising writes original, human-voiced service pages, local corridor hubs, and interlinked blog topic clusters built specifically to satisfy Google E-E-A-T, win Answer Engine (AEO) direct quotes, and earn named ChatGPT and Perplexity citations: with zero generic AI filler.',
    startingPrice: 'Included in Growth Plans',
    paragraphs: [
      'Take five minutes to read ten competing marketing blogs in your industry and you will spot the exact same robotic opening line: "In a crowded digital market..." Both human homeowners across Monmouth County and modern search algorithms tune out synthetic filler immediately.',
      'Google’s Helpful Content signals and Generative Engine Optimization (GEO) models heavily reward information gain: concrete local experience, candid pricing math, real corridor details, honest trade-offs, and clear answers you cannot get from a generic prompt.',
      'Our editorial team writes in a genuine human voice: anchoring every core service page inside a deliberate hub-and-spoke internal linking architecture. Each spoke article answers a real commercial buyer question thoroughly, passes authority straight back to your money pages and local NJ service hubs, and lifts your site-wide text-to-HTML ratio cleanly above Semrush and Ahrefs benchmarks.',
      'One strong pillar asset never sits idle either: we repurpose core authority guides into Google Business Profile updates, client email sequences, sales objection handlers, and short-form video scripts.',
    ],
    subServices: [
      {
        badge: 'TOPIC CLUSTERS',
        title: 'Hub-and-Spoke Interlinked Blog Architectures',
        description:
          'Strategic 1,200+ word articles mapped directly to your commercial services with deliberate contextual internal links that eliminate orphan pages and compound topical authority.',
      },
      {
        badge: 'AEO & GEO COPY',
        title: 'Answer-First Direct-Quote Editorial Blocks',
        description:
          'Structured summaries, comparison tables, and plain-English FAQ sections formatted so Google AI Overviews, ChatGPT, and Perplexity cite your exact expertise.',
      },
      {
        badge: 'LOCAL AUTHORITY',
        title: 'Hyper-Local Geo-Circumference Service Guides',
        description:
          'Authentic town and corridor pages grounded in real Monmouth County and South Florida neighborhoods: never thin doorway templates with swapped city names.',
      },
      {
        badge: 'CONVERSION COPY',
        title: 'Direct-Response Landing Page & Offer Writing',
        description:
          'Clear headlines, honest pricing transparency, risk-reversing guarantees, and scannable proof engineered to turn skeptical readers into callers.',
      },
      {
        badge: 'CONTENT REFRESH',
        title: 'Legacy Blog Rescue & Historical Traffic Recovery',
        description:
          'Identify decaying or 404 legacy articles with existing GSC impressions, upgrade them with fresh 2026 facts and schema, and reclaim lost rankings fast.',
      },
      {
        badge: 'MULTI-CHANNEL',
        title: 'Newsletter, GBP Post & Social Repurposing',
        description:
          'Turn every long-form authority piece into weekly Google Business Profile updates, LinkedIn insights, client emails, and sales enablement briefs.',
      },
    ],
    faqs: [
      {
        question: 'Why does human-voiced content outperform AI-generated blog spam in 2026?',
        answer:
          'Search engines and LLMs evaluate originality, specific local grounding, and information gain. Mass-produced AI filler repeats generic consensus and triggers low-trust signals, while candid human writing backed by real prices, local context, and verified proof earns both rankings and phone calls.',
      },
      {
        question: 'How does a hub-and-spoke internal linking structure boost our rankings?',
        answer:
          'Instead of publishing isolated blog posts that sit orphaned in an archive, every spoke article links contextually to its parent service page, complementary services, nearby location hubs, and sibling articles: passing PageRank cleanly across your entire site.',
      },
      {
        question: 'How long should authoritative SEO and AEO articles be?',
        answer:
          'Length should match buyer depth rather than arbitrary padding. For competitive service topics and lead-generation guides, 1,100 to 1,800 words of crisp, scannable prose with real examples, lists, tables, and FAQs delivers strong topical coverage and healthy 15%+ text-to-HTML ratios.',
      },
      {
        question: 'Do you optimize all images inside our blog posts too?',
        answer:
          'Yes. Every featured blog image is custom-created for the topic, compressed to fast-loading dimensions with explicit width/height and descriptive alt text, and embedded with geo-optimized EXIF and XMP metadata.',
      },
    ],
    relatedBlogSlugs: [
      'human-voice-content-clusters-beating-generic-ai-slop',
      'how-to-rank-in-chatgpt-perplexity-google-ai-overviews',
      'what-is-lead-generation-comprehensive-guide',
    ],
    relatedServiceSlugs: ['aeo-geo-ai-search', 'public-relations', 'digital-marketing'],
    relatedDiySlugs: ['keyword-research', 'on-page', 'write-press-release'],
    relatedLocationSlugs: ['atlantic-highlands-nj', 'red-bank-nj', 'middletown-nj'],
  },

  'social-media-marketing': {
    slug: 'social-media-marketing',
    heroImageKey: 'hero-social-media',
    metaTitle: 'Social Media Management & Paid Social NJ | Lion Heart',
    metaDesc:
      'Done-for-you social media management, Meta & LinkedIn Paid Social, and short-form Reels engineered for local leads across Monmouth NJ & South FL.',
    tagline: 'PAID & ORGANIC SOCIAL // META • LINKEDIN • REELS',
    h1: 'Social Media Management, Paid Social & Short-Form Reels',
    lead: 'Turn scroll-stopping local Reels, targeted Meta Lead Ads, and LinkedIn B2B campaigns into booked appointments: not vanity likes that never pay payroll.',
    directAnswer:
      'Lion Heart Advertising delivers ROI-tracked social media management, Meta (Facebook & Instagram) Paid Social, LinkedIn B2B acquisition, and vertical short-form video Reels across Atlantic Highlands, Monmouth County NJ, and Delray Beach FL: integrated directly with fast Next.js landing pages and <30-second AI speed-to-lead follow-up.',
    startingPrice: 'Custom & Bundled Plans',
    paragraphs: [
      'Across Red Bank, Asbury Park, Holmdel, Middletown, Freehold, and Delray Beach, local restaurants, med-spas, contractors, dental clinics, and B2B brands often start their marketing journey with social media. Yet most social media retainers burn $2,000 to $4,500/month publishing generic stock Canva templates that generate zero tracked phone calls or calendar bookings.',
      'We treat social media as a direct-response customer acquisition and local trust channel. Every short-form vertical video, before-and-after project showcase, community spotlight, and paid Meta or LinkedIn ad connects cleanly to fast Next.js conversion pages, GA4 event tracking, and instant automated follow-up.',
      'Better yet, when a prospect taps a Facebook or Instagram Lead Ad at 8:00 PM, our outbound AI Speed-to-Lead and under-60-second SMS workflows engage them immediately: multiplying paid social close rates without bloating your payroll.',
    ],
    subServices: [
      {
        badge: 'PAID SOCIAL',
        title: 'Hyper-Local Meta (Facebook & Instagram) Lead Ads',
        description:
          'Zip-code and radius-targeted Meta acquisition and retargeting campaigns engineered around Cost Per Qualified Lead and closed revenue.',
      },
      {
        badge: 'SHORT-FORM VIDEO',
        title: 'Vertical Reels, YouTube Shorts & Local Proof Cuts',
        description:
          '3-second hook scripting, direct-response editing, captioning, and multi-platform distribution built for local hospitality, trades, and clinics.',
      },
      {
        badge: 'B2B PIPELINE',
        title: 'LinkedIn Executive & B2B Demand Generation',
        description:
          'Decision-maker targeting and founder thought leadership built for Bell Works Holmdel, Red Bank, Metropark, and Boca Raton B2B teams.',
      },
      {
        badge: 'RETARGETING',
        title: 'Omnichannel Visitor & Estimate Retargeting',
        description:
          'Stay visible in front of high-intent searchers who visited your site via Google or ChatGPT until they are ready to book.',
      },
      {
        badge: 'SPEED-TO-LEAD',
        title: 'Instant <30s AI Callback on Social Form Leads',
        description:
          'Social leads go cold in five minutes. Automated instant voice and SMS follow-up turns Meta form fills into confirmed calendar bookings.',
      },
      {
        badge: 'ATTRIBUTION',
        title: 'Closed-Loop CPA & Revenue Reporting',
        description:
          'Clean pixel, Conversions API (CAPI), and call tracking tying every paid social dollar directly to booked jobs rather than vanity reach.',
      },
    ],
    faqs: [
      {
        question: 'How is Lion Heart’s social media marketing different from vanity posting retainers?',
        answer:
          'We never bill $3,000/month just to post stock graphics three times a week. Every social asset and paid Meta/LinkedIn campaign connects to sub-second Next.js landing pages, Conversions API attribution, and instant SMS/AI follow-up so you see real Cost Per Acquisition.',
      },
      {
        question: 'Which industries see the fastest ROI from Meta Ads and short-form video in Monmouth County?',
        answer:
          'Med-spas, dental practices, restaurants, gyms, remodeling and roofing contractors, and real estate teams across Red Bank, Holmdel, Middletown, Asbury Park, and Delray Beach consistently see rapid bookings when visual proof pairs with under-60-second lead follow-up.',
      },
      {
        question: 'Do we keep full ownership of our Meta Ad Account, Pixel, and creative files?',
        answer:
          'Yes, 100%. Every ad account, Business Manager asset, audience list, and raw video file remains strictly under your company’s ownership with month-to-month flexibility.',
      },
    ],
    relatedBlogSlugs: [
      'short-form-commercial-video-ads-that-actually-convert',
      'what-is-lead-generation-comprehensive-guide',
      'measuring-lead-generation-effectiveness-metrics-guide',
    ],
    relatedServiceSlugs: ['video-production', 'digital-marketing', 'ai-voice-receptionist'],
    relatedDiySlugs: ['local-ads-video', 'lead-generation', 'image-optimization'],
    relatedLocationSlugs: ['red-bank-nj', 'asbury-park-ocean-township-nj', 'freehold-manalapan-nj'],
  },

  'bilingual-hispanic-marketing': {
    slug: 'bilingual-hispanic-marketing',
    heroImageKey: 'hero-bilingual-marketing',
    metaTitle: 'Bilingual Hispanic Marketing NJ & FL | Lion Heart',
    metaDesc:
      'Capture English & Spanish buyers across Monmouth, Middlesex, Newark NJ & South FL with bilingual SEO, Ads, landing pages & 24/7 EN/ES AI Voice.',
    tagline: 'ENGLISH & SPANISH GROWTH // NJ METRO & SOUTH FLORIDA',
    h1: 'Bilingual & Hispanic Digital Marketing (English / Spanish)',
    lead: 'Capture underserved Spanish-speaking and bilingual homeowners, patients, and B2B buyers across Central NJ and South Florida with culturally fluent SEO, paid ads, and 24/7 EN/ES AI voice intake.',
    directAnswer:
      'Lion Heart Advertising delivers complete English and Spanish digital marketing: bilingual Local SEO, Google/Meta Ads, culturally authentic Spanish landing pages, and native bilingual 24/7 AI Voice & SMS intake: for businesses across Long Branch, Asbury Park, New Brunswick, Freehold, Newark NJ, and Delray Beach / Palm Beach FL.',
    startingPrice: 'From $499/mo (Voice) • Custom Campaigns',
    paragraphs: [
      'Across Long Branch, Asbury Park, Red Bank, Keyport, Freehold, Perth Amboy, New Brunswick, Elizabeth, Newark, and our entire South Florida Delray Beach / Lake Worth / Boynton Beach corridor, bilingual and Spanish-speaking households represent one of the fastest-growing, highest-loyalty buyer segments: yet 90% of local businesses ignore them completely or rely on awkward machine-translated pages.',
      'Even when a company runs Spanish ads, the funnel breaks the moment a prospect calls the front desk and hits an English-only voicemail. Lion Heart solves both halves simultaneously: authentic English/Spanish search and ad visibility paired with our native bilingual 24/7 AI Voice Receptionist and <60-second SMS text-back.',
      'Because Spanish commercial keywords across Google Search, Google Maps, and Meta Ads typically carry 25–45% lower Cost Per Click than English-only terms, early movers lock in dominant local market share at dramatically lower Cost Per Acquisition.',
    ],
    subServices: [
      {
        badge: 'BILINGUAL VOICE',
        title: '24/7 Native English & Spanish AI Receptionist',
        description:
          'Automatically detects English or Spanish mid-call without clunky phone trees: qualifying leads in Spanish and delivering clean English CRM summaries to your team.',
      },
      {
        badge: 'SPANISH SEO',
        title: 'Culturally Fluent Spanish Local SEO & AEO',
        description:
          'Proper hreflang structure, authentic Spanish commercial keyword targeting, and bilingual Google Business Profile optimization across NJ and FL.',
      },
      {
        badge: 'LOWER-CPC ADS',
        title: 'Bilingual Google Search, LSA & Meta Campaigns',
        description:
          'Capture ready-to-buy Spanish and Spanglish queries at lower CPCs with dedicated conversion landing pages in the buyer’s preferred language.',
      },
      {
        badge: 'SMS RESCUE',
        title: 'Bilingual <60-Second Missed-Call SMS Follow-Up',
        description:
          'Engage Spanish-speaking callers via fluent two-way SMS automatically whenever your team is busy or closed.',
      },
      {
        badge: 'CLINICS & LAW',
        title: 'High-Trust Medical, Dental & Legal Bilingual Funnels',
        description:
          'Purpose-built for personal injury, immigration, family law, dental, urgent care, and home-service leaders across NJ and Palm Beach County.',
      },
      {
        badge: 'REVIEWS',
        title: 'Bilingual 5-Star Review Generation',
        description:
          'Invite satisfied Spanish-speaking customers to leave authentic Google reviews in their own voice: expanding Map Pack relevance across both languages.',
      },
    ],
    faqs: [
      {
        question: 'Which New Jersey and Florida corridors benefit most from Bilingual Digital Marketing?',
        answer:
          'In New Jersey, Long Branch, Asbury Park, Red Bank, Freehold, Keyport, Old Bridge, New Brunswick, Edison, Woodbridge, and Newark have massive bilingual buying power. In South Florida, Delray Beach, Lake Worth Beach, Boynton Beach, West Palm Beach, and Pompano Beach see huge ROI lifts from fluent English/Spanish search and phone capture.',
      },
      {
        question: 'Do we need bilingual front-desk staff on payroll before launching Spanish campaigns?',
        answer:
          'No. Our $499/month 24/7 Bilingual AI Voice Receptionist and SMS text-back qualify Spanish callers naturally, capture job or appointment scope, book onto your calendar, and text your team a structured English summary instantly.',
      },
      {
        question: 'Why not just drop a free Google Translate widget onto our website?',
        answer:
          'Client-side translate widgets do not create indexable Spanish URLs for Google Search or ChatGPT, and literal word-for-word translations destroy buyer trust. Authentic bilingual landing pages, clean hreflang markup, and localized Spanish keyword targeting rank permanently and convert far higher.',
      },
    ],
    relatedBlogSlugs: [
      'bilingual-ai-receptionist-60-second-missed-call-text-back',
      'why-missed-calls-cost-local-businesses-thousands-ai-voice-fix',
      'local-seo-google-map-pack-20-mile-radius-monmouth-county',
    ],
    relatedServiceSlugs: ['ai-voice-receptionist', 'digital-marketing', 'social-media-marketing'],
    relatedDiySlugs: ['local-seo', 'claim-google-map', 'keyword-research'],
    relatedLocationSlugs: ['long-branch-nj', 'east-brunswick-new-brunswick-nj', 'delray-beach-fl'],
  },

  'email-sms-retention': {
    slug: 'email-sms-retention',
    heroImageKey: 'hero-email-sms',
    metaTitle: 'Email, SMS Marketing & Database Reactivation NJ | Lion Heart',
    metaDesc:
      'Turn dormant quotes and past clients into booked revenue with automated email lifecycle flows, A2P-compliant SMS & CRM reactivation across NJ & FL.',
    tagline: 'LIFECYCLE RETENTION // EMAIL • A2P SMS • REACTIVATION',
    h1: 'Email, SMS Lifecycle & Database Lead Reactivation',
    lead: 'Your highest-margin revenue is already sitting inside your old estimates and past customer list. Turn dormant contacts into booked jobs on autopilot without buying another ad click.',
    directAnswer:
      'Lion Heart Advertising builds automated email newsletters, Klaviyo and GoHighLevel lifecycle flows, A2P-compliant SMS follow-ups, and conversational AI database reactivation campaigns that revive unclosed quotes and past customers across Monmouth County NJ and South Florida.',
    startingPrice: 'Bundled & Custom Automation Plans',
    paragraphs: [
      'Most local service companies, medical practices, and B2B firms spend thousands every month chasing brand-new strangers on Google while sitting on 1,000 to 15,000 past customers and unclosed estimates collecting dust inside a spreadsheet or CRM. Every seasonal shift, spring AC tune-ups, fall roof checks, year-end dental benefits, or quarterly retainers, is predictable repeat revenue left on the table.',
      'We engineer clean, high-deliverability email and A2P-10DLC-compliant SMS lifecycle engines that chase open estimates automatically, re-engage dormant past buyers with conversational check-ins, and nurture long-cycle prospects until they book.',
      'Unlike spammy blast tools that wreck sender reputation, every sequence is properly authenticated (SPF, DKIM, DMARC, and A2P 10DLC compliance), written in a natural human voice, and tracked directly to recovered pipeline revenue.',
      'Across roofing, HVAC, dental, med-spa, legal, and B2B service accounts in Monmouth County and Palm Beach County, database reactivation is routinely the single fastest cash-flow lever we deploy. Because these homeowners and executives already know your business name, reply rates routinely exceed cold ads by four to six times while costing zero media spend.',
    ],
    subServices: [
      {
        badge: 'FAST CASH FLOW',
        title: 'Conversational CRM Database Reactivation',
        description:
          'Targeted SMS and email reactivation sprints that turn dead quotes and 6–24 month old leads into booked calendar appointments within days.',
      },
      {
        badge: 'QUOTE CHASE',
        title: 'Automated Open-Estimate Follow-Up Sequences',
        description:
          'Multi-touch SMS, email, and AI voice nudges ensuring no $5,000–$25,000 proposal ever goes silent after the estimator leaves the driveway.',
      },
      {
        badge: 'RETENTION',
        title: 'Seasonal Maintenance & Repeat-Booking Flows',
        description:
          'Automated annual reminders for HVAC tune-ups, dental recalls, med-spa memberships, roof inspections, and B2B contract renewals.',
      },
      {
        badge: 'DELIVERABILITY',
        title: 'SPF, DKIM, DMARC & A2P 10DLC Compliance',
        description:
          'Technical inbox authentication and carrier registration so your emails land in the Primary tab and texts never get filtered by Verizon or AT&T.',
      },
      {
        badge: 'CRM SYNC',
        title: 'GoHighLevel, HubSpot, Klaviyo & ServiceTitan Bridges',
        description:
          'Clean two-way synchronization so replies, opt-outs, and booked slots update your existing operational CRM automatically.',
      },
      {
        badge: 'NEWSLETTERS',
        title: 'Authority Email Newsletters & Local Offers',
        description:
          'Repurpose your human-written guides and client wins into concise monthly briefings that keep your brand top-of-mind.',
      },
    ],
    faqs: [
      {
        question: 'How fast can a database reactivation campaign generate booked appointments?',
        answer:
          'Most established Monmouth County and South Florida businesses with 500+ past estimates or inactive clients see warm replies within the first 48 hours of launching a clean conversational reactivation sequence: with zero additional ad spend.',
      },
      {
        question: 'Are your SMS follow-ups fully A2P 10DLC and opt-out compliant?',
        answer:
          'Yes. We configure verified A2P 10DLC brand and campaign registration, explicit consent logging, automatic STOP/HELP handling, and clean quiet-hour scheduling so your business number stays spotless with U.S. carriers.',
      },
      {
        question: 'Which email and CRM platforms do you work with?',
        answer:
          'We build directly inside GoHighLevel, HubSpot, Klaviyo, Mailchimp, ActiveCampaign, ServiceTitan, Jobber, and custom Next.js/API pipelines: always under your direct account ownership.',
      },
    ],
    relatedBlogSlugs: [
      'custom-ai-employees-crm-automation-small-business-roi',
      'lead-generation-metrics-customer-experience',
      'what-is-lead-generation-comprehensive-guide',
    ],
    relatedServiceSlugs: ['custom-app-development', 'ai-voice-receptionist', 'reputation-review-management'],
    relatedDiySlugs: ['clean-phone-number', 'lead-generation', 'local-seo'],
    relatedLocationSlugs: ['holmdel-hazlet-nj', 'freehold-manalapan-nj', 'boca-raton-fl'],
  },

  'reputation-review-management': {
    slug: 'reputation-review-management',
    heroImageKey: 'hero-reputation-mgmt',
    metaTitle: 'Reputation Management & 5-Star Reviews NJ | Lion Heart',
    metaDesc:
      'Climb Google Maps and win ChatGPT trust with automated 5-star review velocity, town-tagged replies & multi-directory reputation management across NJ & FL.',
    tagline: 'MAP PACK TRUST MOAT // 5-STAR VELOCITY & ORM',
    h1: 'Online Reputation & Automated 5-Star Review Engine',
    lead: 'Reviews are the #1 conversion tie-breaker on Google Maps and a primary consensus signal inside ChatGPT, Perplexity, and Google AI Overviews. Build an unbeatable 5-star moat on autopilot.',
    directAnswer:
      'Lion Heart Advertising automates post-job 5-star Google review generation, keyword-natural town-tagged owner replies, multi-directory citation hygiene, and brand sentiment protection for Monmouth County NJ and South Florida businesses: included inside our $499/month Rescue Plan or standalone ORM engagements.',
    startingPrice: 'Included in $499/mo Rescue Plan',
    paragraphs: [
      'Look at any local search across Atlantic Highlands, Red Bank, Middletown, Keyport, Freehold, or Delray Beach: the business with 80+ recent, detailed 5-star reviews consistently steals clicks and phone calls from equally skilled competitors stuck at 8 stale reviews from three years ago. Worse, AI answer engines like ChatGPT and Perplexity cross-check review volume, recency, and third-party directory sentiment before recommending your company by name.',
      'Most owners mean to ask happy clients for reviews: and forget in the rush of daily work. Our automated post-job SMS and email review velocity engine reaches every satisfied customer at the exact moment satisfaction peaks, guiding them straight to your Google Business Profile with one tap.',
      'We pair automated review collection with disciplined, policy-compliant review responses mentioning your service and town naturally, dispute guidance for fraudulent spam reviews, and synchronized citation monitoring across Google, Bing, Apple Maps, Yelp, BBB, and industry directories.',
      'Over 90 days, steady neighborhood review velocity compounds both Map Pack grid visibility and direct-call conversion rates. When buyers compare three contractors or clinics side by side on mobile, the company with fresh 5-star reviews mentioning exact nearby towns wins the tap before anyone checks price.',
    ],
    subServices: [
      {
        badge: 'VELOCITY ENGINE',
        title: 'Automated Post-Job SMS & Email Review Requests',
        description:
          'Trigger 1-tap Google review invitations automatically the moment an invoice closes or appointment completes: without awkward manual chasing.',
      },
      {
        badge: 'GEO SIGNALS',
        title: 'Town- & Service-Natural Owner Replies',
        description:
          'Timely, authentic responses reinforcing exact Monmouth County, Middlesex County, or Palm Beach towns and core services for Map Pack & GEO lift.',
      },
      {
        badge: 'PROTECTION',
        title: 'Real-Time Negative Feedback Alerting & De-Escalation',
        description:
          'Instant owner alerts on new ratings so service issues get resolved professionally before damaging brand perception.',
      },
      {
        badge: 'CITATIONS',
        title: 'Multi-Directory NAP & Sentiment Hygiene',
        description:
          'Keep Google Maps, Bing Places, Apple Business Connect, Yelp, BBB, Clutch, and niche directories 100% synchronized with zero conflicting addresses.',
      },
      {
        badge: 'CONVERSION',
        title: 'On-Site Verified Proof & AggregateRating Schema',
        description:
          'Showcase genuine customer proof and compliant Schema.org markup on your Next.js conversion pages to boost visitor-to-call rates.',
      },
      {
        badge: 'SPAM DEFENSE',
        title: 'Policy-Violating & Fake Review Escalation',
        description:
          'Structured documentation and Google policy flagging for competitor spam attacks, non-customer harassment, and mistaken-business postings.',
      },
    ],
    faqs: [
      {
        question: 'How do Google reviews impact both Google Map Pack rankings and ChatGPT recommendations?',
        answer:
          'Review quantity, recency (velocity), star rating, and natural mentions of specific services and towns are top-tier Local Pack ranking factors: and generative AI engines explicitly cite strong third-party review consensus when choosing which local business to recommend.',
      },
      {
        question: 'Is automated review generation compliant with Google and FTC guidelines?',
        answer:
          'Yes. We strictly follow Google and FTC policies: we never gate reviews, never buy fake reviews, and never offer prohibited incentives: we simply make it friction-free for every real, happy customer to share honest feedback.',
      },
      {
        question: 'Is the 5-star review automation engine already included in the $499/mo plan?',
        answer:
          'Yes. Our $499/month AI Voice & Local Map Pack Rescue Plan includes automated 5-star review velocity, full Google Business Profile optimization, 24/7 bilingual AI Voice answering, and <60-second missed-call SMS text-back with zero contracts.',
      },
    ],
    relatedBlogSlugs: [
      'local-seo-google-map-pack-20-mile-radius-monmouth-county',
      'how-to-rank-in-chatgpt-perplexity-google-ai-overviews',
      'corporate-brand-identity-trust-signals-higher-conversion',
    ],
    relatedServiceSlugs: ['ai-voice-receptionist', 'digital-marketing', 'public-relations'],
    relatedDiySlugs: ['claim-google-map', 'local-seo', 'write-press-release'],
    relatedLocationSlugs: ['atlantic-highlands-nj', 'keyport-aberdeen-matawan-nj', 'middletown-nj'],
  },

  'google-lsa-management': {
    slug: 'google-lsa-management',
    heroImageKey: 'hero-lsa-management',
    metaTitle: 'Google Local Services Ads (LSA) Agency NJ & FL | Lion Heart',
    metaDesc:
      'Win the Google Guaranteed badge above paid search & Maps. Pay-per-lead LSA verification, dispute recovery & 2-ring AI voice dispatch across NJ & FL.',
    tagline: 'PAY-PER-LEAD // GOOGLE GUARANTEED & LSA AUTOMATION',
    h1: 'Google Local Services Ads (LSA) & Google Guaranteed Management',
    lead: 'Show up at the very top of Google above traditional PPC and the Map Pack, pay only for valid local phone leads, and protect your LSA ranking score with sub-2-ring 24/7 AI Voice answering.',
    directAnswer:
      'Lion Heart Advertising manages end-to-end Google Local Services Ads (LSA) for home trades, law firms, medical practices, and local service providers across Monmouth County NJ and Palm Beach / Broward FL. We handle license and insurance verification, weekly zip-code and job-type bidding, bad-lead credit disputes, and 24/7 AI Voice response so your responsiveness score stays near 100%.',
    startingPrice: 'From $499/mo (Paired With 24/7 AI Voice)',
    paragraphs: [
      'When a homeowner in Middletown, Red Bank, or Delray Beach searches for an emergency plumber, roofer, garage door repair tech, or HVAC company, the very first thing on their phone screen is no longer a standard Google Ad. It is the green Google Guaranteed Local Services Ads carousel sitting right at position zero.',
      'Unlike standard pay-per-click Google Ads where competitors and DIY browsers drain $35 to $95 per click without calling, Google Local Services Ads charge strictly per qualified phone lead or message. Even better, the verified green checkmark carries immediate buyer trust before a prospect ever taps your business name.',
      'Most contractors lose money on LSA for two completely preventable operational mistakes. First, they miss incoming LSA calls while on a roof or inside a crawlspace. Google measures call answer speed directly and quietly demotes companies that send LSA callers to voicemail. Second, nobody logs in weekly to rate leads, close booked jobs, and flag wrong-number or out-of-area inquiries for credit.',
      'We solve both gaps automatically. Our team shepherds your background checks, license renewals, and insurance uploads through Google verification without stalls. Then we pair your LSA profile directly with our 24/7 Bilingual AI Voice Receptionist so every paid LSA call answers on ring two, books onto your calendar, and feeds fresh 5-star LSA-verified reviews right back into Google ranking signals.',
    ],
    subServices: [
      {
        badge: 'BADGE SETUP',
        title: 'Google Guaranteed & Google Screened Verification',
        description:
          'Hands-on handling of license uploads, general liability certificates, owner background checks, and GBP linkage so approvals finish fast.',
      },
      {
        badge: 'ANSWER SPEED',
        title: 'Sub-2-Ring 24/7 AI Voice LSA Call Protection',
        description:
          'Google rewards fast call answer rates with lower lead costs and higher ad rank. Our AI receptionist picks up 100% of LSA calls live day or night.',
      },
      {
        badge: 'CREDIT RECOVERY',
        title: 'Weekly Lead Dispositioning & Spam Credit Audits',
        description:
          'Systematic marking of booked jobs plus documentation of solicitors, wrong services, and out-of-radius calls to recover wasted budget.',
      },
      {
        badge: 'BID CONTROL',
        title: 'Zip-Code, Job-Type & Seasonal Bid Tuning',
        description:
          'Prioritize high-margin replacements, installations, and affluent NJ/FL coastal zip codes while shutting off unprofitable low-ticket calls.',
      },
      {
        badge: 'REVIEW SYNC',
        title: 'Verified LSA & Google Business Review Velocity',
        description:
          'Post-job SMS triggers collect verified customer reviews tied to exact service towns, keeping your LSA card pinned in the top three slots.',
      },
      {
        badge: 'FULL ATTRIBUTION',
        title: 'Call Recording Audits & True Cost-Per-Booked-Job',
        description:
          'Monthly transparent dashboards showing raw LSA calls, answer rate, booking percentage, recovered credits, and net Cost Per Acquisition.',
      },
    ],
    faqs: [
      {
        question: 'Why does missed-call rate hurt my Google Local Services Ads ranking so fast?',
        answer:
          'Google ranks LSA profiles heavily on responsiveness alongside proximity and review count. If your office sends LSA phone calls to voicemail during lunch or after 5:00 PM, Google drops your impression share within days. Connecting our 24/7 AI Voice Receptionist keeps your answer rate near 100% and lowers cost per booked job.',
      },
      {
        question: 'Which service businesses qualify for Google Guaranteed or Google Screened LSA badges?',
        answer:
          'Home trades (roofing, HVAC, plumbing, electrical, garage doors, pest control, tree care, water damage, junk removal, moving, remodeling) qualify for Google Guaranteed. Attorneys, CPAs, financial planners, real estate agents, and select healthcare clinics qualify for Google Screened.',
      },
      {
        question: 'Can I pause LSA leads when our crews are fully booked for the week?',
        answer:
          'Yes. You control your weekly budget cap and live ad schedule anytime. We can shift spend smoothly into higher-margin replacement categories or pause intake during peak crew capacity without hurting your organic Map Pack visibility.',
      },
      {
        question: 'Do we keep direct ownership of our Google LSA billing and profile?',
        answer:
          'Yes, 100%. Your LSA account stays linked strictly to your company billing method and Google Business Profile with zero lock-in retainers.',
      },
    ],
    relatedBlogSlugs: [
      'what-is-lead-generation-comprehensive-guide',
      'why-missed-calls-cost-local-businesses-thousands-ai-voice-fix',
      'local-seo-google-map-pack-20-mile-radius-monmouth-county',
    ],
    relatedServiceSlugs: ['ai-voice-receptionist', 'digital-marketing', 'reputation-review-management'],
    relatedDiySlugs: ['claim-google-map', 'local-seo', 'lead-generation'],
    relatedLocationSlugs: ['atlantic-highlands-nj', 'middletown-nj', 'delray-beach-fl'],
  },

  'ai-omnichannel-inbox': {
    slug: 'ai-omnichannel-inbox',
    heroImageKey: 'hero-omnichannel-inbox',
    metaTitle: 'AI Omnichannel Speed-to-Lead Inbox NJ & FL | Lion Heart',
    metaDesc:
      'Respond to SMS, Web Chat, Instagram/FB DMs, Google Business Messages & missed calls in under 30 seconds 24/7 from one unified AI inbox.',
    tagline: 'UNDER-30-SECOND RESPONSE // SMS • CHAT • SOCIAL DMS • GBP',
    h1: 'Unified AI Omnichannel Speed-to-Lead Inbox',
    lead: 'Modern buyers do not just call. They tap Google Business chat, send Instagram DMs at 9:30 PM, fill out web forms, and text back. Our unified AI inbox answers every single channel in under 30 seconds and books jobs straight to your calendar.',
    directAnswer:
      'Lion Heart Advertising deploys a single AI-powered omnichannel inbox connecting website SMS chat, missed-call text-back, Instagram and Facebook Direct Messages, Google Business Profile messages, and paid lead forms. Trained on your services, pricing guardrails, and territory rules across NJ and FL, it qualifies leads in English or Spanish in under 30 seconds and books live appointments 24/7.',
    startingPrice: 'Included in $995/mo Engine • Add-On to $499/mo Plan',
    paragraphs: [
      'Walk into almost any busy service office in Red Bank, Freehold, or Boca Raton and ask where incoming customer messages live. Website forms sit buried in Gmail. Instagram DMs wait on the owner’s personal phone for four days. Facebook ad leads pile up untouched inside Meta Lead Center. Meanwhile, missed callers wait for someone to listen to voicemail tomorrow morning.',
      'Industry speed-to-lead research is blunt: responding within 60 seconds converts up to 391% more local inquiries than waiting even thirty minutes. When a homeowner messages three tree services, med-spas, or remodeling contractors on Tuesday night, the business that answers clearly in twenty seconds wins the appointment almost every time.',
      'Our Unified AI Omnichannel Inbox collapses every scattered messaging channel into one clean dashboard backed by a trained conversational AI assistant. Whether a buyer replies to a Meta Reel, starts a website chat widget, texts your office line, or requests a quote through Google, your AI responds instantly in plain human language, English or Spanish, asks the exact two or three qualifying questions your team needs, and drops a confirmed booking onto your calendar.',
      'Your human staff never loses control. Any team member can read the live thread in one mobile app, jump in with one tap for VIP quotes, and see full CRM history tied directly to call recordings, estimate follow-ups, and closed revenue.',
    ],
    subServices: [
      {
        badge: 'ALL CHANNELS',
        title: 'One Unified Thread for SMS, Web Chat, IG/FB & GBP',
        description:
          'Stop hopping between five apps. Every inbound text, chat widget inquiry, social DM, and form submission streams into one organized team inbox.',
      },
      {
        badge: '<30S SPEED',
        title: 'Instant Conversational AI Lead Qualification',
        description:
          'Answers pricing ranges, service-area checks, and scheduling availability in under 30 seconds so warm leads never cool off overnight.',
      },
      {
        badge: 'CALENDAR SYNC',
        title: 'Direct Calendar Booking & Reminder Automation',
        description:
          'Books inspections, consultations, and estimates directly into Google Calendar, Calendly, ServiceTitan, Jobber, or GoHighLevel with zero double-booking.',
      },
      {
        badge: 'SOCIAL ADS',
        title: 'Meta & TikTok Instant Lead-Form Text-Back',
        description:
          'Triggers a personal two-way SMS conversation seconds after someone submits a Facebook or Instagram ad form, doubling show rates.',
      },
      {
        badge: 'BILINGUAL',
        title: 'Native English & Spanish Chat Detection',
        description:
          'Detects Spanish automatically across SMS and social DMs, books the appointment fluently, and posts a clean English brief for your dispatchers.',
      },
      {
        badge: 'HUMAN HANDOFF',
        title: 'Instant Live Takeover & Escalation Rules',
        description:
          'Alerts your manager immediately on high-ticket commercial bids, emergencies, or sensitive questions so humans step in at the exact right moment.',
      },
    ],
    faqs: [
      {
        question: 'Does the AI Omnichannel Inbox sound robotic or spammy to customers?',
        answer:
          'No. We train the assistant strictly on your company’s real FAQs, service radius, tone, and common objections. Messages stay concise, conversational, and helpful like a sharp local office coordinator: never rigid menu trees.',
      },
      {
        question: 'Can my team take over any SMS or Instagram conversation manually?',
        answer:
          'Yes. The moment a staff member replies inside the mobile or desktop inbox, AI pauses automatically on that thread so you never talk over each other.',
      },
      {
        question: 'Does this connect to our existing ServiceTitan, Jobber, HubSpot, or GoHighLevel CRM?',
        answer:
          'Yes. We wire clean API and webhook bridges so new leads, transcripts, opt-outs, and confirmed calendar slots stay synced in real time without manual data entry.',
      },
      {
        question: 'How fast can we launch the Unified AI Inbox across our phone and website?',
        answer:
          'Most service businesses go live within 5 to 7 business days including A2P 10DLC SMS compliance registration, web chat widget deployment, and Meta/Google messaging connections.',
      },
    ],
    relatedBlogSlugs: [
      'bilingual-ai-receptionist-60-second-missed-call-text-back',
      'custom-ai-employees-crm-automation-small-business-roi',
      'lead-generation-metrics-customer-experience',
    ],
    relatedServiceSlugs: ['ai-voice-receptionist', 'email-sms-retention', 'social-media-marketing'],
    relatedDiySlugs: ['clean-phone-number', 'lead-generation', 'local-seo'],
    relatedLocationSlugs: ['red-bank-nj', 'delray-beach-fl', 'boca-raton-fl'],
  },

  'ai-appointment-confirmation-no-show': {
    slug: 'ai-appointment-confirmation-no-show',
    heroImageKey: 'hero-ai-appointment-confirm',
    metaTitle: 'AI Appointment Confirmation & Reminders | Lion Heart',
    metaDesc:
      'Cut clinic and estimator no-shows with automated 24-hour and 2-hour AI voice and SMS confirmations, live rescheduling, and waitlist backfill in NJ and FL.',
    tagline: 'CALENDAR PROTECTION // VOICE & SMS REMINDERS • WAITLIST BACKFILL',
    h1: 'AI Outbound Appointment Confirmation & No-Show Elimination',
    lead: 'Protect your daily revenue calendar with automated 24-hour and 2-hour bilingual AI voice and SMS confirmations, one-tap live rescheduling, and instant waitlist backfill.',
    directAnswer:
      'Lion Heart Advertising deploys automated AI outbound appointment confirmation and no-show prevention workflows for dental clinics, med-spas, law firms, and home-service estimators across NJ and South FL. By sending conversational 24-hour and 2-hour SMS and AI voice check-ins with live rescheduling and waitlist backfill, teams eliminate wasted chair hours and dead truck rolls.',
    startingPrice: 'Included in Custom AI / From $499/mo',
    paragraphs: [
      'A booked appointment that turns into a no-show hurts twice: you already paid to acquire the lead through SEO or ads, and now an expensive clinical chair or field estimator truck sits idle during prime billable hours.',
      'Static one-way reminder texts ("Reply C to confirm") still lose busy homeowners and patients because the moment someone needs to move a 2:00 PM slot to 4:30 PM, nobody answers the reschedule request fast enough. Our outbound confirmation agent handles two-way SMS and natural bilingual voice check-ins 24 hours and 2 hours before arrival.',
      'When a client confirms, the job status updates inside your calendar or CRM automatically. If they need to reschedule, the AI offers live open windows immediately and triggers an automated SMS alert to your standby waitlist so the newly opened slot gets filled before your crew leaves the yard.',
      'Whether you manage multi-chair dental and med-spa schedules in Boca Raton and Red Bank or run five service estimators across Monmouth and Palm Beach County, protecting booked show rates is the fastest zero-ad-spend profit upgrade you can add.',
    ],
    subServices: [
      {
        badge: '24H & 2H CHECK-IN',
        title: 'Two-Way Voice & A2P-Compliant SMS Confirmations',
        description:
          'Automated conversational reminders in English and Spanish confirming attendance, parking or access details, and decision-maker presence ahead of every visit.',
      },
      {
        badge: 'LIVE RESCHEDULING',
        title: 'Zero-Friction Calendar Rebooking',
        description:
          'If a patient or homeowner runs late or has a conflict, the AI moves the slot directly into open calendar inventory instead of losing the appointment altogether.',
      },
      {
        badge: 'WAITLIST BACKFILL',
        title: 'Instant Cancellation Slot Recovery',
        description:
          'The instant a cancellation opens a prime slot, automated SMS alerts offer the opening to waitlisted patients or urgent nearby estimates.',
      },
      {
        badge: 'TRUCK-ROLL GUARD',
        title: 'Pre-Arrival Estimator & Field Dispatch Pings',
        description:
          'Verify homeowners are actually home two hours before sending a roofing, HVAC, or remodeling estimator on a 40-minute drive.',
      },
      {
        badge: 'CRM SYNC',
        title: 'Live Confirmed / Rescheduled Status Tagging',
        description:
          'Updates GoHighLevel, Google Calendar, ServiceTitan, Jobber, Housecall Pro, or Dentrix automatically so front-desk staff never chase manual confirmations.',
      },
      {
        badge: 'SHOW-RATE METRICS',
        title: 'Weekly Show-Rate & Saved-Revenue Reporting',
        description:
          'See exact confirmation percentages, rescheduled saves, and backfilled slots every week in plain English.',
      },
    ],
    faqs: [
      {
        question: 'How much can automated two-way confirmations reduce appointment no-shows?',
        answer:
          'Replacing passive one-way alerts with two-way conversational SMS and 2-hour AI voice check-ins paired with live rescheduling and waitlist backfill routinely cuts avoidable no-shows by 40% to 60% across clinics and field-service estimators.',
      },
      {
        question: 'Does the confirmation agent speak both English and Spanish?',
        answer:
          'Yes. Every outbound confirmation workflow supports fluent English and Spanish voice and SMS matched automatically to the caller preference logged at intake.',
      },
      {
        question: 'Can we run this on top of our existing scheduling software?',
        answer:
          'Yes. We connect cleanly to GoHighLevel, Google Calendar, Calendly, ServiceTitan, Jobber, Housecall Pro, and clinical schedulers via secure webhooks and n8n workflows.',
      },
    ],
    relatedBlogSlugs: [
      'custom-ai-employees-crm-automation-small-business-roi',
      'why-missed-calls-cost-local-businesses-thousands-ai-voice-fix',
      'lead-generation-metrics-customer-experience',
    ],
    relatedServiceSlugs: ['ai-voice-receptionist', 'crm-dispatch-ai-integrations', 'email-sms-retention'],
    relatedDiySlugs: ['clean-phone-number', 'lead-generation', 'on-page'],
    relatedLocationSlugs: ['boca-raton-fl', 'red-bank-nj', 'delray-beach-fl'],
  },

  'crm-dispatch-ai-integrations': {
    slug: 'crm-dispatch-ai-integrations',
    heroImageKey: 'hero-crm-dispatch-integrations',
    metaTitle: 'Field-Service CRM & Dispatch AI Integrations | Lion Heart',
    metaDesc:
      'Connect AI voice transcripts, recordings, and bookings directly into GoHighLevel, n8n, ServiceTitan, Jobber, Housecall Pro, Clio, and Dentrix.',
    tagline: 'SYSTEMS ARCHITECTURE // GHL • N8N • SERVICETITAN • JOBBER • CLIO',
    h1: 'Field-Service CRM & Dispatch AI Integration Engineering',
    lead: 'Eliminate manual copy-pasting forever with custom n8n workflows, GoHighLevel pipelines, and secure API bridges writing live AI calls, tags, and bookings straight into your operating system.',
    directAnswer:
      'Lion Heart Advertising engineers custom API and webhook middleware built on n8n, Node.js, and GoHighLevel that writes 24/7 AI Voice transcripts, audio links, urgency tags, web form leads, and calendar bookings directly into ServiceTitan, Housecall Pro, Jobber, Clio, Dentrix, OpenDental, and HubSpot.',
    startingPrice: 'Custom Scoped & Monthly Support',
    paragraphs: [
      'Even the smartest AI receptionist or highest-converting landing page falls flat if your office manager still spends two hours every morning retyping phone numbers, job addresses, and notes from five separate email alerts into your dispatch software.',
      'Led by founder Peter DiMaira, our engineering desk builds clean, fault-tolerant integration pipelines using n8n, Node.js, REST APIs, and GoHighLevel. Every inbound call, missed-call SMS rescue, Google LSA lead, and website quote flows straight into the exact job board, matter intake pipeline, or patient chart your staff already uses.',
      'We design every bridge with deduplication rules, error alerts, retry queues, and clear source attribution (SEO vs. Google Maps vs. Google Ads vs. Bing Ads vs. ChatGPT referral) so you can trace every closed invoice all the way back to the marketing channel that generated it.',
      'Best of all, you own 100% of your workflows, API keys, CRM data, and documentation with zero proprietary SaaS hostage lock-in.',
    ],
    subServices: [
      {
        badge: 'HOME SERVICES',
        title: 'ServiceTitan, Jobber & Housecall Pro Dispatch Bridges',
        description:
          'Auto-create customer profiles, attach call recordings and transcripts, assign urgency tags, and drop booked estimates onto technician dispatch boards.',
      },
      {
        badge: 'LEGAL & MEDICAL',
        title: 'Clio, Dentrix & OpenDental Intake Routing',
        description:
          'Capture bilingual intake details, matter type or treatment interest, and preferred consult windows into clean structured intake records.',
      },
      {
        badge: 'GHL & N8N',
        title: 'GoHighLevel Pipelines & Multi-Step n8n AI Workflows',
        description:
          'Custom-engineered lead scoring, speed-to-lead triggers, multi-channel SMS/email sequences, and automated quote reactivation built on open n8n infrastructure.',
      },
      {
        badge: 'ATTRIBUTION',
        title: 'Closed-Loop UTM & Call-to-Invoice Tracking',
        description:
          'Pass original search keyword, landing page, and call source right through to closed revenue reports so ad budgets stay accountable.',
      },
      {
        badge: 'DATA HYGIENE',
        title: 'Contact Deduplication & Webhook Error Monitoring',
        description:
          'Prevent duplicate customer records and catch expired tokens or CRM downtime automatically before a single lead goes missing.',
      },
      {
        badge: 'OWNERSHIP',
        title: 'Documented Code & 100% Client Account Control',
        description:
          'Every n8n workflow, webhook endpoint, and GoHighLevel snapshot belongs to your business with clean operational runbooks.',
      },
    ],
    faqs: [
      {
        question: 'Which CRMs and field-service platforms does Lion Heart integrate with?',
        answer:
          'We actively integrate GoHighLevel, n8n, HubSpot, Salesforce, ServiceTitan, Housecall Pro, Jobber, Clio, Dentrix, OpenDental, Google Calendar, and custom Node.js or PostgreSQL backends.',
      },
      {
        question: 'Why use n8n and custom webhooks instead of expensive Zapier chains?',
        answer:
          'Self-hosted or managed n8n workflows handle complex branching logic, AI transcript parsing, retries, and high monthly lead volume at a fraction of Zapier task pricing while giving you cleaner reliability and full workflow ownership.',
      },
      {
        question: 'How quickly can you connect our AI voice and website leads into our CRM?',
        answer:
          'Standard GoHighLevel, Jobber, Housecall Pro, and HubSpot bridges typically deploy within 5 to 10 business days, including full end-to-end test calls and failure alerts.',
      },
    ],
    relatedBlogSlugs: [
      'custom-ai-employees-crm-automation-small-business-roi',
      'when-to-build-custom-web-app-vs-off-the-shelf-saas',
      'measuring-lead-generation-effectiveness-metrics-guide',
    ],
    relatedServiceSlugs: ['custom-app-development', 'ai-omnichannel-inbox', 'ai-voice-receptionist'],
    relatedDiySlugs: ['lead-generation', 'clean-phone-number', 'on-page'],
    relatedLocationSlugs: ['west-palm-beach-palm-beach-fl', 'holmdel-hazlet-nj', 'delray-beach-fl'],
  },

  'geo-exif-gbp-velocity': {
    slug: 'geo-exif-gbp-velocity',
    heroImageKey: 'hero-geo-exif-gbp',
    metaTitle: 'Automated Geo-EXIF GBP Velocity Engine | Lion Heart',
    metaDesc:
      'Grow local Google Map Pack reach across your 20-mile radius with weekly GBP posts, Q&A seeding, and GPS EXIF-tagged job photos across NJ and South FL.',
    tagline: 'GOOGLE MAP PACK VELOCITY // WEEKLY GBP • GEO-EXIF • Q&A',
    h1: 'Automated Geo-EXIF Google Business Profile Velocity Engine',
    lead: 'Keep your Google Business Profile visibly active across your entire 20- to 25-mile service territory with weekly service posts, structured Q&A seeding, catalog updates, and geo-tagged job photos.',
    directAnswer:
      'Lion Heart Advertising manages weekly Google Business Profile (GBP) velocity across Atlantic Highlands NJ, Monmouth County, and Delray Beach / Palm Beach County FL, combining category alignment, weekly local service updates, product and service catalog hygiene, Q&A seeding, and GPS EXIF/XMP-tagged job-site photography.',
    startingPrice: 'Included in $499/mo & $995/mo Plans',
    paragraphs: [
      'Most local business owners verify their Google Business Profile once, upload four blurry photos, and never touch the listing again for three years. Meanwhile, active competitors publishing fresh neighborhood project updates, answered customer questions, and clean service catalogs expand their Map Pack geogrid mile after mile.',
      'Our Geo-EXIF Google Business Profile Velocity Engine turns your listing into a living local authority hub. Every week, we publish concise, non-spammy service spotlights tied to real local corridors, expand your structured Services and Products tabs, seed high-intent buyer Q&A directly onto the profile, and optimize authentic job-site visuals with clean EXIF 2.32, GPS coordinates, and XMP/IPTC metadata.',
      'Just as important, we enforce strict white-hat Google Business Profile compliance (clean non-stuffed business names, matching NAP citations, and authentic local evidence) so your primary lead source builds steady Map Pack equity without risking sudden algorithmic suspensions.',
      'Paired with our automated 5-star review velocity and 24/7 AI Voice answering on your GBP phone number, your profile converts map impressions directly into booked local revenue.',
    ],
    subServices: [
      {
        badge: 'WEEKLY POSTS',
        title: 'Consistent Local Corridor GBP Updates',
        description:
          'Publish weekly job highlights, seasonal service alerts, and direct-booking CTAs aligned with target towns across your 20- to 25-mile radius.',
      },
      {
        badge: 'GEO-EXIF MEDIA',
        title: 'EXIF 2.32, GPS & XMP Job-Site Photo Optimization',
        description:
          'Process authentic crew, storefront, and completed-project photos with crisp resolution, proper aspect ratios, and clean regional metadata before publishing.',
      },
      {
        badge: 'Q&A SEEDING',
        title: 'Buyer-Intent GBP Questions & Direct Answers',
        description:
          'Pre-answer real homeowner and patient questions (pricing ranges, emergency hours, bilingual intake, service areas) directly on your Google profile.',
      },
      {
        badge: 'CATALOG HYGIENE',
        title: 'Primary/Secondary Categories & Service Menu Tuning',
        description:
          'Audit primary and secondary GBP categories, structured service descriptions, and GBP Products so you appear for every high-margin local search.',
      },
      {
        badge: 'CITATION SYNC',
        title: 'NAP Alignment Across Google, Bing Places & Apple Maps',
        description:
          'Keep exact street address, phone, hours, and website URLs synchronized across Google, Bing Places (ChatGPT feed), and Apple Business Connect.',
      },
      {
        badge: 'SUSPENSION DEFENSE',
        title: 'White-Hat Compliance & Evidence Folder Readiness',
        description:
          'Maintain clean utility bills, state registration alignment, and signage documentation to prevent and rapidly resolve profile verification reviews.',
      },
    ],
    faqs: [
      {
        question: 'Does weekly Google Business Profile activity really expand Map Pack reach?',
        answer:
          'Yes. While proximity, categories, and review velocity remain primary ranking drivers, consistent weekly GBP updates, complete service menus, fresh authentic job photos, and engaged Q&A signals measurably strengthen conversion rates and multi-town visibility.',
      },
      {
        question: 'Can you help if our Google Business Profile is currently suspended or stuck in video verification?',
        answer:
          'Yes. We audit the exact guideline trigger, assemble a clean verification evidence packet, and guide your one-take video verification so legitimate NJ and FL businesses get reinstated cleanly.',
      },
      {
        question: 'Do you also optimize Bing Places and Apple Business Connect?',
        answer:
          'Yes. Optimizing Bing Places alongside Google Business Profile feeds live location verification directly into Microsoft Copilot and ChatGPT Search.',
      },
    ],
    relatedBlogSlugs: [
      'google-business-profile-suspension-recovery-guide-nj-fl',
      'local-seo-google-map-pack-20-mile-radius-monmouth-county',
      'how-to-rank-in-chatgpt-perplexity-google-ai-overviews',
      'water-damage-restoration-seo-escape-tpa-splits',
    ],
    relatedServiceSlugs: ['reputation-review-management', 'digital-marketing', 'aeo-geo-ai-search'],
    relatedDiySlugs: ['claim-google-map', 'local-seo', 'image-optimization'],
    relatedLocationSlugs: ['delray-beach-fl', 'atlantic-highlands-nj', 'middletown-nj'],
  },

  'ai-call-scoring-sales-coaching': {
    slug: 'ai-call-scoring-sales-coaching',
    heroImageKey: 'hero-ai-call-scoring',
    metaTitle: 'AI Call Scoring & Sales Coaching Analytics | Lion Heart',
    metaDesc:
      'Transcribe and score every inbound front-desk and sales phone call automatically to flag unbooked estimates, missed upsells, and script gaps weekly.',
    tagline: 'REVENUE TELEMETRY // CALL SCORING • BOOKING RATE • COACHING',
    h1: 'AI Call-Quality Scoring & Sales-Coaching Telemetry',
    lead: 'Stop guessing why paid leads are not closing: automatically transcribe and score every human front-desk and sales call to catch unbooked estimates, missed upsells, and pricing objections every week.',
    directAnswer:
      'Lion Heart Advertising deploys automated AI call transcription and quality-scoring telemetry for service companies, clinics, and law firms across NJ and FL, grading every answered inbound call on greeting speed, qualification completeness, booking attempt, and missed upsells in a clean weekly owner scorecard.',
    startingPrice: 'Add-On / Included in Enterprise Plans',
    paragraphs: [
      'Business owners routinely spend $3,000 to $15,000 per month generating inbound phone calls while having zero visibility into what actually happens once the receptionist or estimator picks up the receiver.',
      'Listening manually to 120 recorded phone calls every Friday is impossible for a busy founder. Our AI Call-Quality Scoring layer transcribes every recorded call automatically, separates real commercial leads from spam or vendor calls, and grades each human conversation against your exact booking playbook.',
      'Every Monday morning, you receive a crisp 3-minute owner digest highlighting your exact lead-to-booked-appointment rate, the exact 3 to 5 hot leads who hung up without booking (with instant SMS recovery triggers), and the top coaching moments for your desk or sales team.',
      'Fixing a front-desk booking rate from 42% to 68% immediately lowers your true Cost Per Acquisition across SEO, Google Maps, LSA, and Google Ads without spending an extra dollar on media.',
    ],
    subServices: [
      {
        badge: 'AUTO TRANSCRIPTION',
        title: '100% Call Transcription & Lead vs. Spam Tagging',
        description:
          'Automatically separate genuine new customer inquiries from existing-client check-ins, robocalls, and vendor pitches for clean marketing ROI reporting.',
      },
      {
        badge: 'BOOKING SCORE',
        title: '5-Point Front-Desk & Estimator Playbook Grading',
        description:
          'Score greeting warmth, caller contact capture, urgency triage, objection handling, and whether the rep actually asked for the booked appointment.',
      },
      {
        badge: 'SALVAGE ALERTS',
        title: 'Same-Day Unbooked Hot-Lead Recovery Flags',
        description:
          'Trigger an instant manager alert whenever a high-value caller asks for a quote and hangs up without an appointment on the calendar.',
      },
      {
        badge: 'UPSELL TRACKING',
        title: 'Maintenance Plan & Membership Offer Monitoring',
        description:
          'Track whether technicians and CSRs consistently mention recurring service agreements, financing options, or multi-service add-ons.',
      },
      {
        badge: 'BILINGUAL QA',
        title: 'English & Spanish Call Quality Review',
        description:
          'Score both English and Spanish customer interactions consistently across Palm Beach, Broward, and Monmouth County service desks.',
      },
      {
        badge: 'OWNER DIGEST',
        title: 'Plain-English Weekly Executive Scorecard',
        description:
          'One concise weekly summary showing total qualified calls, booking percentage by rep, missed-opportunity clips, and exact coaching actions.',
      },
    ],
    faqs: [
      {
        question: 'Does AI call scoring work on calls answered by our human staff, not just the AI receptionist?',
        answer:
          'Yes. That is its primary superpower. While our 24/7 AI Voice handles overflow and after-hours calls, AI Call-Quality Scoring audits your daytime human phone calls so you see exactly why qualified prospects booked or walked away.',
      },
      {
        question: 'Is call recording compliant with New Jersey and Florida consent laws?',
        answer:
          'Yes. Because Florida is a two-party consent state (unlike one-party NJ), we configure clear, friendly automated opening disclosures ("This call may be recorded for quality assurance") on every tracked line to maintain strict compliance across both states.',
      },
      {
        question: 'How does call scoring improve our Google Ads and SEO ROI?',
        answer:
          'By tagging true qualified leads and identifying unbooked hot prospects the same day, you recover lost jobs immediately and feed accurate conversion signals back into your paid and organic strategy.',
      },
    ],
    relatedBlogSlugs: [
      'lead-generation-metrics-customer-experience',
      'measuring-lead-generation-effectiveness-metrics-guide',
      'why-missed-calls-cost-local-businesses-thousands-ai-voice-fix',
    ],
    relatedServiceSlugs: ['strategy-analytics', 'ai-voice-receptionist', 'crm-dispatch-ai-integrations'],
    relatedDiySlugs: ['clean-phone-number', 'lead-generation', 'on-page'],
    relatedLocationSlugs: ['red-bank-nj', 'west-palm-beach-palm-beach-fl', 'boca-raton-fl'],
  },
}

export const allServicesSummary = [
  {
    slug: 'ai-voice-receptionist',
    heroImageKey: 'hero-ai-voice' as ImageManifestKey,
    badge: 'FROM $499/MO',
    title: '24/7 AI Voice & Missed-Call Rescue',
    description:
      'Bilingual English/Spanish AI Voice Receptionist, under-60-second missed-call SMS text-back, Google Business Profile optimization, and automated 5-star reviews.',
  },
  {
    slug: 'aeo-geo-ai-search',
    heroImageKey: 'hero-aeo-geo' as ImageManifestKey,
    badge: 'FROM $995/MO',
    title: 'AEO, GEO & ChatGPT Citations',
    description:
      'Earn #1 named recommendations in ChatGPT, Perplexity, Gemini, and Google AI Overviews with connected JSON-LD entity graphs, llms.txt, and Next.js architecture.',
  },
  {
    slug: 'digital-marketing',
    heroImageKey: 'hero-digital-marketing' as ImageManifestKey,
    badge: 'FULL FUNNEL',
    title: 'Local Digital Marketing & Advertising',
    description:
      'Full-service local marketing and advertising across Monmouth County NJ & Delray Beach FL: Local SEO, Google Map Pack, Google & Bing Ads, and lead pipelines.',
  },
  {
    slug: 'web-development',
    heroImageKey: 'hero-web-development' as ImageManifestKey,
    badge: '100/100 CWV',
    title: 'Web Development & CRO',
    description:
      'Sub-second Next.js web builds replacing sluggish WordPress bloat: engineered for 15%+ text-to-HTML ratios, mobile thumb-zone UX, and higher conversions.',
  },
  {
    slug: 'branding-design',
    heroImageKey: 'hero-branding-design' as ImageManifestKey,
    badge: 'CREATIVE DESIGN',
    title: 'Creative Design Agency & Brand Identity',
    description:
      'Hire a senior creative design agency for a new brand identity: vector logos, documented brand style guides, direct-response messaging, packaging, and SEO-safe rebrands.',
  },
  {
    slug: 'public-relations',
    heroImageKey: 'hero-public-relations' as ImageManifestKey,
    badge: 'EARNED MEDIA',
    title: 'Public Relations & Digital PR',
    description:
      'AP-style press syndication, regional media outreach, executive commentary, and white-hat editorial backlinks that build Ahrefs Domain Rating and GEO consensus.',
  },
  {
    slug: 'strategy-analytics',
    heroImageKey: 'hero-strategy-analytics' as ImageManifestKey,
    badge: 'ATTRIBUTION',
    title: 'Strategy & Closed-Loop Analytics',
    description:
      'Clean GA4 event setups, CPL/CAC revenue modeling, competitor intelligence, and funnel leak audits tying every marketing dollar to signed contracts.',
  },
  {
    slug: 'custom-app-development',
    heroImageKey: 'hero-custom-app' as ImageManifestKey,
    badge: 'AI WORKFLOWS',
    title: 'Custom Apps & AI Employees',
    description:
      'Custom-built Next.js portals, CRM API bridges, interactive ROI scanners, and autonomous AI follow-up agents that revive dormant customer estimates.',
  },
  {
    slug: 'video-production',
    heroImageKey: 'hero-video-production' as ImageManifestKey,
    badge: 'VIDEO SEO',
    title: 'Commercial Video Production',
    description:
      'Direct-response commercial ads, authentic customer testimonials, vertical Reels/Shorts cuts, and VideoObject schema indexing for Google and YouTube.',
  },
  {
    slug: 'content-creation',
    heroImageKey: 'hero-content-creation' as ImageManifestKey,
    badge: 'HUMAN VOICE',
    title: 'Human-Voice Content Creation',
    description:
      'Original long-form guides and interlinked hub-and-spoke topic clusters engineered for E-E-A-T authority, high text-to-HTML ratios, and AI citations.',
  },
  {
    slug: 'social-media-marketing',
    heroImageKey: 'hero-social-media' as ImageManifestKey,
    badge: 'META & REELS',
    title: 'Social Media & Paid Social',
    description:
      'ROI-tracked Meta and LinkedIn paid social, vertical short-form Reels, retargeting, and instant <30s AI speed-to-lead follow-up on social leads.',
  },
  {
    slug: 'bilingual-hispanic-marketing',
    heroImageKey: 'hero-bilingual-marketing' as ImageManifestKey,
    badge: 'ENGLISH / ESPAÑOL',
    title: 'Bilingual & Hispanic Marketing',
    description:
      'Culturally fluent English & Spanish Local SEO, lower-CPC bilingual Google/Meta Ads, and native EN/ES 24/7 AI Voice intake across NJ and South FL.',
  },
  {
    slug: 'email-sms-retention',
    heroImageKey: 'hero-email-sms' as ImageManifestKey,
    badge: 'REACTIVATION',
    title: 'Email, SMS & Lead Reactivation',
    description:
      'Automated open-quote follow-up, A2P-compliant SMS lifecycle flows, and CRM database reactivation turning dormant contacts into booked revenue.',
  },
  {
    slug: 'reputation-review-management',
    heroImageKey: 'hero-reputation-mgmt' as ImageManifestKey,
    badge: '5-STAR MOAT',
    title: 'Reputation & 5-Star Review Engine',
    description:
      'Automated post-job Google review velocity, town-tagged owner replies, citation hygiene, and brand sentiment protection for Map Pack & ChatGPT trust.',
  },
  {
    slug: 'google-lsa-management',
    heroImageKey: 'hero-lsa-management' as ImageManifestKey,
    badge: 'PAY-PER-LEAD',
    title: 'Google Local Services Ads (LSA)',
    description:
      'Google Guaranteed & Screened verification, weekly spam-lead credit recovery, zip-code bid control, and sub-2-ring 24/7 AI voice call protection.',
  },
  {
    slug: 'ai-omnichannel-inbox',
    heroImageKey: 'hero-omnichannel-inbox' as ImageManifestKey,
    badge: '<30S SPEED-TO-LEAD',
    title: 'Unified AI Omnichannel Inbox',
    description:
      'Respond to SMS, Web Chat, Instagram/FB DMs, Google Business messages, and missed calls in under 30 seconds 24/7 from one AI booking inbox.',
  },
  {
    slug: 'ai-appointment-confirmation-no-show',
    heroImageKey: 'hero-ai-appointment-confirm' as ImageManifestKey,
    badge: 'NO-SHOW SHIELD',
    title: 'AI Appointment Confirmation & Backfill',
    description:
      'Automated 24-hour and 2-hour bilingual voice and SMS confirmations with live rescheduling and instant waitlist backfill for clinics and estimators.',
  },
  {
    slug: 'crm-dispatch-ai-integrations',
    heroImageKey: 'hero-crm-dispatch-integrations' as ImageManifestKey,
    badge: 'GHL • N8N • API',
    title: 'CRM & Dispatch AI Integrations',
    description:
      'Custom n8n and Node.js bridges writing live AI call transcripts, urgency tags, and bookings straight into GoHighLevel, ServiceTitan, Jobber, Clio, and Dentrix.',
  },
  {
    slug: 'geo-exif-gbp-velocity',
    heroImageKey: 'hero-geo-exif-gbp' as ImageManifestKey,
    badge: 'MAP PACK VELOCITY',
    title: 'Geo-EXIF GBP Velocity Engine',
    description:
      'Weekly Google Business Profile posts, service catalog tuning, Q&A seeding, and GPS EXIF-tagged job-site photography across your 20-mile territory.',
  },
  {
    slug: 'ai-call-scoring-sales-coaching',
    heroImageKey: 'hero-ai-call-scoring' as ImageManifestKey,
    badge: 'CALL TELEMETRY',
    title: 'AI Call Scoring & Sales Coaching',
    description:
      'Automated call transcription, 5-point front-desk booking scorecards, same-day unbooked hot-lead alerts, and weekly sales coaching digests.',
  },
]
