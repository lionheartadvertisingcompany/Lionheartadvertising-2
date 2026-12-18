/**
 * Central configuration for Lion Heart Advertising Search Ops
 * (SEO, AIO, AEO, GEO + Automated Google Search Console & Bing Webmaster Management)
 */
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export const SEARCH_OPS_DIR = __dirname
export const REPO_ROOT = path.resolve(__dirname, '..')
export const REPORTS_DIR = path.join(SEARCH_OPS_DIR, 'reports')
export const STATE_DIR = path.join(SEARCH_OPS_DIR, 'state')
export const CREDENTIALS_DIR = path.join(SEARCH_OPS_DIR, 'credentials')

export const SITE_CONFIG = {
  brandName: 'Lion Heart Advertising',
  host: 'lionheartadvertising.com',
  siteUrl: 'https://lionheartadvertising.com',
  sitemapUrl: 'https://lionheartadvertising.com/sitemap.xml',
  robotsUrl: 'https://lionheartadvertising.com/robots.txt',
  llmsUrl: 'https://lionheartadvertising.com/llms.txt',
  llmsFullUrl: 'https://lionheartadvertising.com/llms-full.txt',

  // Existing verification artifacts detected in /public
  gscVerificationFile: 'googlec71c18c0775a0a3b.html',
  defaultIndexNowKey: '7c8f4a9e2b1d4c6fa8e3b9d01f5e7a2c',

  // Authoritative Entity & GEO Ground Truth (used for NAP & AEO/GEO consistency audits)
  entity: {
    legalName: 'Lion Heart Advertising',
    foundingDate: '2009-07-18',
    phoneDisplay: '(732) 757-4841',
    phoneDigits: '7327574841',
    hqStreet: '66 West Washington Ave',
    hqCity: 'Atlantic Highlands',
    hqState: 'NJ',
    hqZip: '07716',
    hqLat: 40.4079,
    hqLng: -74.0343,
    flHubStreet: '2235 Spring Harbor Drive',
    flHubCity: 'Delray Beach',
    flHubState: 'FL',
    flHubZip: '33445',
    flHubLat: 26.4465,
    flHubLng: -80.0956,
    gbpCidUrl: 'https://www.google.com/maps?cid=16598263531711260387',
    facebookUrl: 'https://www.facebook.com/profile.php?id=61582604911477',
    socialProfiles: [
      'https://www.linkedin.com/company/lion-heart-advertising',
      'https://www.youtube.com/@LionHeartAdvertising',
      'https://www.facebook.com/profile.php?id=61582604911477',
      'https://bsky.app/profile/lionheartadvertisi.bsky.social',
      'https://www.reddit.com/user/No_Bumblebee8492/',
      'https://www.tumblr.com/lionheartadvertising',
      'https://lionheartadvertising.blogspot.com/',
    ],
    targetGeoTowns: [
      'Atlantic Highlands',
      'Highlands',
      'Middletown',
      'Rumson',
      'Fair Haven',
      'Red Bank',
      'Sea Bright',
      'Monmouth Beach',
      'Holmdel',
      'Hazlet',
      'Shrewsbury',
      'Eatontown',
      'Tinton Falls',
      'Long Branch',
      'Keyport',
      'Aberdeen',
      'Matawan',
      'Colts Neck',
      'Marlboro',
      'Asbury Park',
      'Ocean Township',
      'Freehold',
      'Belmar',
      'Wall Township',
      'Manasquan',
      'Howell',
      'Old Bridge',
      'Sayreville',
      'Woodbridge',
      'Edison',
      'East Brunswick',
      'New Brunswick',
      'Point Pleasant',
      'Brick',
      'Staten Island',
      'Delray Beach',
      'Highland Beach',
      'Gulf Stream',
      'Boynton Beach',
      'Boca Raton',
      'Ocean Ridge',
      'Manalapan',
      'Lantana',
      'Deerfield Beach',
      'Lighthouse Point',
      'Lake Worth Beach',
      'Greenacres',
      'Parkland',
      'Coral Springs',
      'Wellington',
      'Royal Palm Beach',
      'Pompano Beach',
      'Coconut Creek',
      'West Palm Beach',
      'Palm Beach',
    ],
  },

  // Priority money & authority pages inspected first in CWV / GSC URL Inspection
  priorityPaths: [
    '/',
    '/services',
    '/services/aeo-geo-ai-search',
    '/services/ai-voice-receptionist',
    '/services/google-lsa-management',
    '/services/ai-omnichannel-inbox',
    '/demos/ai-voice',
    '/tools/seo-vs-ppc-roi-calculator',
    '/tools/llms-txt-schema-checker',
    '/reports/2027-nj-fl-local-ai-seo-benchmark',
    '/editorial-standards',
    '/services/digital-marketing',
    '/services/web-development',
    '/compare',
    '/industries',
    '/industries/roofing-storm-restoration',
    '/industries/hvac-air-conditioning',
    '/industries/dental-orthodontics',
    '/industries/law-firms-legal-intake',
    '/locations',
    '/locations/atlantic-highlands-nj',
    '/locations/red-bank-nj',
    '/locations/middletown-nj',
    '/locations/delray-beach-fl',
    '/locations/boca-raton-fl',
    '/locations/boynton-beach-fl',
    '/locations/west-palm-beach-palm-beach-fl',
    '/qa',
    '/about',
    '/founder',
    '/showcase',
    '/blog',
    '/contact',
  ],

  // AI crawlers that MUST remain allowed in robots.txt for AIO / AEO / GEO visibility
  requiredAiCrawlers: [
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'PerplexityBot',
    'ClaudeBot',
    'Google-Extended',
    'Applebot-Extended',
  ],

  // Branded query regexes for GSC brand vs non-brand segmentation
  brandPatterns: [/lion\s*heart/i, /lionheart/i],

  // Audit quality gates
  thresholds: {
    titleMin: 30,
    titleMax: 65,
    descriptionMin: 110,
    descriptionMax: 165,
    minWordsCorePage: 300,
    minTextHtmlRatioPct: 10,
    maxTtfbMs: 1200,
    // Quick-win opportunity window in GSC (page 1 bottom / page 2)
    quickWinMinPos: 4,
    quickWinMaxPos: 20,
    quickWinMinImpressions: 20,
  },
}
