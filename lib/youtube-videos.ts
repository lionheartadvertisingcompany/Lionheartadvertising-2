import { SITE_URL } from '@/lib/seo'

export interface PublishedYouTubeVideo {
  day: number
  youtubeId: string
  title: string
  schemaName: string
  description: string
  thumbnailPath: string
  thumbnailAlt: string
  uploadDate: string
  duration: string
  durationLabel: string
  format: 'short' | 'widescreen'
  takeaways: string[]
}

const DAY_01_MISSED_CALLS: PublishedYouTubeVideo = {
  day: 1,
  youtubeId: '77XE0ww1JeE',
  title: 'Why Missed Calls Cost Local Businesses $100K+ a Year (And the 24/7 AI Fix)',
  schemaName: 'Why Missed Calls Cost Small Businesses $100K/Yr (AI Fix)',
  description:
    'See why unanswered job-site and after-hours calls quietly cost contractors, clinics, and local firms $100,000+ annually, and how a 24/7 bilingual AI voice receptionist plus under-60-second missed-call SMS text-back captures those bookings from $499/month.',
  thumbnailPath: '/images/youtube/day-01-missed-calls-100k-ai-voice-thumb.jpg',
  thumbnailAlt:
    'Video thumbnail showing 24/7 AI voice missed-call lead rescue walkthrough by Lion Heart Advertising',
  uploadDate: '2026-12-10T14:30:00-05:00',
  duration: 'PT49S',
  durationLabel: '0:49',
  format: 'short',
  takeaways: [
    '85% of first-time callers who hit voicemail dial the next Google Maps listing instead of leaving a message.',
    'Conditional call forwarding keeps your existing 732 or 561 phone number while catching busy and after-hours rings.',
    'Bilingual English and Spanish answering plus under-60-second SMS confirmation goes live in 5 business days.',
  ],
}

const DAY_02_CHATGPT_AEO: PublishedYouTubeVideo = {
  day: 2,
  youtubeId: 'bVSqmBoErL0',
  title: 'How to Rank in ChatGPT, Perplexity & Google AI Overviews in 2026',
  schemaName: 'How to Rank in ChatGPT, Perplexity & Google AI Overviews (2026)',
  description:
    'Walk through the four concrete technical signals that get local service businesses cited by ChatGPT Search, Perplexity, Gemini, and Google AI Overviews: connected JSON-LD entity graphs, root llms.txt documentation, fast server-rendered HTML, and verified sameAs citations.',
  thumbnailPath: '/images/youtube/day-02-rank-in-chatgpt-ai-overviews-thumb.jpg',
  thumbnailAlt:
    'Video thumbnail for ranking local businesses inside ChatGPT, Perplexity, and Google AI Overviews',
  uploadDate: '2026-12-11T14:30:00-05:00',
  duration: 'PT52S',
  durationLabel: '0:52',
  format: 'short',
  takeaways: [
    'Connect LocalBusiness, Service, GeoCircle, and FAQPage nodes inside one unified JSON-LD @graph.',
    'Publish a plain-text /llms.txt directory synced 100% with your live sitemap URLs.',
    'Place a direct 40 to 60 word answer block near the top of every core service and guide page.',
  ],
}

const DAY_03_NEXTJS_VS_WP: PublishedYouTubeVideo = {
  day: 3,
  youtubeId: 'Efc4OXSV5Uc',
  title: 'Next.js vs. WordPress for SEO & Mobile Core Web Vitals in 2026',
  schemaName: 'Next.js vs WordPress for SEO in 2026 (Core Web Vitals Test)',
  description:
    'Compare bloated WordPress page-builder themes against server-rendered Next.js builds across Mobile Core Web Vitals, text-to-HTML ratio, plugin security exposure, and AI crawler readability for local businesses.',
  thumbnailPath: '/images/youtube/day-03-nextjs-vs-wordpress-seo-speed-thumb.jpg',
  thumbnailAlt:
    'Video thumbnail comparing Next.js speed and Core Web Vitals against bloated WordPress builders',
  uploadDate: '2026-12-12T13:30:00-05:00',
  duration: 'PT45S',
  durationLabel: '0:45',
  format: 'short',
  takeaways: [
    'Heavy WordPress themes regularly ship sub-5% text-to-HTML ratios and slow mobile Largest Contentful Paint.',
    'Static and server-rendered Next.js eliminates plugin patch cycles while hitting 95 to 100 mobile speed scores.',
    'Clean semantic HTML5 improves both Google organic rankings and AI citation extraction.',
  ],
}

const DAY_04_MAP_PACK_20MI: PublishedYouTubeVideo = {
  day: 4,
  youtubeId: '4H5vC8GQP5c',
  title: 'How to Expand Your Google Map Pack Radius to 20 Miles',
  schemaName: 'How to Expand Your Google Map Pack Radius to 20 Miles (Local SEO)',
  description:
    'Learn why local Google Business Profile rankings drop off three miles from your street address and how GeoCircle schema, GBP Products, consistent review velocity, and real hyper-local town pages expand your Map Pack footprint across a 20-mile radius.',
  thumbnailPath: '/images/youtube/day-04-20-mile-google-map-pack-seo-thumb.jpg',
  thumbnailAlt:
    'Video thumbnail explaining 20-mile Google Map Pack expansion for NJ and FL local businesses',
  uploadDate: '2026-12-13T13:30:00-05:00',
  duration: 'PT50S',
  durationLabel: '0:50',
  format: 'short',
  takeaways: [
    'Fill out GBP Services, Products, and weekly local photo updates to expand proximity reach.',
    'Pair GeoCircle JSON-LD coordinates with honest town pages written around real local corridors.',
    'Keep steady monthly Google review velocity mentioning both the service performed and the city.',
  ],
}

const DAY_05_MISSED_CALL_SMS: PublishedYouTubeVideo = {
  day: 5,
  youtubeId: 'auGlB-cGUOM',
  title: '60-Second Missed-Call Text-Back & Bilingual AI Receptionist',
  schemaName: '60-Second Missed-Call Text-Back & Bilingual AI Receptionist',
  description:
    'Watch how combining 24/7 bilingual English and Spanish AI voice answering with instant under-60-second missed-call SMS text-back stops local buyers from dialing the next competitor on Google Maps.',
  thumbnailPath: '/images/youtube/day-05-60-second-missed-call-text-back-thumb.jpg',
  thumbnailAlt:
    'Video thumbnail showing 60-second missed-call SMS rescue and bilingual AI receptionist speed-to-lead',
  uploadDate: '2026-12-14T14:30:00-05:00',
  duration: 'PT42S',
  durationLabel: '0:42',
  format: 'short',
  takeaways: [
    'The first company to reply wins more than 70% of urgent home-service and clinic inquiries.',
    'Automatic English and Spanish detection handles callers naturally without clunky phone-tree menus.',
    'Instant SMS follow-up lets customers text photos of the job and pick an appointment window right away.',
  ],
}

const DAY_06_LLMS_SCHEMA: PublishedYouTubeVideo = {
  day: 6,
  youtubeId: 'NCQgabrzKT0',
  title: 'llms.txt & Connected JSON-LD Schema: Technical AIO Blueprint',
  schemaName: 'llms.txt & JSON-LD Schema: Get Cited by ChatGPT & AI Search',
  description:
    'Step-by-step walkthrough of how a root /llms.txt index and connected Schema.org JSON-LD @graph markup give ChatGPT, Perplexity, Gemini, and Google AI Overviews verified business ground truth they can cite accurately.',
  thumbnailPath: '/images/youtube/day-06-llms-txt-json-ld-schema-blueprint-thumb.jpg',
  thumbnailAlt:
    'Video thumbnail covering /llms.txt and connected Schema.org JSON-LD @graph markup for local SEO',
  uploadDate: '2026-12-15T14:30:00-05:00',
  duration: 'PT46S',
  durationLabel: '0:46',
  format: 'short',
  takeaways: [
    'Use /llms.txt to summarize verified addresses, pricing, offers, and canonical links for AI crawlers.',
    'Link every WebPage, Service, ImageObject, and FAQPage back to one persistent Organization @id.',
    'Match NAP details identically across your schema sameAs links, Google Business Profile, and Bing Places.',
  ],
}

const DAY_07_NO_5K_RETAINERS: PublishedYouTubeVideo = {
  day: 7,
  youtubeId: 'IHH-7ANpCRw',
  title: 'Why $5,000/Month Lock-In Marketing Agency Retainers Are Dying',
  schemaName: 'Why $5,000/Mo Marketing Agency Retainers Are Dying in 2026',
  description:
    'After 17+ years running direct-response and SEO campaigns from Atlantic Highlands, NJ and Delray Beach, FL, Lion Heart Advertising explains how automating routine technical work makes month-to-month SEO, AEO, GEO, and 24/7 AI Voice viable from $499 to $995/month with 100% client ownership.',
  thumbnailPath: '/images/youtube/day-07-why-5000-agency-retainers-are-dead-thumb.jpg',
  thumbnailAlt:
    'Video thumbnail comparing transparent $499 to $995/month Lion Heart plans against $5,000 agency retainers',
  uploadDate: '2026-12-16T14:30:00-05:00',
  duration: 'PT48S',
  durationLabel: '0:48',
  format: 'short',
  takeaways: [
    'Legacy $5,000/month retainers bill heavily for manual WordPress maintenance and vanity PDF slide decks.',
    'Automating technical SEO, schema, and call capture lets budgets fund real booked jobs instead of overhead.',
    'Every client retains 100% ownership of their domain, code repository, ad accounts, and CRM data.',
  ],
}

const DAY_08_LEAD_GEN_STACK: PublishedYouTubeVideo = {
  day: 8,
  youtubeId: 'TRuIgf9kJmc',
  title: 'What Is Lead Generation? Complete 2026 Local & B2B Blueprint',
  schemaName: 'What Is Lead Generation? Complete 2026 Local & B2B Blueprint',
  description:
    'Watch our widescreen breakdown of the owned 2026 local and B2B lead generation stack—comparing Google Map Pack SEO, ChatGPT AEO/GEO, Google LSA, Microsoft Bing Ads, and 24/7 AI call capture so you stop buying shared directory leads.',
  thumbnailPath: '/images/youtube/day-08-2026-lead-generation-stack-thumb.jpg',
  thumbnailAlt:
    'Widescreen video thumbnail for the 2026 local and B2B owned lead generation blueprint',
  uploadDate: '2026-12-17T14:30:00-05:00',
  duration: 'PT53S',
  durationLabel: '0:53',
  format: 'widescreen',
  takeaways: [
    'Shared directory leads force five contractors to race to the bottom on price for the exact same buyer.',
    'Owned search assets (Map Pack + ChatGPT GEO + fast landing pages) compound lead flow month after month.',
    'Pairing search demand with 24/7 AI voice capture stops paid clicks from leaking into after-hours voicemail.',
  ],
}

const DAY_09_BING_ADS_2026: PublishedYouTubeVideo = {
  day: 9,
  youtubeId: 'wkbnyTrgK1w',
  title: 'Bing Ads vs. Google Ads in 2026: 30–45% Lower CPCs & ChatGPT Synergy',
  schemaName: 'Bing Ads vs Google Ads in 2026: 40% Cheaper Clicks + ChatGPT?',
  description:
    'Live screen walkthrough comparing Google Ads CPC inflation against Microsoft Advertising, where local service and B2B buyers regularly cost 30 to 45% less per click with native LinkedIn profile targeting plus Copilot and ChatGPT Search reach.',
  thumbnailPath: '/images/youtube/day-09-bing-ads-vs-google-ads-2026-thumb.jpg',
  thumbnailAlt:
    'Video thumbnail comparing Microsoft Bing Ads lower CPCs and LinkedIn targeting against Google Ads',
  uploadDate: '2026-12-18T14:30:00-05:00',
  duration: 'PT49S',
  durationLabel: '0:49',
  format: 'short',
  takeaways: [
    'Lower advertiser crowding on Bing delivers 30 to 45% lower Cost Per Click across home services, legal, and B2B.',
    'Microsoft Advertising reaches affluent desktop buyers across Bing, Yahoo, DuckDuckGo, and Microsoft Copilot.',
    'Native LinkedIn job-title, company, and industry bid modifiers filter out low-intent clicks cleanly.',
  ],
}

const DAY_10_MOBILE_UX: PublishedYouTubeVideo = {
  day: 10,
  youtubeId: 'JUik-eOIuGw',
  title: 'Mobile-First Local Service Landing Page UX Checklist That Doubles Leads',
  schemaName: 'Local Service Landing Page UX Checklist That Doubles Leads',
  description:
    'Mobile screen walkthrough showing why over 75% of local buyers evaluate your company on a smartphone—and how above-the-fold service clarity, sticky thumb-zone call bars, verified proof, and sub-2-second loads lift conversion from 2.5% to 5%.',
  thumbnailPath: '/images/youtube/day-10-mobile-landing-page-ux-checklist-thumb.jpg',
  thumbnailAlt:
    'Video thumbnail for mobile-first local service landing page UX and conversion rate optimization checklist',
  uploadDate: '2026-12-19T13:30:00-05:00',
  duration: 'PT47S',
  durationLabel: '0:47',
  format: 'short',
  takeaways: [
    'Lifting mobile conversion rate from 2.5% to 5% doubles booked inquiries without adding a dollar of ad spend.',
    'Keep service scope, territory, primary CTA, and click-to-call visible inside the first smartphone viewport.',
    'Use 44px+ tap targets, 16px+ form fields to stop iOS auto-zoom, and sticky thumb-zone call access during scroll.',
  ],
}

const DAY_11_DIGITAL_PR: PublishedYouTubeVideo = {
  day: 11,
  youtubeId: 'J4o4CrO7gyI',
  title: 'Digital PR Backlinks vs. Spammy Link Packages: What Passes Google & Ahrefs',
  schemaName: 'Digital PR Backlinks vs Spammy Link Packages (What Passes Google)',
  description:
    'Side-by-side authority breakdown explaining why 500 cheap backlink-package spam links trigger Google SpamBrain filters while five earned editorial mentions from real local news outlets, chambers, and trade publications compound Google and ChatGPT trust for years.',
  thumbnailPath: '/images/youtube/day-11-digital-pr-vs-spammy-backlinks-thumb.jpg',
  thumbnailAlt:
    'Video thumbnail comparing earned white-hat Digital PR backlinks against spammy link packages',
  uploadDate: '2026-12-20T13:30:00-05:00',
  duration: 'PT45S',
  durationLabel: '0:45',
  format: 'short',
  takeaways: [
    'Google SpamBrain and modern link audits ignore or devalue paid link farms, PBNs, and recycled guest-post blasts.',
    'Five earned citations from real local newspapers, trade journals, and community organizations outlast 500 spam links.',
    'Corroborated third-party press mentions directly strengthen Knowledge Graph and ChatGPT brand recommendations.',
  ],
}

const DAY_12_VIDEO_SEO: PublishedYouTubeVideo = {
  day: 12,
  youtubeId: 'bvgBj1raa0Y',
  title: 'YouTube Video SEO & VideoObject Schema: Rank Business Videos on Google',
  schemaName: 'YouTube Video SEO & VideoObject Schema: Rank Videos on Google',
  description:
    'Walk through the five Video SEO switches that stop commercial videos from stalling at 40 views: buyer-question titles, timestamped chapters, transcripts, connected VideoObject JSON-LD schema, and Core Web Vitals-safe click-to-load embeds.',
  thumbnailPath: '/images/youtube/day-12-youtube-video-seo-videoobject-schema-thumb.jpg',
  thumbnailAlt:
    'Video thumbnail explaining YouTube Video SEO, VideoObject JSON-LD schema, and lazy facade embeds',
  uploadDate: '2026-12-21T14:30:00-05:00',
  duration: 'PT51S',
  durationLabel: '0:51',
  format: 'short',
  takeaways: [
    'Front-load real buyer search questions in titles and filenames instead of raw camera file names.',
    'Connect VideoObject JSON-LD with exact uploadDate, duration, thumbnailUrl, and publisher @id on the matching webpage.',
    'Load a static 1280x720 thumbnail facade first and mount the YouTube iframe only on click so mobile speed stays near 100.',
  ],
}

const COMMERCIAL_VIDEO_REEL: PublishedYouTubeVideo = {
  day: 8,
  youtubeId: 'llfQyRgEDO4',
  title: 'Direct-Response Commercial Video Ad Sample (3-Second Hook & Burned Captions)',
  schemaName: 'Stop Buying Shared Leads: The 2026 Owned Lead Gen Stack',
  description:
    'Watch a real full-motion commercial Short produced by Lion Heart Advertising using our 4-beat direct-response structure: a 3-second local pain hook, visual motion proof, clear pricing contrast, mobile-safe burned captions, and broadcast -14 LUFS audio.',
  thumbnailPath: '/images/youtube/day-08-2026-lead-generation-stack-thumb.jpg',
  thumbnailAlt:
    'Video thumbnail showcasing Lion Heart Advertising direct-response commercial video production',
  uploadDate: '2026-12-10T19:00:00-05:00',
  duration: 'PT53S',
  durationLabel: '0:53',
  format: 'short',
  takeaways: [
    'Opens with a sharp 3-second business pain hook instead of a slow animated logo intro.',
    'Combines rapid 2 to 4 second visual cuts, mobile-safe burned captions, and broadcast -14 LUFS sound.',
    'Engineered for YouTube Shorts, Meta Reels, LinkedIn Video, and on-site VideoObject SEO embeds.',
  ],
}

/**
 * Central registry mapping canonical site routes to live published YouTube videos.
 * As Days 10–30 publish automatically via Zapier, add each live YouTube ID here to
 * activate lazy facade playback and connected VideoObject JSON-LD automatically.
 */
export const YOUTUBE_VIDEOS_BY_ROUTE: Record<string, PublishedYouTubeVideo> = {
  '/blog/why-missed-calls-cost-local-businesses-thousands-ai-voice-fix': DAY_01_MISSED_CALLS,
  '/blog/how-to-rank-in-chatgpt-perplexity-google-ai-overviews': DAY_02_CHATGPT_AEO,
  '/blog/nextjs-vs-wordpress-core-web-vitals-text-to-html-ratio': DAY_03_NEXTJS_VS_WP,
  '/blog/local-seo-google-map-pack-20-mile-radius-monmouth-county': DAY_04_MAP_PACK_20MI,
  '/blog/bilingual-ai-receptionist-60-second-missed-call-text-back': DAY_05_MISSED_CALL_SMS,
  '/blog/llms-txt-schema-markup-guide-for-local-businesses': DAY_06_LLMS_SCHEMA,
  '/blog/what-is-lead-generation-comprehensive-guide': DAY_08_LEAD_GEN_STACK,
  '/blog/benefits-of-bing-ads-microsoft-advertising-guide': DAY_09_BING_ADS_2026,
  '/blog/high-converting-local-service-landing-page-ux-checklist': DAY_10_MOBILE_UX,
  '/blog/earned-backlinks-digital-pr-vs-spammy-link-building': DAY_11_DIGITAL_PR,
  '/blog/video-seo-youtube-schema-local-business-lead-generation': DAY_12_VIDEO_SEO,
  '/about': DAY_07_NO_5K_RETAINERS,
  '/services/ai-voice-receptionist': DAY_01_MISSED_CALLS,
  '/demos/ai-voice': DAY_01_MISSED_CALLS,
  '/services/aeo-geo-ai-search': DAY_02_CHATGPT_AEO,
  '/services/web-development': DAY_10_MOBILE_UX,
  '/services/public-relations': DAY_11_DIGITAL_PR,
  '/services/video-production': COMMERCIAL_VIDEO_REEL,
}

export function getYouTubeVideoForRoute(routePath: string): PublishedYouTubeVideo | null {
  return YOUTUBE_VIDEOS_BY_ROUTE[routePath] ?? null
}

export function buildVideoObjectSchema(video: PublishedYouTubeVideo, pageUrl: string) {
  return {
    '@type': 'VideoObject',
    '@id': `${pageUrl}#video`,
    name: video.schemaName,
    description: video.description,
    thumbnailUrl: [
      `${SITE_URL}${video.thumbnailPath}`,
      `https://i.ytimg.com/vi/${video.youtubeId}/maxresdefault.jpg`,
    ],
    uploadDate: video.uploadDate,
    duration: video.duration,
    contentUrl: `https://www.youtube.com/watch?v=${video.youtubeId}`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${video.youtubeId}`,
    inLanguage: 'en-US',
    isFamilyFriendly: true,
    publisher: { '@id': `${SITE_URL}/#agency` },
  }
}
