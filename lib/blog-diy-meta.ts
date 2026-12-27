export type DiyTrackId =
  | 'foundation'
  | 'local-maps'
  | 'ai-search'
  | 'phone-leads'
  | 'ads-tracking'
  | 'home-trades'
  | 'pro-services'

export interface DiyTrackDefinition {
  id: DiyTrackId
  number: string
  shortLabel: string
  title: string
  whoItsFor: string
  whyItMatters: string
  companionDiySlugs: string[]
}

export interface BlogDiyMeta {
  trackId: DiyTrackId
  diyOutcome: string
  diyLevel: 'Beginner DIY' | 'Intermediate DIY' | 'Technical DIY'
  diyTime: string
  startHere?: boolean
}

export const DIY_TRACKS: DiyTrackDefinition[] = [
  {
    id: 'foundation',
    number: '01',
    shortLabel: 'Site & Speed',
    title: 'Fix Your Website & Mobile Conversions First',
    whoItsFor: 'Owners whose site loads slowly, looks dated on phones, or fails to turn visitors into calls.',
    whyItMatters: 'Never send paid clicks or SEO traffic into a leaky website. Fix speed, trust signals, and mobile tap clarity first.',
    companionDiySlugs: ['image-optimization', 'on-page'],
  },
  {
    id: 'local-maps',
    number: '02',
    shortLabel: 'Google & Maps',
    title: 'Rank on Google Maps & Local Search',
    whoItsFor: 'Service businesses and clinics trying to appear in the top 3 Map Pack results across a 20-mile radius.',
    whyItMatters: 'Local Map Pack and earned local press bring the highest-intent phone calls at zero cost per click.',
    companionDiySlugs: ['claim-google-map', 'local-seo', 'write-press-release'],
  },
  {
    id: 'ai-search',
    number: '03',
    shortLabel: 'ChatGPT & AI',
    title: 'Get Recommended by ChatGPT & Google AI Overviews',
    whoItsFor: 'Owners noticing fewer blue-link clicks who want AI engines to cite their business by name.',
    whyItMatters: 'Adding clean schema, llms.txt, and direct human-voiced answers puts you ahead of 90% of local competitors.',
    companionDiySlugs: ['keyword-research', 'on-page'],
  },
  {
    id: 'phone-leads',
    number: '04',
    shortLabel: 'Calls & Follow-Up',
    title: 'Capture Every Missed Call & Old Estimate',
    whoItsFor: 'Busy crews and front desks missing calls on job sites, during lunch, or after 5:00 PM.',
    whyItMatters: 'Answering or texting back within 60 seconds often doubles booked revenue without buying a single new ad.',
    companionDiySlugs: ['clean-phone-number', 'lead-generation'],
  },
  {
    id: 'ads-tracking',
    number: '05',
    shortLabel: 'Ads, Video & ROI',
    title: 'Run Smarter Local Ads & Track True Cost Per Lead',
    whoItsFor: 'Business owners spending on Google, Bing, or video ads who want honest CPL and close-rate numbers.',
    whyItMatters: 'Measuring cost per booked job, not vanity clicks, stops wasted ad spend and reveals what actually scales.',
    companionDiySlugs: ['local-ads-video', 'clean-phone-number'],
  },
  {
    id: 'home-trades',
    number: '06',
    shortLabel: 'Home Trades',
    title: 'Industry Playbooks: Home Trades & Field Services',
    whoItsFor: 'Roofers, HVAC, plumbers, electricians, restoration crews, remodelers, pest, tree, garage door, concrete, fencing, and locksmith owners.',
    whyItMatters: 'Each illustrated guide pairs industry-specific SEO, Google LSA spam defense, and 24/7 dispatch AI with a printable 2:3 visual blueprint.',
    companionDiySlugs: ['claim-google-map', 'local-ads-video', 'image-optimization'],
  },
  {
    id: 'pro-services',
    number: '07',
    shortLabel: 'Pro & Local',
    title: 'Industry Playbooks: Clinics, Law, Real Estate & Commercial',
    whoItsFor: 'Dental practices, med-spas, physicians, attorneys, marine/auto shops, brokerages, senior care, movers, CPAs, funeral homes, and B2B fleets.',
    whyItMatters: 'Each illustrated playbook maps high-trust E-E-A-T SEO, bilingual patient/client intake, and custom CRM/AI workflows into one visual blueprint.',
    companionDiySlugs: ['local-seo', 'on-page', 'write-press-release'],
  },
]

export const BLOG_DIY_META: Record<string, BlogDiyMeta> = {
  'llms-txt-missing-65-percent-local-ai-visibility-audit': {
    trackId: 'ai-search',
    diyOutcome: 'Write and deploy a production Markdown /llms.txt directory at your root domain in 15 minutes.',
    diyLevel: 'Beginner DIY',
    diyTime: '15 min DIY',
  },
  'llms-full-txt-98-percent-missing-63-site-ai-audit': {
    trackId: 'ai-search',
    diyOutcome: 'Ship a complete /llms-full.txt single-file Markdown knowledge base to claim your local ZIP code.',
    diyLevel: 'Intermediate DIY',
    diyTime: '30 min DIY',
  },
  'faq-schema-ai-citation-multiplier-76-percent-missing': {
    trackId: 'ai-search',
    diyOutcome: 'Add visible buyer FAQ accordions, HTML comparison tables, and 1-to-1 FAQPage JSON-LD schema.',
    diyLevel: 'Intermediate DIY',
    diyTime: '25 min DIY',
  },
  'speakable-schema-ai-crawlability-divide-96-percent-missing': {
    trackId: 'ai-search',
    diyOutcome: 'Wire SpeakableSpecification CSS selectors to your H1 and Top-30% Direct Answer cleanly.',
    diyLevel: 'Technical DIY',
    diyTime: '20 min DIY',
  },
  'robots-txt-cloudflare-bot-fight-blocking-ai-crawlers': {
    trackId: 'ai-search',
    diyOutcome: 'Audit Cloudflare Bot Fight Mode, WordPress firewalls, and explicit robots.txt rules for 7 AI bots.',
    diyLevel: 'Intermediate DIY',
    diyTime: '15 min audit',
  },
  'founder-person-schema-perplexity-local-entity-authority': {
    trackId: 'ai-search',
    diyOutcome: 'Build a verified /founder entity page and linked Person JSON-LD node with credentials and sameAs links.',
    diyLevel: 'Intermediate DIY',
    diyTime: '25 min DIY',
  },
  'top-30-percent-direct-answer-rule-ai-search-conversion': {
    trackId: 'ai-search',
    diyOutcome: 'Rewrite the top 30% of your flagship pages using the 40-to-60-word BLUF Direct Answer formula.',
    diyLevel: 'Beginner DIY',
    diyTime: '20 min DIY',
  },
  'ai-recommendation-bias-google-maps-number-1-not-enough': {
    trackId: 'ai-search',
    diyOutcome: 'Align Google Business Profile, Bing Places, Apple Business Connect, and site AEO to win AI shortlists.',
    diyLevel: 'Beginner DIY',
    diyTime: '25 min audit',
  },
  'press-releases-context-rich-reviews-ai-search-citations': {
    trackId: 'ai-search',
    diyOutcome: 'Combine quarterly AP-style local press releases with context-rich service+town Google review replies.',
    diyLevel: 'Beginner DIY',
    diyTime: '20 min workflow',
  },
  'connected-json-ld-graph-vs-plugins-ai-fanout-queries': {
    trackId: 'ai-search',
    diyOutcome: 'Replace conflicting plugin snippets with one connected JSON-LD @graph linking services, geo, and founder.',
    diyLevel: 'Technical DIY',
    diyTime: '35 min audit',
  },
  'above-the-fold-rule-80-percent-never-scroll-cro': {
    trackId: 'foundation',
    diyOutcome: 'Rebuild your opening mobile and desktop hero with headline, proof, and CTA above the fold.',
    diyLevel: 'Beginner DIY',
    diyTime: '20 min DIY',
  },
  '50-millisecond-website-credibility-first-impression-cro': {
    trackId: 'foundation',
    diyOutcome: 'Remove visual clutter and blurry stock photos that weaken high-ticket pricing power in 0.05 seconds.',
    diyLevel: 'Beginner DIY',
    diyTime: '20 min audit',
  },
  'five-second-grunt-test-local-website-hero-conversion': {
    trackId: 'foundation',
    diyOutcome: 'Run a 5-second phone test on strangers and rewrite vague hero slogans into plain booking clarity.',
    diyLevel: 'Beginner DIY',
    diyTime: '15 min test',
  },
  'mobile-first-local-buyers-75-percent-smartphone-ux': {
    trackId: 'foundation',
    diyOutcome: 'Audit 7 mobile UX checkpoints on a real 390px smartphone screen instead of approving on desktop.',
    diyLevel: 'Beginner DIY',
    diyTime: '25 min audit',
  },
  'three-second-mobile-speed-cliff-53-percent-bounce-rate': {
    trackId: 'foundation',
    diyOutcome: 'Stop burning half your ad spend on 5-second WordPress loads by hitting sub-2-second mobile LCP.',
    diyLevel: 'Intermediate DIY',
    diyTime: '45 min DIY',
  },
  'clickable-tel-phone-link-local-website-conversion-leak': {
    trackId: 'foundation',
    diyOutcome: 'Turn dead plain-text phone numbers into one-tap clickable tel: buttons with clean GA4 tracking.',
    diyLevel: 'Beginner DIY',
    diyTime: '10 min fix',
  },
  'two-step-quote-forms-vs-12-field-walls-cro': {
    trackId: 'foundation',
    diyOutcome: 'Replace intimidating 12-field quote walls with a 2-step micro-commitment flow that doubles submissions.',
    diyLevel: 'Intermediate DIY',
    diyTime: '30 min setup',
  },
  'value-first-cta-button-copy-vs-submit-learn-more': {
    trackId: 'foundation',
    diyOutcome: 'Swap weak Submit and Learn More buttons for outcome-driven CTA copy plus honest risk reversal.',
    diyLevel: 'Beginner DIY',
    diyTime: '15 min DIY',
  },
  'ios-auto-zoom-bug-16px-mobile-form-inputs-fix': {
    trackId: 'foundation',
    diyOutcome: 'Lock every mobile input, select, and textarea to 16px+ so iPhone Safari never breaks your form layout.',
    diyLevel: 'Technical DIY',
    diyTime: '10 min fix',
  },
  'thumb-zone-sticky-mobile-call-bar-conversion-guide': {
    trackId: 'foundation',
    diyOutcome: 'Add a scroll-triggered bottom thumb-zone Call + Audit bar on phones to lift calls at $0 extra ad spend.',
    diyLevel: 'Intermediate DIY',
    diyTime: '30 min build',
  },
  'high-converting-local-service-landing-page-ux-checklist': {
    trackId: 'foundation',
    diyOutcome: 'Audit your mobile page layout, tap buttons, and above-the-fold clarity in 45 minutes.',
    diyLevel: 'Beginner DIY',
    diyTime: '45 min DIY',
    startHere: true,
  },
  'nextjs-vs-wordpress-core-web-vitals-text-to-html-ratio': {
    trackId: 'foundation',
    diyOutcome: 'Test your live Core Web Vitals and Text-to-HTML ratio to spot bloated plugins hurting rankings.',
    diyLevel: 'Intermediate DIY',
    diyTime: '30 min audit',
  },
  'corporate-brand-identity-trust-signals-higher-conversion': {
    trackId: 'foundation',
    diyOutcome: 'Add the exact local proof, photos, and trust markers homeowners look for before calling.',
    diyLevel: 'Beginner DIY',
    diyTime: '1 hr DIY',
  },
  'rebranding-without-losing-google-rankings-or-local-equity': {
    trackId: 'foundation',
    diyOutcome: 'Build a 301 redirect map before launching a redesign so you keep every Google ranking and backlink.',
    diyLevel: 'Technical DIY',
    diyTime: '2 hr checklist',
  },
  'when-to-build-custom-web-app-vs-off-the-shelf-saas': {
    trackId: 'foundation',
    diyOutcome: 'Use a plain ROI worksheet to decide when to stick with cheap off-the-shelf tools vs. building custom.',
    diyLevel: 'Beginner DIY',
    diyTime: '20 min worksheet',
  },
  'local-seo-google-map-pack-20-mile-radius-monmouth-county': {
    trackId: 'local-maps',
    diyOutcome: 'Expand your Google Business Profile reach across neighboring towns up to 20 miles away.',
    diyLevel: 'Beginner DIY',
    diyTime: '1–2 hr DIY',
    startHere: true,
  },
  'what-is-lead-generation-comprehensive-guide': {
    trackId: 'local-maps',
    diyOutcome: 'Map out a predictable local lead flow from search discovery to booked estimate step by step.',
    diyLevel: 'Beginner DIY',
    diyTime: '30 min plan',
  },
  'earned-backlinks-digital-pr-vs-spammy-link-building': {
    trackId: 'local-maps',
    diyOutcome: 'Earn safe local chamber, supplier, and press links yourself while avoiding toxic link packages.',
    diyLevel: 'Intermediate DIY',
    diyTime: '2 hr outreach',
  },
  'how-ap-style-press-releases-boost-geo-brand-citations': {
    trackId: 'local-maps',
    diyOutcome: 'Write and format a clean AP-style local news release that earns real editorial citations.',
    diyLevel: 'Beginner DIY',
    diyTime: '1 hr DIY',
  },
  'how-to-rank-in-chatgpt-perplexity-google-ai-overviews': {
    trackId: 'ai-search',
    diyOutcome: 'Structure your service pages with direct answers so ChatGPT, Perplexity, and AI Overviews cite you.',
    diyLevel: 'Intermediate DIY',
    diyTime: '1–2 hr DIY',
    startHere: true,
  },
  'llms-txt-schema-markup-guide-for-local-businesses': {
    trackId: 'ai-search',
    diyOutcome: 'Create a clean /llms.txt file and verify your LocalBusiness & FAQ JSON-LD structured data.',
    diyLevel: 'Technical DIY',
    diyTime: '1 hr setup',
  },
  'aeo-geo-local-service-businesses-dual-leak-playbook': {
    trackId: 'ai-search',
    diyOutcome: 'Audit both your AI search citations (ChatGPT/AIO) and missed-call losses, then apply a 5-step dual-engine fix.',
    diyLevel: 'Intermediate DIY',
    diyTime: '45 min audit',
  },
  '2026-nj-south-florida-local-service-ai-readiness-audit': {
    trackId: 'ai-search',
    diyOutcome: 'Benchmark your site against 250 live-crawled NJ and South Florida service competitors on schema, speed, /llms.txt, and bilingual signals.',
    diyLevel: 'Beginner DIY',
    diyTime: '15 min benchmark',
  },
  'human-voice-content-clusters-beating-generic-ai-slop': {
    trackId: 'ai-search',
    diyOutcome: 'Turn real customer phone questions into helpful local guides that outrank generic AI articles.',
    diyLevel: 'Beginner DIY',
    diyTime: '1 hr per guide',
  },
  'why-missed-calls-cost-local-businesses-thousands-ai-voice-fix': {
    trackId: 'phone-leads',
    diyOutcome: 'Calculate how much revenue slips to voicemail every month and fix your after-hours call routing.',
    diyLevel: 'Beginner DIY',
    diyTime: '20 min audit',
    startHere: true,
  },
  'voicemail-dead-end-85-percent-hang-up-local-calls': {
    trackId: 'phone-leads',
    diyOutcome: 'Export 30-day carrier call logs to expose silent voicemail hang-ups and plug ring-two call capture.',
    diyLevel: 'Beginner DIY',
    diyTime: '15 min audit',
  },
  'first-to-respond-wins-78-percent-speed-to-lead-rule': {
    trackId: 'phone-leads',
    diyOutcome: 'Cut your phone, web-form, and social DM reply speed under 60 seconds to win first-responder bookings.',
    diyLevel: 'Beginner DIY',
    diyTime: '25 min setup',
  },
  'after-hours-call-capture-62-percent-calls-missed-busy': {
    trackId: 'phone-leads',
    diyOutcome: 'Map your evening and busy-line call drops and add two-tier after-hours triage without losing sleep.',
    diyLevel: 'Beginner DIY',
    diyTime: '20 min audit',
  },
  'five-minute-speed-to-lead-cliff-20x-qualification-drop': {
    trackId: 'phone-leads',
    diyOutcome: 'Replace slow inbox checks with direct API webhooks and under-60-second outbound voice and SMS follow-up.',
    diyLevel: 'Intermediate DIY',
    diyTime: '30 min setup',
  },
  'missed-call-roi-math-15k-job-pays-years-ai-voice': {
    trackId: 'phone-leads',
    diyOutcome: 'Run exact trade break-even math comparing saved high-ticket calls against $499/mo 24/7 AI voice coverage.',
    diyLevel: 'Beginner DIY',
    diyTime: '10 min math',
  },
  'under-60-second-missed-call-sms-text-back-playbook': {
    trackId: 'phone-leads',
    diyOutcome: 'Deploy A2P 10DLC compliant missed-call text-back scripts that stop buyers from dialing competitor #2.',
    diyLevel: 'Intermediate DIY',
    diyTime: '30 min setup',
  },
  'why-press-1-phone-trees-kill-urgent-local-calls': {
    trackId: 'phone-leads',
    diyOutcome: 'Delete frustrating Press-1 IVR menus and hold loops in favor of natural ring-two conversational intake.',
    diyLevel: 'Beginner DIY',
    diyTime: '20 min fix',
  },
  'bilingual-english-spanish-24-7-call-capture-nj-fl': {
    trackId: 'phone-leads',
    diyOutcome: 'Answer English and Spanish local callers naturally in under 2 rings with translated English CRM notes.',
    diyLevel: 'Beginner DIY',
    diyTime: '30 min plan',
  },
  'conditional-call-forwarding-keep-your-existing-number': {
    trackId: 'phone-leads',
    diyOutcome: 'Configure carrier conditional call forwarding in 2 minutes so you add 24/7 AI while keeping your number.',
    diyLevel: 'Beginner DIY',
    diyTime: '10 min setup',
  },
  'mystery-shop-your-business-630pm-call-form-audit': {
    trackId: 'phone-leads',
    diyOutcome: 'Call your own number and submit your web form tonight at 6:30 PM using our 10-point 100-point rubric.',
    diyLevel: 'Beginner DIY',
    diyTime: '10 min test',
  },
  'bilingual-ai-receptionist-60-second-missed-call-text-back': {
    trackId: 'phone-leads',
    diyOutcome: 'Set up an instant missed-call SMS reply and bilingual intake script so callers stay engaged.',
    diyLevel: 'Intermediate DIY',
    diyTime: '1 hr setup',
  },
  'custom-ai-employees-crm-automation-small-business-roi': {
    trackId: 'phone-leads',
    diyOutcome: 'Run a simple 3-message check-in campaign on your past unclosed estimates to book quick jobs.',
    diyLevel: 'Beginner DIY',
    diyTime: '45 min DIY',
  },
  'benefits-of-bing-ads-microsoft-advertising-guide': {
    trackId: 'ads-tracking',
    diyOutcome: 'Import your top Google keywords into Microsoft/Bing Ads for lower clicks and Copilot visibility.',
    diyLevel: 'Intermediate DIY',
    diyTime: '1 hr setup',
  },
  'measuring-lead-generation-effectiveness-metrics-guide': {
    trackId: 'ads-tracking',
    diyOutcome: 'Set up a one-page CPL, CAC, and ROI tracker so you know which channel pays for itself.',
    diyLevel: 'Beginner DIY',
    diyTime: '30 min sheet',
  },
  'lead-generation-metrics-customer-experience': {
    trackId: 'ads-tracking',
    diyOutcome: 'Audit call response times and quote follow-up speed to raise your close rate without extra ad spend.',
    diyLevel: 'Beginner DIY',
    diyTime: '30 min audit',
  },
  'video-seo-youtube-schema-local-business-lead-generation': {
    trackId: 'ads-tracking',
    diyOutcome: 'Shoot a 2-minute job-site explainer on your phone and optimize it to rank on YouTube and Google.',
    diyLevel: 'Beginner DIY',
    diyTime: '1 hr DIY',
  },
  'short-form-commercial-video-ads-that-actually-convert': {
    trackId: 'ads-tracking',
    diyOutcome: 'Script a crisp 30-second local video ad using a clear 3-second hook, proof, and single call to action.',
    diyLevel: 'Beginner DIY',
    diyTime: '45 min DIY',
  },
  'google-business-profile-suspension-recovery-guide-nj-fl': {
    trackId: 'local-maps',
    diyOutcome: 'Assemble the exact 4-document reinstatement folder and rehearse a first-pass GBP video verification.',
    diyLevel: 'Intermediate DIY',
    diyTime: '1 hr checklist',
  },
  'pass-semrush-ahrefs-google-search-console-100-nextjs': {
    trackId: 'foundation',
    diyOutcome: 'Audit canonicals, RSC Text-to-HTML ratios, JSON-LD graphs, and Core Web Vitals on Next.js.',
    diyLevel: 'Technical DIY',
    diyTime: '1–2 hr audit',
  },
  'south-florida-bilingual-spanish-lead-capture-5-day-fix': {
    trackId: 'phone-leads',
    diyOutcome: 'Deploy bilingual EN/ES 24/7 voice intake, missed-call SMS rescue, and Spanish Map Pack signals in 5 days.',
    diyLevel: 'Beginner DIY',
    diyTime: '5-day plan',
  },
  // Track 06: Home Trades & Field Services (15 Industry Playbooks)
  'roofing-seo-storm-call-ai-stop-buying-shared-leads': {
    trackId: 'home-trades',
    diyOutcome: 'Replace $90 shared roofing aggregator leads with direct 25-mile Map Pack rankings and ring-two storm dispatch AI.',
    diyLevel: 'Beginner DIY',
    diyTime: '1 hr playbook',
  },
  'roofing-cost-calculators-double-qualified-estimates': {
    trackId: 'home-trades',
    diyOutcome: 'Add an interactive roof cost estimator above the fold to turn price-shopping clicks into pre-qualified inspections.',
    diyLevel: 'Intermediate DIY',
    diyTime: '1 hr blueprint',
  },
  'hvac-after-hours-dispatch-ai-capture-emergency-calls': {
    trackId: 'home-trades',
    diyOutcome: 'Capture 2 AM no-cool and no-heat emergency calls on ring two without burning out your on-call technicians.',
    diyLevel: 'Beginner DIY',
    diyTime: '45 min setup',
  },
  'hvac-shoulder-season-tune-ups-crm-reactivation': {
    trackId: 'home-trades',
    diyOutcome: 'Turn past AC repairs into booked spring and fall maintenance memberships using automated 3-step CRM check-ins.',
    diyLevel: 'Beginner DIY',
    diyTime: '45 min DIY',
  },
  'plumbing-map-pack-seo-ring-two-emergency-rescue': {
    trackId: 'home-trades',
    diyOutcome: 'Rank for urgent drain, water heater, and sewer searches while routing burst-pipe callers to booked trucks in under 60 seconds.',
    diyLevel: 'Beginner DIY',
    diyTime: '1 hr playbook',
  },
  'electrician-seo-200a-panels-generators-ev-chargers': {
    trackId: 'home-trades',
    diyOutcome: 'Target high-ticket 200A panel upgrades, whole-home standby generators, and Level-2 EV charger installs over low-margin service calls.',
    diyLevel: 'Beginner DIY',
    diyTime: '1 hr blueprint',
  },
  'water-damage-restoration-seo-escape-tpa-splits': {
    trackId: 'home-trades',
    diyOutcome: 'Build direct organic and Map Pack emergency water-mitigation calls so you stop surrendering 20-30% margin to TPA networks.',
    diyLevel: 'Intermediate DIY',
    diyTime: '1 hr playbook',
  },
  'luxury-remodeling-pool-builder-seo-coastal-projects': {
    trackId: 'home-trades',
    diyOutcome: 'Attract $50K-$250K coastal kitchen, impact-window, and pool projects with project-gallery schema and instant SMS follow-up.',
    diyLevel: 'Beginner DIY',
    diyTime: '1 hr blueprint',
  },
  'pest-control-route-density-seo-wildlife-dispatch': {
    trackId: 'home-trades',
    diyOutcome: 'Cluster recurring quarterly pest accounts inside profitable ZIP codes while converting emergency wildlife calls 24/7.',
    diyLevel: 'Beginner DIY',
    diyTime: '45 min DIY',
  },
  'tree-service-estate-landscaping-seo-sms-photo-quotes': {
    trackId: 'home-trades',
    diyOutcome: 'Let homeowners text tree and yard photos directly from Google Maps so estimators quote high-margin jobs without wasted windshield time.',
    diyLevel: 'Beginner DIY',
    diyTime: '45 min setup',
  },
  'garage-door-repair-seo-google-lsa-spam-defense': {
    trackId: 'home-trades',
    diyOutcome: 'Protect your Google Guaranteed LSA budget with weekly spam-lead disputes, broken-spring pages, and 100% call answer speed.',
    diyLevel: 'Intermediate DIY',
    diyTime: '1 hr checklist',
  },
  'concrete-pavers-epoxy-garage-seo-photo-quoting': {
    trackId: 'home-trades',
    diyOutcome: 'Turn geo-EXIF driveway paver and epoxy garage galleries into $10K-$25K direct leads with instant square-footage intake.',
    diyLevel: 'Beginner DIY',
    diyTime: '1 hr DIY',
  },
  'fencing-pool-screen-enclosure-seo-hoa-follow-up': {
    trackId: 'home-trades',
    diyOutcome: 'Win hurricane screen enclosure, fence, and gutter contracts by automating polite HOA and permit-wait follow-up sequences.',
    diyLevel: 'Beginner DIY',
    diyTime: '45 min DIY',
  },
  'luxury-appliance-repair-locksmith-seo-ring-two': {
    trackId: 'home-trades',
    diyOutcome: 'Capture Sub-Zero, Viking, and emergency lockout callers on ring two while passing strict Google verification rules.',
    diyLevel: 'Intermediate DIY',
    diyTime: '1 hr playbook',
  },
  'missed-calls-destroy-google-lsa-rankings-contractors': {
    trackId: 'home-trades',
    diyOutcome: 'Audit your Google Local Services Ads call-answer score and deploy instant ring-two AI pickup to hold the #1 Guaranteed slot.',
    diyLevel: 'Beginner DIY',
    diyTime: '30 min audit',
  },
  // Track 07: Healthcare, Legal, Commercial & Local Pros (15 Industry Playbooks)
  'dental-implant-invisalign-seo-bilingual-ai-booking': {
    trackId: 'pro-services',
    diyOutcome: 'Book high-value dental implant, veneer, and Invisalign consultations 24/7 in English and Spanish without overloading your front desk.',
    diyLevel: 'Beginner DIY',
    diyTime: '1 hr playbook',
  },
  'ai-appointment-confirmations-cut-clinic-no-shows': {
    trackId: 'pro-services',
    diyOutcome: 'Deploy 24-hour and 2-hour bilingual confirmation flows plus instant waitlist backfill to protect open clinic chair revenue.',
    diyLevel: 'Beginner DIY',
    diyTime: '45 min setup',
  },
  'med-spa-seo-90-day-automated-rebooking-concierge': {
    trackId: 'pro-services',
    diyOutcome: 'Answer Instagram DMs in under 30 seconds and trigger automated 90-day neurotoxin and laser rebooking loops.',
    diyLevel: 'Beginner DIY',
    diyTime: '45 min DIY',
  },
  'medical-chiropractic-pt-local-seo-no-phone-trees': {
    trackId: 'pro-services',
    diyOutcome: 'Replace frustrating hold loops with instant intake routing and condition-specific local pages patients actually read.',
    diyLevel: 'Beginner DIY',
    diyTime: '1 hr blueprint',
  },
  'law-firm-seo-bilingual-legal-intake-beat-high-ppc': {
    trackId: 'pro-services',
    diyOutcome: 'Lower $120+ legal PPC dependency with authoritative practice hubs, bilingual 24/7 intake screening, and AI call scoring.',
    diyLevel: 'Intermediate DIY',
    diyTime: '1 hr playbook',
  },
  'how-attorneys-earn-chatgpt-google-ai-overview-citations': {
    trackId: 'pro-services',
    diyOutcome: 'Structure attorney credentials, Person schema, and plain-English legal FAQs so ChatGPT and Google AI Overviews cite your firm.',
    diyLevel: 'Technical DIY',
    diyTime: '1 hr blueprint',
  },
  'marine-mechanic-seawall-luxury-auto-local-seo': {
    trackId: 'pro-services',
    diyOutcome: 'Capture waterfront dock, outboard repair, PPF, and exotic auto owners across coastal NJ harbors and Palm Beach marinas.',
    diyLevel: 'Beginner DIY',
    diyTime: '1 hr playbook',
  },
  'luxury-real-estate-seo-custom-brokerage-crm-platforms': {
    trackId: 'pro-services',
    diyOutcome: 'Replace generic IDX templates with neighborhood authority pages, instant showing sync, and owned brokerage CRM workflows.',
    diyLevel: 'Intermediate DIY',
    diyTime: '1 hr blueprint',
  },
  'bilingual-local-seo-gbp-funnels-local-shops-venues': {
    trackId: 'pro-services',
    diyOutcome: 'Turn local searches into daily walk-ins and direct calls using bilingual UX, click-to-directions GBP funnels, and 5-star reviews.',
    diyLevel: 'Beginner DIY',
    diyTime: '45 min DIY',
  },
  'in-home-senior-care-seo-direct-private-pay-families': {
    trackId: 'pro-services',
    diyOutcome: 'Reach families researching home care directly on Google and ChatGPT so you stop paying steep referral-aggregator placement fees.',
    diyLevel: 'Beginner DIY',
    diyTime: '1 hr playbook',
  },
  'moving-company-junk-removal-seo-outrank-brokers': {
    trackId: 'pro-services',
    diyOutcome: 'Outrank moving brokers and national junk franchises using 25-mile city pages, USDOT trust signals, and geo-EXIF truck photos.',
    diyLevel: 'Intermediate DIY',
    diyTime: '1 hr blueprint',
  },
  'volume-calculators-anti-fraud-crm-routing-moving-cpl': {
    trackId: 'pro-services',
    diyOutcome: 'Cut moving and junk removal CPL with interactive load/room calculators, disposable-email spam filters, and direct CRM routing.',
    diyLevel: 'Technical DIY',
    diyTime: '1 hr blueprint',
  },
  'insurance-cpa-wealth-advisor-ymyl-seo-geo-guide': {
    trackId: 'pro-services',
    diyOutcome: 'Meet strict Google YMYL and AI search trust requirements using verified author bios, Person schema, and plain-English tax/policy FAQs.',
    diyLevel: 'Intermediate DIY',
    diyTime: '1 hr playbook',
  },
  'funeral-home-cremation-seo-calm-first-call-intake': {
    trackId: 'pro-services',
    diyOutcome: 'Serve grieving families with transparent local cremation guides, calm 24/7 first-call answering, and dignified Map Pack accuracy.',
    diyLevel: 'Beginner DIY',
    diyTime: '45 min playbook',
  },
  'commercial-refrigeration-fire-it-dispatch-b2b-seo': {
    trackId: 'pro-services',
    diyOutcome: 'Win recurring commercial SLA maintenance contracts by pairing compliance-focused B2B SEO with zero-voicemail emergency dispatch.',
    diyLevel: 'Intermediate DIY',
    diyTime: '1 hr blueprint',
  },
}

export function getBlogDiyMeta(slug: string): BlogDiyMeta {
  return (
    BLOG_DIY_META[slug] || {
      trackId: 'local-maps',
      diyOutcome: 'Step-by-step playbook you can apply directly to your local business.',
      diyLevel: 'Beginner DIY',
      diyTime: '45 min DIY',
    }
  )
}

export function getDiyTrack(trackId: DiyTrackId): DiyTrackDefinition {
  return DIY_TRACKS.find((t) => t.id === trackId) || DIY_TRACKS[0]
}
