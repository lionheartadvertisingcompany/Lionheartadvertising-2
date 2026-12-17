import type { ImageManifestKey } from './hero-images'

export interface LocationInterlinkConfig {
  industrySlugs: string[]
  showcaseSlugs: string[]
  midVisualKey: ImageManifestKey
  midVisualCaption: string
}

export interface ServiceInterlinkConfig {
  industrySlugs: string[]
  showcaseSlugs: string[]
  midVisualKey: ImageManifestKey
  midVisualCaption: string
  searchQueries: { query: string; intent: string; deliverable: string }[]
}

export interface EditorialVisualEnhancement {
  midVisualKey: ImageManifestKey
  midVisualCaption: string
  industrySlugs: string[]
  showcaseSlugs: string[]
}

const NJ_CORE_INDUSTRIES = [
  'roofing-storm-restoration',
  'hvac-air-conditioning',
  'plumbing-drain-septic',
  'dental-orthodontics',
  'law-firms-legal-intake',
  'remodeling-impact-windows-pools',
]

const FL_CORE_INDUSTRIES = [
  'roofing-storm-restoration',
  'real-estate-commercial-hospitality',
  'moving-junk-removal-dumpsters',
  'med-spa-aesthetics-dermatology',
  'fencing-screen-enclosures-gutters',
  'hvac-air-conditioning',
]

const LOCATION_OVERRIDES: Record<string, Partial<LocationInterlinkConfig>> = {
  'atlantic-highlands-nj': {
    industrySlugs: ['marine-yacht-auto-services', 'roofing-storm-restoration', 'remodeling-impact-windows-pools', 'dental-orthodontics', 'law-firms-legal-intake', 'home-care-senior-living'],
    showcaseSlugs: ['movers-to-trust', 'best-american-van-lines', 'diversified-roofing'],
  },
  'rumson-fair-haven-nj': {
    industrySlugs: ['remodeling-impact-windows-pools', 'tree-service-estate-landscaping', 'insurance-cpa-financial-advisors', 'med-spa-aesthetics-dermatology', 'marine-yacht-auto-services', 'dental-orthodontics'],
    showcaseSlugs: ['safebound-realty', 'diversified-roofing', 'movers-to-trust'],
  },
  'red-bank-nj': {
    industrySlugs: ['law-firms-legal-intake', 'medical-chiropractic-wellness', 'dental-orthodontics', 'real-estate-commercial-hospitality', 'insurance-cpa-financial-advisors', 'med-spa-aesthetics-dermatology'],
    showcaseSlugs: ['safebound-realty', 'barba-shop', 'movers-to-trust'],
  },
  'middletown-nj': {
    industrySlugs: ['roofing-storm-restoration', 'hvac-air-conditioning', 'plumbing-drain-septic', 'electrical-generators-solar', 'appliance-repair-locksmith-restoration', 'funeral-homes-cremation'],
    showcaseSlugs: ['diversified-roofing', 'movers-to-trust', 'best-american-van-lines'],
  },
  'holmdel-hazlet-nj': {
    industrySlugs: ['medical-chiropractic-wellness', 'insurance-cpa-financial-advisors', 'tree-service-estate-landscaping', 'hvac-air-conditioning', 'concrete-pavers-epoxy-flooring', 'funeral-homes-cremation'],
    showcaseSlugs: ['tech-service-today', 'movers-to-trust', 'safebound-realty'],
  },
  'freehold-manalapan-nj': {
    industrySlugs: ['law-firms-legal-intake', 'concrete-pavers-epoxy-flooring', 'fencing-screen-enclosures-gutters', 'home-care-senior-living', 'pest-control-wildlife', 'garage-doors-gate-automation'],
    showcaseSlugs: ['movers-to-trust', 'best-american-van-lines', 'diversified-roofing'],
  },
  'woodbridge-edison-nj': {
    industrySlugs: ['commercial-refrigeration-fire-security', 'moving-junk-removal-dumpsters', 'law-firms-legal-intake', 'electrical-generators-solar', 'water-fire-mold-restoration', 'appliance-repair-locksmith-restoration'],
    showcaseSlugs: ['tech-service-today', 'palm-beach-truck-scale', 'movers-to-trust'],
  },
  'west-palm-beach-palm-beach-fl': {
    industrySlugs: ['real-estate-commercial-hospitality', 'moving-junk-removal-dumpsters', 'roofing-storm-restoration', 'law-firms-legal-intake', 'marine-yacht-auto-services', 'med-spa-aesthetics-dermatology'],
    showcaseSlugs: ['safebound-realty', 'safebound-junk-removal', 'barba-shop', 'palm-beach-truck-scale'],
  },
  'delray-beach-fl': {
    industrySlugs: ['roofing-storm-restoration', 'med-spa-aesthetics-dermatology', 'dental-orthodontics', 'real-estate-commercial-hospitality', 'home-care-senior-living', 'remodeling-impact-windows-pools'],
    showcaseSlugs: ['aastro-roofing', 'big-apple-shopping-bazaar', 'diversified-roofing', 'safebound-realty'],
  },
  'boynton-beach-fl': {
    industrySlugs: ['commercial-refrigeration-fire-security', 'roofing-storm-restoration', 'marine-yacht-auto-services', 'moving-junk-removal-dumpsters', 'funeral-homes-cremation', 'appliance-repair-locksmith-restoration'],
    showcaseSlugs: ['tech-service-today', 'diversified-roofing', 'palm-beach-truck-scale'],
  },
  'boca-raton-fl': {
    industrySlugs: ['med-spa-aesthetics-dermatology', 'dental-orthodontics', 'insurance-cpa-financial-advisors', 'real-estate-commercial-hospitality', 'law-firms-legal-intake', 'remodeling-impact-windows-pools'],
    showcaseSlugs: ['safebound-realty', 'aastro-roofing', 'diversified-roofing'],
  },
  'wellington-royal-palm-beach-fl': {
    industrySlugs: ['real-estate-commercial-hospitality', 'tree-service-estate-landscaping', 'fencing-screen-enclosures-gutters', 'moving-junk-removal-dumpsters', 'pest-control-wildlife', 'garage-doors-gate-automation'],
    showcaseSlugs: ['safebound-realty', 'safebound-junk-removal', 'diversified-roofing'],
  },
  'lake-worth-beach-greenacres-fl': {
    industrySlugs: ['moving-junk-removal-dumpsters', 'hvac-air-conditioning', 'plumbing-drain-septic', 'dental-orthodontics', 'commercial-refrigeration-fire-security', 'roofing-storm-restoration'],
    showcaseSlugs: ['barba-shop', 'safebound-junk-removal', 'palm-beach-truck-scale'],
  },
  'coral-springs-parkland-fl': {
    industrySlugs: ['fencing-screen-enclosures-gutters', 'remodeling-impact-windows-pools', 'roofing-storm-restoration', 'concrete-pavers-epoxy-flooring', 'pest-control-wildlife', 'dental-orthodontics'],
    showcaseSlugs: ['diversified-roofing', 'safebound-realty', 'aastro-roofing'],
  },
}

export function getLocationInterlinks(slug: string, isFl: boolean): LocationInterlinkConfig {
  const ov = LOCATION_OVERRIDES[slug] || {}
  const hash = slug.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0)
  const fallbackNjIndustries = [
    ...NJ_CORE_INDUSTRIES.slice(0, 4),
    ['water-fire-mold-restoration', 'electrical-generators-solar', 'garage-doors-gate-automation', 'funeral-homes-cremation', 'appliance-repair-locksmith-restoration'][hash % 5],
    ['pest-control-wildlife', 'concrete-pavers-epoxy-flooring', 'moving-junk-removal-dumpsters', 'commercial-refrigeration-fire-security', 'home-care-senior-living'][hash % 5],
  ]
  const fallbackFlIndustries = [
    ...FL_CORE_INDUSTRIES.slice(0, 4),
    ['concrete-pavers-epoxy-flooring', 'electrical-generators-solar', 'water-fire-mold-restoration', 'garage-doors-gate-automation', 'appliance-repair-locksmith-restoration'][hash % 5],
    ['dental-orthodontics', 'home-care-senior-living', 'funeral-homes-cremation', 'commercial-refrigeration-fire-security', 'pest-control-wildlife'][hash % 5],
  ]

  const defaultShowcases = isFl
    ? ['diversified-roofing', 'safebound-realty', 'safebound-junk-removal']
    : ['movers-to-trust', 'best-american-van-lines', 'diversified-roofing']

  return {
    industrySlugs: ov.industrySlugs || (isFl ? fallbackFlIndustries : fallbackNjIndustries),
    showcaseSlugs: ov.showcaseSlugs || defaultShowcases,
    midVisualKey: isFl ? 'visual-home-trades-field-crews' : 'visual-map-pack-25-mile-nj',
    midVisualCaption: isFl
      ? 'Geo-EXIF tagged photography, local service hubs, and connected JSON-LD entity markup expand South Florida Google Map Pack and AI search visibility across Palm Beach and Broward.'
      : 'Multi-town local SEO, geo-EXIF media metadata, and connected GeoCircle schema push Monmouth, Middlesex, Ocean, and Staten Island businesses past the 2-mile Map Pack ceiling.',
  }
}

export const serviceInterlinks: Record<string, ServiceInterlinkConfig> = {
  'digital-marketing': {
    industrySlugs: ['roofing-storm-restoration', 'hvac-air-conditioning', 'plumbing-drain-septic', 'moving-junk-removal-dumpsters'],
    showcaseSlugs: ['diversified-roofing', 'aastro-roofing', 'big-apple-shopping-bazaar'],
    midVisualKey: 'visual-map-pack-25-mile-nj',
    midVisualCaption: 'Unified 25-mile Local SEO, Google/Bing paid search, and conversion tracking eliminate ad bleed while expanding organic Map Pack coverage.',
    searchQueries: [
      { query: 'local SEO and paid search agency NJ & South Florida', intent: 'Commercial Core', deliverable: '25-mile Map Pack SEO + Google/Bing SEM + closed-loop CPL tracking' },
      { query: 'how to lower Google Ads Cost Per Acquisition for service businesses', intent: 'Low-KD Long-Tail', deliverable: 'Negative-keyword hardening + sub-second Next.js landing pages + Bing Ads' },
      { query: 'month-to-month digital marketing agency no lock-in contract', intent: 'High-Intent Buyer', deliverable: 'Transparent $499-$995/mo plans with 100% client account ownership' },
    ],
  },
  'web-development': {
    industrySlugs: ['remodeling-impact-windows-pools', 'real-estate-commercial-hospitality', 'moving-junk-removal-dumpsters', 'roofing-storm-restoration'],
    showcaseSlugs: ['safebound-realty', 'diversified-roofing', 'safebound-junk-removal', 'barba-shop'],
    midVisualKey: 'visual-nextjs-speed-architecture',
    midVisualCaption: 'Sub-second Next.js 16 and Astro static architectures replace slow WordPress templates with 93-100 PageSpeed mobile performance and 100% code ownership.',
    searchQueries: [
      { query: 'Next.js web development agency replacing slow WordPress sites', intent: 'Commercial Core', deliverable: 'Sub-second Next.js App Router build with 100% GitHub/Vercel ownership' },
      { query: 'high converting local service website with quote calculator', intent: 'Low-KD Long-Tail', deliverable: '2-step ZIP quote funnels, interactive calculators & WCAG AA mobile UX' },
      { query: 'how to pass Semrush Ahrefs and Core Web Vitals 100 on Next.js', intent: 'AEO / Technical', deliverable: 'Clean semantic HTML5, >=11% Text-to-HTML, JSON-LD @graph & llms.txt' },
    ],
  },
  'branding-design': {
    industrySlugs: ['real-estate-commercial-hospitality', 'med-spa-aesthetics-dermatology', 'marine-yacht-auto-services', 'remodeling-impact-windows-pools'],
    showcaseSlugs: ['safebound-realty', 'barba-shop', 'best-american-van-lines'],
    midVisualKey: 'visual-legal-financial-advisory-office',
    midVisualCaption: 'Cohesive editorial typography, WCAG AA color systems, and transparent brand assets strengthen conversion trust without risking SEO ranking drops during rebrands.',
    searchQueries: [
      { query: 'service business branding and SEO-safe website rebrand agency', intent: 'Commercial Core', deliverable: 'Logo architecture, WCAG AA palette tokens & zero-loss 301 redirect map' },
      { query: 'how to rebrand a local company without losing Google Maps rankings', intent: 'AEO / Long-Tail', deliverable: 'Coordinated NAP, GBP, schema & canonical migration blueprint' },
      { query: 'luxury real estate and hospitality brand identity design FL NJ', intent: 'Local Geo-Intent', deliverable: 'Editorial design systems built directly into fast production code' },
    ],
  },
  'public-relations': {
    industrySlugs: ['law-firms-legal-intake', 'insurance-cpa-financial-advisors', 'real-estate-commercial-hospitality', 'home-care-senior-living'],
    showcaseSlugs: ['movers-to-trust', 'safebound-realty', 'diversified-roofing'],
    midVisualKey: 'visual-aeo-geo-chatgpt-citations',
    midVisualCaption: 'Authoritative third-party press mentions, AP-style releases, and earned editorial links feed the exact entity signals ChatGPT and Perplexity trust.',
    searchQueries: [
      { query: 'digital PR and white-hat earned backlinks for local authority', intent: 'Commercial Core', deliverable: 'AP-style newsroom releases, journalist pitching & regional media citations' },
      { query: 'do press releases help ChatGPT and Google AI Overview citations', intent: 'AEO / Long-Tail', deliverable: 'Third-party entity corroboration paired with Organization sameAs graphs' },
      { query: 'affordable small business PR agency Atlantic Highlands NJ & FL', intent: 'Local Geo-Intent', deliverable: 'Month-to-month digital PR without $5,000 agency retainers' },
    ],
  },
  'strategy-analytics': {
    industrySlugs: ['commercial-refrigeration-fire-security', 'insurance-cpa-financial-advisors', 'moving-junk-removal-dumpsters', 'roofing-storm-restoration'],
    showcaseSlugs: ['best-american-van-lines', 'diversified-roofing', 'tech-service-today'],
    midVisualKey: 'visual-nextjs-speed-architecture',
    midVisualCaption: 'Server-side Meta CAPI, GA4 Enhanced Conversions, CallRail DNI, and funnel leak audits replace vanity impression decks with verified Cost Per Acquisition.',
    searchQueries: [
      { query: 'GA4 Enhanced Conversions and Meta CAPI setup agency', intent: 'Commercial Core', deliverable: '1:1 deduplicated server-side conversion tracking + clean GTM containers' },
      { query: 'how to fix double-firing Google Ads conversions and broken call tracking', intent: 'Low-KD Long-Tail', deliverable: 'End-to-end event telemetry audit, DNI hygiene & CRM UTM passthrough' },
      { query: 'website conversion funnel leak audit NJ and South Florida', intent: 'Local Geo-Intent', deliverable: 'Form-routing inspection, Clarity heatmap review & CPL/CAC modeling' },
    ],
  },
  'custom-app-development': {
    industrySlugs: ['real-estate-commercial-hospitality', 'moving-junk-removal-dumpsters', 'commercial-refrigeration-fire-security', 'electrical-generators-solar'],
    showcaseSlugs: ['safebound-realty', 'movers-to-trust', 'tech-service-today'],
    midVisualKey: 'visual-commercial-logistics-fleet-ops',
    midVisualCaption: 'Custom Next.js + Supabase CRMs, client portals, and field-dispatch prototypes consolidate fragmented per-seat SaaS stacks into owned company infrastructure.',
    searchQueries: [
      { query: 'custom Next.js CRM and client portal development agency', intent: 'Commercial Core', deliverable: 'Role-scoped Supabase PostgreSQL RLS portals, APIs & AI workflows' },
      { query: 'build custom field dispatch software to replace legacy per-seat SaaS', intent: 'Low-KD Long-Tail', deliverable: 'Interactive Gantt/GPS dispatch grids, skill matching & QuickBooks API bridges' },
      { query: 'custom interactive cost calculator and SaaS directory engineering', intent: 'High-Intent Buyer', deliverable: 'Satellite/Haversine calculators, PayPal/card billing & automated crons' },
    ],
  },
  'video-production': {
    industrySlugs: ['remodeling-impact-windows-pools', 'marine-yacht-auto-services', 'med-spa-aesthetics-dermatology', 'roofing-storm-restoration'],
    showcaseSlugs: ['diversified-roofing', 'safebound-realty', 'barba-shop'],
    midVisualKey: 'visual-home-trades-field-crews',
    midVisualCaption: 'Direct-response commercial spots, vertical 9:16 Reels/Shorts, and VideoObject JSON-LD schema build local authority across YouTube, Meta, and GBP.',
    searchQueries: [
      { query: 'commercial video production and VideoObject SEO agency NJ FL', intent: 'Commercial Core', deliverable: 'Direct-response service commercials, 9:16 vertical ads & YouTube SEO' },
      { query: 'short-form video Reels for contractors and local clinics', intent: 'Low-KD Long-Tail', deliverable: '3-second proof hooks engineered for Meta Ads, YouTube Shorts & GBP' },
      { query: 'how to rank local business videos in Google Search and AI Overviews', intent: 'AEO / Long-Tail', deliverable: 'Transcript-backed pages + connected VideoObject JSON-LD markup' },
    ],
  },
  'content-creation': {
    industrySlugs: ['law-firms-legal-intake', 'home-care-senior-living', 'insurance-cpa-financial-advisors', 'funeral-homes-cremation'],
    showcaseSlugs: ['movers-to-trust', 'safebound-junk-removal', 'safebound-realty'],
    midVisualKey: 'visual-aeo-geo-chatgpt-citations',
    midVisualCaption: 'Zero-cliché, human-voiced hub-and-spoke authority guides and localized city pages satisfy Google Helpful Content standards and feed AI citation retrieval.',
    searchQueries: [
      { query: 'human-voice SEO content agency zero AI slop', intent: 'Commercial Core', deliverable: 'Original SME-reviewed guides with 0 banned clichés & verified facts' },
      { query: 'how to write 30+ unique local city SEO pages without duplicate penalties', intent: 'Low-KD Long-Tail', deliverable: '96%+ unique municipal research verified via 5-gram overlap QA' },
      { query: 'E-E-A-T authority content writing for YMYL medical and legal sites', intent: 'AEO / Long-Tail', deliverable: 'Author-attributed long-form articles + FAQPage & Speakable markup' },
    ],
  },
  'social-media-marketing': {
    industrySlugs: ['med-spa-aesthetics-dermatology', 'real-estate-commercial-hospitality', 'remodeling-impact-windows-pools', 'roofing-storm-restoration'],
    showcaseSlugs: ['diversified-roofing', 'safebound-realty', 'barba-shop'],
    midVisualKey: 'visual-home-trades-field-crews',
    midVisualCaption: 'API-driven multi-channel publishing across GBP, Instagram, Facebook, LinkedIn, TikTok, and YouTube Shorts pairs with <30s AI DM/form follow-up.',
    searchQueries: [
      { query: 'ROI-tracked social media management and Meta Ads for local businesses', intent: 'Commercial Core', deliverable: '8-channel publishing calendar + server-side Meta CAPI lead attribution' },
      { query: 'how to capture leads from Instagram DMs and Facebook ads automatically', intent: 'Low-KD Long-Tail', deliverable: 'Instant <30s AI DM qualification + CRM pipeline opportunity sync' },
      { query: 'vertical Reels and local retargeting ads NJ and South Florida', intent: 'Local Geo-Intent', deliverable: '4:5 and 9:16 local proof creatives backed by geo-targeted retargeting' },
    ],
  },
  'bilingual-hispanic-marketing': {
    industrySlugs: ['dental-orthodontics', 'law-firms-legal-intake', 'home-care-senior-living', 'medical-chiropractic-wellness'],
    showcaseSlugs: ['barba-shop', 'diversified-roofing', 'safebound-junk-removal'],
    midVisualKey: 'visual-medical-dental-clinic-intake',
    midVisualCaption: 'Culturally fluent English and Spanish local SEO, bilingual GBP funnels, and native ring-two Spanish AI Voice capture overlooked high-intent buyers across FL and NJ.',
    searchQueries: [
      { query: 'bilingual English Spanish digital marketing agency South Florida & NJ', intent: 'Commercial Core', deliverable: 'Native Spanish/English UX, local SEO & lower-CPC bilingual search ads' },
      { query: '24/7 bilingual Spanish AI voice receptionist for service companies', intent: 'Low-KD Long-Tail', deliverable: 'Fluent Spanish call answering, SMS text-back & calendar scheduling' },
      { query: 'how to capture Spanish-speaking local leads in Palm Beach and Central NJ', intent: 'Local Geo-Intent', deliverable: 'Bilingual FAQ schema, click-to-call flows & verified GBP attributes' },
    ],
  },
  'email-sms-retention': {
    industrySlugs: ['hvac-air-conditioning', 'remodeling-impact-windows-pools', 'med-spa-aesthetics-dermatology', 'fencing-screen-enclosures-gutters'],
    showcaseSlugs: ['safebound-realty', 'diversified-roofing', 'best-american-van-lines'],
    midVisualKey: 'visual-ai-voice-dispatch-24-7',
    midVisualCaption: 'A2P-compliant SMS quote follow-ups, seasonal maintenance reminders, and dormant CRM reactivation recover booked jobs from leads you already paid to acquire.',
    searchQueries: [
      { query: 'CRM database reactivation SMS and email automation agency', intent: 'Commercial Core', deliverable: 'A2P 10DLC compliant SMS + email sequences reviving unclosed estimates' },
      { query: 'automated open quote follow up system for contractors and clinics', intent: 'Low-KD Long-Tail', deliverable: 'Day 3, 7, 21 & 45 polite check-in flows synced directly to CRM stages' },
      { query: 'how to turn past seasonal customers into recurring bookings', intent: 'AEO / Long-Tail', deliverable: '90-day med-spa & spring/fall HVAC automated retention campaigns' },
    ],
  },
  'reputation-review-management': {
    industrySlugs: ['dental-orthodontics', 'funeral-homes-cremation', 'home-care-senior-living', 'appliance-repair-locksmith-restoration'],
    showcaseSlugs: ['barba-shop', 'diversified-roofing', 'aastro-roofing'],
    midVisualKey: 'visual-map-pack-25-mile-nj',
    midVisualCaption: 'Automated post-job 5-star Google review requests and town-tagged owner replies strengthen Map Pack prominence and AI recommendation trust continuously.',
    searchQueries: [
      { query: 'automated 5-star Google review generation for local businesses', intent: 'Commercial Core', deliverable: 'Post-job SMS/email review triggers + governed 4-5 star AI owner replies' },
      { query: 'how do Google review velocity and town keywords help Map Pack SEO', intent: 'AEO / Long-Tail', deliverable: 'Consistent weekly review cadence reinforcing city & service entities' },
      { query: 'local citation cleanup and reputation management NJ FL', intent: 'Local Geo-Intent', deliverable: '50-directory NAP hygiene across Bing Places, Apple Maps, Yelp & BBB' },
    ],
  },
  'google-lsa-management': {
    industrySlugs: ['roofing-storm-restoration', 'plumbing-drain-septic', 'garage-doors-gate-automation', 'appliance-repair-locksmith-restoration'],
    showcaseSlugs: ['diversified-roofing', 'aastro-roofing', 'best-american-van-lines'],
    midVisualKey: 'visual-ai-voice-dispatch-24-7',
    midVisualCaption: 'Google Guaranteed Local Services Ads reward fast call-answer responsiveness: pairing weekly spam-lead disputes with ring-two AI Voice protects top placement.',
    searchQueries: [
      { query: 'Google Local Services Ads LSA management agency contractors', intent: 'Commercial Core', deliverable: 'Google Guaranteed verification, ZIP bid controls & responsiveness QA' },
      { query: 'how to dispute junk Google LSA leads and recover ad budget', intent: 'Low-KD Long-Tail', deliverable: 'Weekly recorded-call auditing + structured spam/out-of-area credit disputes' },
      { query: 'why missed calls hurt Google Guaranteed LSA rankings', intent: 'AEO / Long-Tail', deliverable: 'Sub-2-ring 24/7 AI Voice pickup keeping LSA answer scores near 100%' },
    ],
  },
  'ai-omnichannel-inbox': {
    industrySlugs: ['med-spa-aesthetics-dermatology', 'water-fire-mold-restoration', 'tree-service-estate-landscaping', 'concrete-pavers-epoxy-flooring'],
    showcaseSlugs: ['diversified-roofing', 'safebound-realty', 'safebound-junk-removal'],
    midVisualKey: 'visual-ai-voice-dispatch-24-7',
    midVisualCaption: 'Answer website chat, SMS, Instagram DMs, Facebook Messenger, Google messages, and missed calls in under 30 seconds from one unified booking inbox.',
    searchQueries: [
      { query: 'unified AI inbox for SMS website chat Instagram and Facebook DMs', intent: 'Commercial Core', deliverable: '24/7 Conversation AI answering every messaging channel in <30 seconds' },
      { query: 'how to stop losing Instagram DM leads for local service businesses', intent: 'Low-KD Long-Tail', deliverable: 'Instant AI DM triage + real-time front-office email/SMS escalation alerts' },
      { query: 'GoHighLevel conversation AI setup and CRM pipeline routing', intent: 'High-Intent Buyer', deliverable: 'Direct API v2 contact upsert, opportunity creation & calendar sync' },
    ],
  },
  'ai-appointment-confirmation-no-show': {
    industrySlugs: ['dental-orthodontics', 'med-spa-aesthetics-dermatology', 'medical-chiropractic-wellness', 'roofing-storm-restoration'],
    showcaseSlugs: ['diversified-roofing', 'safebound-realty', 'barba-shop'],
    midVisualKey: 'visual-medical-dental-clinic-intake',
    midVisualCaption: 'Automated 24-hour and 2-hour bilingual voice and SMS confirmations with 1-tap rescheduling and waitlist backfill keep clinic chairs and estimator calendars full.',
    searchQueries: [
      { query: 'AI appointment confirmation and no-show reduction software', intent: 'Commercial Core', deliverable: 'Automated 24h & 2h bilingual voice/SMS confirmations + live reschedule' },
      { query: 'how to automatically backfill cancelled dental or estimator slots', intent: 'Low-KD Long-Tail', deliverable: 'Instant SMS waitlist broadcast claiming cancelled slots within minutes' },
      { query: 'reduce estimator and clinic appointment no shows NJ FL', intent: 'Local Geo-Intent', deliverable: 'Calendar-synced confirmations for medical practices and field trades' },
    ],
  },
  'crm-dispatch-ai-integrations': {
    industrySlugs: ['hvac-air-conditioning', 'plumbing-drain-septic', 'commercial-refrigeration-fire-security', 'moving-junk-removal-dumpsters'],
    showcaseSlugs: ['tech-service-today', 'safebound-realty', 'best-american-van-lines', 'diversified-roofing'],
    midVisualKey: 'visual-commercial-logistics-fleet-ops',
    midVisualCaption: 'Direct API bridges connect websites, AI receptionists, and ad attribution straight into GoHighLevel, ServiceTitan, Jobber, Granot, Form Simplicity, and QuickBooks.',
    searchQueries: [
      { query: 'field service CRM and AI voice API integration engineering', intent: 'Commercial Core', deliverable: 'Direct Node.js, n8n & GoHighLevel API v2 bridges with sub-2s delivery' },
      { query: 'connect website quote forms directly to Granot ServiceTitan or GHL', intent: 'Low-KD Long-Tail', deliverable: 'Server-side lead upsert, UTM/gclid attribution & anti-spam validation' },
      { query: 'replace brittle Zapier webhooks with reliable CRM API bridges', intent: 'AEO / Technical', deliverable: 'Monitored production endpoints with daily automated health checks' },
    ],
  },
  'geo-exif-gbp-velocity': {
    industrySlugs: ['roofing-storm-restoration', 'pest-control-wildlife', 'concrete-pavers-epoxy-flooring', 'tree-service-estate-landscaping'],
    showcaseSlugs: ['diversified-roofing', 'safebound-junk-removal', 'palm-beach-truck-scale', 'aastro-roofing'],
    midVisualKey: 'visual-map-pack-25-mile-nj',
    midVisualCaption: 'Binary EXIF GPS coordinates, XMP/IPTC metadata, cleaned GBP service catalogs, and weekly job-site photo velocity reinforce hyper-local Map Pack relevance.',
    searchQueries: [
      { query: 'Google Business Profile optimization and geo-EXIF photo velocity', intent: 'Commercial Core', deliverable: 'Cleaned GBP services/products, 20-area sync & 3-layer EXIF/GPS media' },
      { query: 'how to clean broken services and optimize Google Maps for contractors', intent: 'Low-KD Long-Tail', deliverable: 'Verified GBP overhaul mirroring Diversified Roofing (385 live geo photos)' },
      { query: 'does EXIF GPS metadata and image sitemap help local SEO', intent: 'AEO / Long-Tail', deliverable: 'Binary EXIF + XMP/IPTC + ImageObject JSON-LD + XML image sitemaps' },
    ],
  },
  'ai-call-scoring-sales-coaching': {
    industrySlugs: ['law-firms-legal-intake', 'roofing-storm-restoration', 'appliance-repair-locksmith-restoration', 'water-fire-mold-restoration'],
    showcaseSlugs: ['diversified-roofing', 'best-american-van-lines', 'aastro-roofing'],
    midVisualKey: 'visual-legal-financial-advisory-office',
    midVisualCaption: 'Automated call transcription, 5-point front-desk booking scorecards, and same-day unbooked hot-lead alerts stop paid calls from dying on your front desk.',
    searchQueries: [
      { query: 'AI call scoring and front-desk booking analytics for service companies', intent: 'Commercial Core', deliverable: 'Automated call transcription, 5-point scorecards & weekly owner digests' },
      { query: 'how to recover unbooked high-intent phone leads the same day', intent: 'Low-KD Long-Tail', deliverable: 'Instant manager alerts whenever a qualified caller hangs up unbooked' },
      { query: 'law firm and home service intake conversion coaching telemetry', intent: 'High-Intent Buyer', deliverable: 'Closed-loop call grading tied directly to Google Ads & LSA ROI' },
    ],
  },
}

export function getServiceInterlinks(slug: string): ServiceInterlinkConfig {
  return serviceInterlinks[slug] || serviceInterlinks['digital-marketing']
}

export function getBlogEnhancement(slug: string, serviceSlug: string): EditorialVisualEnhancement {
  const s = serviceInterlinks[serviceSlug]
  if (slug.includes('bing') || slug.includes('lead-gen') || slug.includes('metrics')) {
    return {
      midVisualKey: 'visual-nextjs-speed-architecture',
      midVisualCaption: 'Closed-loop GA4, Microsoft Advertising UET, and CallRail attribution turn marketing analytics into clear Cost Per Acquisition decisions.',
      industrySlugs: ['roofing-storm-restoration', 'moving-junk-removal-dumpsters', 'real-estate-commercial-hospitality'],
      showcaseSlugs: ['big-apple-shopping-bazaar', 'best-american-van-lines', 'diversified-roofing'],
    }
  }
  if (slug === '2026-nj-south-florida-local-service-ai-readiness-audit') {
    return {
      midVisualKey: 'visual-nextjs-speed-architecture',
      midVisualCaption:
        'Live crawl telemetry across 100 real NJ and South Florida service sites shows 81.4% fail a 10% Text-to-HTML floor while sub-second Next.js eliminates markup bloat.',
      industrySlugs: ['hvac-air-conditioning', 'law-firms-legal-intake', 'dental-orthodontics'],
      showcaseSlugs: ['diversified-roofing', 'safebound-junk-removal', 'movers-to-trust'],
    }
  }
  if (slug === 'aeo-geo-local-service-businesses-dual-leak-playbook') {
    return {
      midVisualKey: 'visual-ai-voice-dispatch-24-7',
      midVisualCaption:
        'Pairing sub-second AEO/GEO entity architecture with ring-two 24/7 bilingual AI voice closes both upstream AI search invisibility and downstream missed-call revenue leaks.',
      industrySlugs: ['roofing-storm-restoration', 'hvac-air-conditioning', 'plumbing-drain-septic'],
      showcaseSlugs: ['diversified-roofing', 'aastro-roofing', 'movers-to-trust'],
    }
  }
  if (slug.includes('chatgpt') || slug.includes('llms-txt') || slug.includes('press-release') || slug.includes('backlinks')) {
    return {
      midVisualKey: 'visual-aeo-geo-chatgpt-citations',
      midVisualCaption: 'Connected Schema.org @graph markup, 100%-parity llms.txt feeds, and earned third-party citations earn named brand recommendations in AI search.',
      industrySlugs: ['law-firms-legal-intake', 'insurance-cpa-financial-advisors', 'dental-orthodontics'],
      showcaseSlugs: ['movers-to-trust', 'palm-beach-truck-scale', 'safebound-realty'],
    }
  }
  if (slug.includes('missed-calls') || slug.includes('bilingual') || slug.includes('spanish') || slug.includes('ai-employees')) {
    return {
      midVisualKey: 'visual-ai-voice-dispatch-24-7',
      midVisualCaption: 'Sub-2-ring bilingual AI Voice answering and <60s missed-call SMS text-back plug the #1 revenue leak costing local trades and clinics thousands every month.',
      industrySlugs: ['hvac-air-conditioning', 'plumbing-drain-septic', 'dental-orthodontics'],
      showcaseSlugs: ['diversified-roofing', 'barba-shop', 'safebound-realty'],
    }
  }
  if (slug.includes('map-pack') || slug.includes('gbp') || slug.includes('google-business')) {
    return {
      midVisualKey: 'visual-map-pack-25-mile-nj',
      midVisualCaption: 'Verified GBP categories, 25-mile town hubs, geo-EXIF photography, and steady 5-star review velocity break local businesses out of 2-mile map ceilings.',
      industrySlugs: ['roofing-storm-restoration', 'moving-junk-removal-dumpsters', 'pest-control-wildlife'],
      showcaseSlugs: ['diversified-roofing', 'safebound-junk-removal', 'palm-beach-truck-scale'],
    }
  }
  return {
    midVisualKey: s?.midVisualKey || 'visual-nextjs-speed-architecture',
    midVisualCaption:
      s?.midVisualCaption ||
      'Clean Next.js engineering, connected JSON-LD schema, and disciplined conversion tracking deliver durable organic and AI search growth.',
    industrySlugs: s?.industrySlugs.slice(0, 3) || ['roofing-storm-restoration', 'hvac-air-conditioning', 'real-estate-commercial-hospitality'],
    showcaseSlugs: s?.showcaseSlugs.slice(0, 2) || ['safebound-realty', 'diversified-roofing'],
  }
}

export function getDiyEnhancement(slug: string): EditorialVisualEnhancement {
  const map: Record<string, EditorialVisualEnhancement> = {
    'claim-google-map': {
      midVisualKey: 'visual-map-pack-25-mile-nj',
      midVisualCaption: 'Proper GBP verification, exact NAP parity, and service-area setup establish the geographic foundation for 25-mile Google Map Pack visibility.',
      industrySlugs: ['roofing-storm-restoration', 'plumbing-drain-septic', 'appliance-repair-locksmith-restoration'],
      showcaseSlugs: ['palm-beach-truck-scale', 'diversified-roofing'],
    },
    'clean-phone-number': {
      midVisualKey: 'visual-ai-voice-dispatch-24-7',
      midVisualCaption: 'STIR/SHAKEN carrier registration and clean CallRail dynamic number insertion prevent Spam Likely blocks while keeping Google Maps NAP untouched.',
      industrySlugs: ['hvac-air-conditioning', 'water-fire-mold-restoration', 'garage-doors-gate-automation'],
      showcaseSlugs: ['best-american-van-lines', 'diversified-roofing'],
    },
    'image-optimization': {
      midVisualKey: 'visual-home-trades-field-crews',
      midVisualCaption: 'Compressing photos to 3-tier WebP and embedding binary EXIF GPS + XMP/IPTC metadata speeds up mobile LCP while reinforcing city-level relevance.',
      industrySlugs: ['remodeling-impact-windows-pools', 'concrete-pavers-epoxy-flooring', 'tree-service-estate-landscaping'],
      showcaseSlugs: ['safebound-junk-removal', 'diversified-roofing'],
    },
    'keyword-research': {
      midVisualKey: 'visual-aeo-geo-chatgpt-citations',
      midVisualCaption: 'Mapping commercial head terms, low-competition long-tail modifiers, and conversational ChatGPT questions focuses effort strictly on buyer intent.',
      industrySlugs: ['law-firms-legal-intake', 'dental-orthodontics', 'moving-junk-removal-dumpsters'],
      showcaseSlugs: ['movers-to-trust', 'safebound-junk-removal'],
    },
    'lead-generation': {
      midVisualKey: 'visual-commercial-logistics-fleet-ops',
      midVisualCaption: 'Clean SPF/DKIM/DMARC authentication, verified decision-maker targeting, and strict QA replace low-intent scraped lists with real sales conversations.',
      industrySlugs: ['commercial-refrigeration-fire-security', 'insurance-cpa-financial-advisors', 'real-estate-commercial-hospitality'],
      showcaseSlugs: ['tech-service-today', 'safebound-realty'],
    },
    'local-ads-video': {
      midVisualKey: 'visual-home-trades-field-crews',
      midVisualCaption: 'Google Guaranteed Local Services Ads paired with direct-response commercial video proof capture urgent pay-per-lead calls without wasted clicks.',
      industrySlugs: ['roofing-storm-restoration', 'garage-doors-gate-automation', 'pest-control-wildlife'],
      showcaseSlugs: ['diversified-roofing', 'aastro-roofing'],
    },
    'local-seo': {
      midVisualKey: 'visual-map-pack-25-mile-nj',
      midVisualCaption: 'Clean Tier-1 citations across Bing Places, Apple Maps, Yelp, and BBB feed both Google Map Pack authority and ChatGPT Search entity verification.',
      industrySlugs: ['moving-junk-removal-dumpsters', 'funeral-homes-cremation', 'fencing-screen-enclosures-gutters'],
      showcaseSlugs: ['palm-beach-truck-scale', 'barba-shop'],
    },
    'on-page': {
      midVisualKey: 'visual-nextjs-speed-architecture',
      midVisualCaption: 'Single H1 hierarchy, unique 30-65 char titles, >=11% Text-to-HTML ratios, and connected JSON-LD @graph schemas pass Semrush and Ahrefs at 100/100.',
      industrySlugs: ['electrical-generators-solar', 'medical-chiropractic-wellness', 'med-spa-aesthetics-dermatology'],
      showcaseSlugs: ['safebound-junk-removal', 'movers-to-trust'],
    },
    'write-press-release': {
      midVisualKey: 'visual-legal-financial-advisory-office',
      midVisualCaption: 'Inverted-pyramid AP-style formatting and genuine local milestones pass editorial wire screening and earn lasting brand entity citations.',
      industrySlugs: ['law-firms-legal-intake', 'real-estate-commercial-hospitality', 'home-care-senior-living'],
      showcaseSlugs: ['safebound-realty', 'movers-to-trust'],
    },
  }
  return map[slug] || map['on-page']
}
