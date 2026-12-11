import { SITE_URL } from './seo'

/**
 * E-E-A-T Editorial & Founder Person Schema Configuration
 * -------------------------------------------------------
 * Fill `FOUNDER_PROFILE_CONFIG.name` and `linkedinUrl` with your verified
 * founder identity to automatically emit `@type: 'Person'` + `founder`
 * JSON-LD across /agency and all 20 /blog/[slug] articles.
 * Leaving `name` empty cleanly falls back to verified Organization attribution
 * with zero fabricated personal names.
 */
export const FOUNDER_PROFILE_CONFIG = {
  name: '', // [INSERT VERIFIED FOUNDER NAME]
  jobTitle: 'Founder & Principal Growth Architect',
  linkedinUrl: '', // [INSERT VERIFIED LINKEDIN URL]
  bio: 'Founded Lion Heart Advertising on July 18, 2009 across Atlantic Highlands, NJ and Delray Beach, FL.',
}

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

export const PRIMARY_EDITORIAL_AUTHOR: EditorialAuthor = FOUNDER_PROFILE_CONFIG.name
  ? {
      id: 'founder',
      schemaType: 'Person',
      name: FOUNDER_PROFILE_CONFIG.name,
      role: FOUNDER_PROFILE_CONFIG.jobTitle,
      credentials: 'Founder, Lion Heart Advertising (Est. July 18, 2009 • 17+ Years)',
      bio: FOUNDER_PROFILE_CONFIG.bio,
      experienceSince: '2009-07-18',
      locations: 'Atlantic Highlands, NJ 07716 & Delray Beach, FL 33445',
      profileUrl: `${SITE_URL}/agency`,
      sameAs: [
        ...(FOUNDER_PROFILE_CONFIG.linkedinUrl ? [FOUNDER_PROFILE_CONFIG.linkedinUrl] : []),
        'https://www.linkedin.com/company/lion-heart-advertising',
      ],
    }
  : {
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
    '@id': a.schemaType === 'Person' ? `${SITE_URL}/#founder` : `${SITE_URL}/#agency`,
    name: a.name,
    url: a.profileUrl,
    ...(a.schemaType === 'Person'
      ? { jobTitle: a.role, worksFor: { '@id': `${SITE_URL}/#agency` } }
      : {}),
    sameAs: a.sameAs,
  }
}

export function buildFounderPersonSchema() {
  if (!FOUNDER_PROFILE_CONFIG.name) return null
  return {
    '@type': 'Person',
    '@id': `${SITE_URL}/#founder`,
    name: FOUNDER_PROFILE_CONFIG.name,
    jobTitle: FOUNDER_PROFILE_CONFIG.jobTitle,
    url: `${SITE_URL}/agency`,
    worksFor: { '@id': `${SITE_URL}/#agency` },
    ...(FOUNDER_PROFILE_CONFIG.linkedinUrl ? { sameAs: [FOUNDER_PROFILE_CONFIG.linkedinUrl] } : {}),
  }
}
