export type DiyTrackId =
  | 'foundation'
  | 'local-maps'
  | 'ai-search'
  | 'phone-leads'
  | 'ads-tracking'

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
]

export const BLOG_DIY_META: Record<string, BlogDiyMeta> = {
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
