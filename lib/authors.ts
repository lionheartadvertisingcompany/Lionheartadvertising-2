import { SITE_URL } from './seo'

/**
 * E-E-A-T Editorial & Author Attribution
 * --------------------------------------
 * To display a personal founder byline and headshot across all blog guides and
 * Article JSON-LD, simply replace `name`, `role`, and `schemaType: 'Person'`
 * below with your preferred name and LinkedIn/headshot URL.
 */
export interface EditorialAuthor {
  id: string
  schemaType: 'Organization' | 'Person'
  name: string
  role: string
  credentials: string
  bio: string
  experienceSince: string
  locations: string
  profileUrl: string
  sameAs: string[]
}

export const PRIMARY_EDITORIAL_AUTHOR: EditorialAuthor = {
  id: 'lion-heart-editorial-team',
  schemaType: 'Organization',
  name: 'Lion Heart Advertising Senior Search & AI Team',
  role: 'Direct-Response SEO, AEO/GEO & AI Voice Engineering Desk',
  credentials: 'Operating since July 18, 2009 • 17+ Years in NJ & South Florida',
  bio: 'Written and technically audited in-house by our Atlantic Highlands, NJ and Delray Beach, FL search engineers. Every guide reflects live campaign telemetry from Google Search Console, Bing Webmaster Tools, call-tracking logs, and real client turnarounds across Monmouth County and Palm Beach County.',
  experienceSince: '2009-07-18',
  locations: 'Atlantic Highlands, NJ 07716 & Delray Beach, FL 33445',
  profileUrl: `${SITE_URL}/agency`,
  sameAs: [
    'https://www.linkedin.com/company/lion-heart-advertising',
    'https://www.youtube.com/@LionHeartAdvertising',
    'https://www.google.com/maps?cid=16598263531711260387',
  ],
}

export function buildArticleAuthorSchema() {
  const a = PRIMARY_EDITORIAL_AUTHOR
  return {
    '@type': a.schemaType,
    '@id': `${SITE_URL}/#agency`,
    name: a.name,
    url: a.profileUrl,
    sameAs: a.sameAs,
  }
}
