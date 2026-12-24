import { SITE_URL } from './seo'
import { buildCredentialsJsonLd } from './credentials'

/**
 * E-E-A-T Editorial & Founder Person Schema Configuration
 * -------------------------------------------------------
 * Emits canonical `@type: 'Person'` + `founder` JSON-LD across
 * /about, /founder, and all 20 /blog/[slug] articles.
 */
export const FOUNDER_ENTITY_ID = `${SITE_URL}/founder#peter-dimaira`

export const FOUNDER_PROFILE_CONFIG = {
  name: 'Peter DiMaira',
  jobTitle: 'Founder & Chief Growth Architect',
  linkedinUrl: 'https://www.linkedin.com/in/peter-dimaira-seo-specialist/',
  xUrl: 'https://x.com/peterdimaira',
  profilePath: '/founder',
  headshotPath: '/images/peter-dimaira-digital-marketing-specialist.webp',
  headshotJpgPath: '/images/peter-dimaira-digital-marketing-specialist.jpg',
  headshotAlt: 'Peter DiMaira, Digital Marketing Specialist and Founder of Lion Heart Advertising',
  headshotWidth: 400,
  headshotHeight: 400,
  locationLabel: 'West Palm Beach & Delray Beach, FL · Atlantic Highlands, NJ',
  bio: 'Growth marketing executive, digital marketing specialist, technical SEO specialist, and systems automation architect with 20,000+ hours scaling agencies ($0 to $1.8M in 18 months), commercial lead pipelines (1.9M+ sq. ft. leased), and custom GoHighLevel, n8n, and full-stack web engineering.',
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Digital Media Arts College' },
    { '@type': 'CollegeOrUniversity', name: 'Brookdale Community College' },
    { '@type': 'EducationalOrganization', name: 'Institute of Audio Research' },
  ],
  knowsAbout: [
    'Digital Marketing Specialist',
    'Search Engine Optimization',
    'Technical SEO',
    'Answer Engine Optimization',
    'Generative Engine Optimization (GEO)',
    'Lead Generation',
    'Conversion Rate Optimization',
    'Google Business Profile Optimization',
    'n8n Workflow Automation',
    'GoHighLevel CRM Architecture',
    'AI Bot Deployment',
    'Node.js',
    'Flutter',
    'Next.js Full-Stack Engineering',
  ],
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
  linkedinUrl: string
  sameAs: string[]
}

export const PRIMARY_EDITORIAL_AUTHOR: EditorialAuthor = FOUNDER_PROFILE_CONFIG.name
  ? {
      id: 'founder',
      schemaType: 'Person',
      name: FOUNDER_PROFILE_CONFIG.name,
      role: FOUNDER_PROFILE_CONFIG.jobTitle,
      credentials: 'Founder, Lion Heart Advertising · 20,000+ Hours in SEO, Growth & AI Systems',
      bio: FOUNDER_PROFILE_CONFIG.bio,
      experienceSince: '2009-07-18',
      locations: FOUNDER_PROFILE_CONFIG.locationLabel,
      profileUrl: `${SITE_URL}${FOUNDER_PROFILE_CONFIG.profilePath}`,
      linkedinUrl: FOUNDER_PROFILE_CONFIG.linkedinUrl,
      sameAs: [
        ...(FOUNDER_PROFILE_CONFIG.linkedinUrl ? [FOUNDER_PROFILE_CONFIG.linkedinUrl] : []),
        ...(FOUNDER_PROFILE_CONFIG.xUrl ? [FOUNDER_PROFILE_CONFIG.xUrl] : []),
        'https://www.linkedin.com/company/lion-heart-advertising',
      ],
    }
  : {
      id: 'lion-heart-editorial-team',
      schemaType: 'Organization',
      name: 'Lion Heart Advertising Senior Search & AI Team',
      role: 'Direct-Response SEO, AEO/GEO & AI Voice Engineering Desk',
      credentials: 'Operating since July 18, 2009 · 17+ Years in NJ & South Florida',
      bio: 'Written and technically audited in-house by our Atlantic Highlands, NJ and Delray Beach, FL search engineers. Every guide reflects live campaign telemetry from Google Search Console, Bing Webmaster Tools, call-tracking logs, and real client turnarounds across Monmouth County and Palm Beach County.',
      experienceSince: '2009-07-18',
      locations: 'Atlantic Highlands, NJ 07716 & Delray Beach, FL 33445',
      profileUrl: `${SITE_URL}/about`,
      linkedinUrl: 'https://www.linkedin.com/company/lion-heart-advertising',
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
    '@id': a.schemaType === 'Person' ? FOUNDER_ENTITY_ID : `${SITE_URL}/#agency`,
    name: a.name,
    url: a.profileUrl,
    ...(a.schemaType === 'Person'
      ? { jobTitle: a.role, worksFor: { '@id': `${SITE_URL}/#agency` } }
      : {}),
    sameAs: a.sameAs,
  }
}

export function buildFounderPersonSchema(options?: { includeCredentials?: boolean }) {
  if (!FOUNDER_PROFILE_CONFIG.name) return null
  return {
    '@type': 'Person',
    '@id': FOUNDER_ENTITY_ID,
    name: FOUNDER_PROFILE_CONFIG.name,
    jobTitle: FOUNDER_PROFILE_CONFIG.jobTitle,
    description: FOUNDER_PROFILE_CONFIG.bio,
    url: `${SITE_URL}${FOUNDER_PROFILE_CONFIG.profilePath}`,
    worksFor: { '@id': `${SITE_URL}/#agency` },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'West Palm Beach',
      addressRegion: 'FL',
      addressCountry: 'US',
    },
    alumniOf: FOUNDER_PROFILE_CONFIG.alumniOf,
    knowsAbout: FOUNDER_PROFILE_CONFIG.knowsAbout,
    ...(options?.includeCredentials ? { hasCredential: buildCredentialsJsonLd() } : {}),
    ...(FOUNDER_PROFILE_CONFIG.headshotJpgPath
      ? {
          image: {
            '@type': 'ImageObject',
            url: `${SITE_URL}${FOUNDER_PROFILE_CONFIG.headshotJpgPath}`,
            contentUrl: `${SITE_URL}${FOUNDER_PROFILE_CONFIG.headshotJpgPath}`,
            width: FOUNDER_PROFILE_CONFIG.headshotWidth,
            height: FOUNDER_PROFILE_CONFIG.headshotHeight,
            caption: FOUNDER_PROFILE_CONFIG.headshotAlt,
            creator: { '@type': 'Organization', name: 'Lion Heart Advertising' },
            creditText: 'Peter DiMaira | Lion Heart Advertising',
            copyrightNotice: '© 2009–2026 Lion Heart Advertising',
            license: `${SITE_URL}/terms#image-license`,
            acquireLicensePage: `${SITE_URL}/contact`,
          },
        }
      : {}),
    sameAs: [
      ...(FOUNDER_PROFILE_CONFIG.linkedinUrl ? [FOUNDER_PROFILE_CONFIG.linkedinUrl] : []),
      ...(FOUNDER_PROFILE_CONFIG.xUrl ? [FOUNDER_PROFILE_CONFIG.xUrl] : []),
    ],
  }
}
