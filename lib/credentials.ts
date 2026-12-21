/**
 * Verified Third-Party Professional Credentials Registry
 * ------------------------------------------------------
 * Every entry below is backed by a live, publicly verifiable third-party
 * credential URL checked directly against Credly or Skilljar.
 */

export interface VerifiedCredential {
  id: string
  credentialCode: string
  title: string
  examTitle: string
  issuer: 'Microsoft Advertising' | 'Semrush Academy'
  issuerUrl: string
  verifierName: 'Credly' | 'Skilljar'
  category: 'Paid Search & Media' | 'AI Search & AEO' | 'Technical & Local SEO' | 'Content & Authority'
  issuedDate: string
  issuedDisplay: string
  expiresDate: string
  expiresDisplay: string
  verifyUrl: string
  summary: string
  badgeImage?: string
  badgeAlt?: string
}

export const MICROSOFT_CREDENTIALS: VerifiedCredential[] = [
  {
    id: 'microsoft-advertising-search',
    credentialCode: '540f4f74-7de0-49b9-90d8-58821ccb8c83',
    title: 'Microsoft Advertising Search Certification',
    examTitle: 'Microsoft Advertising Search Certification',
    issuer: 'Microsoft Advertising',
    issuerUrl: 'https://about.ads.microsoft.com',
    verifierName: 'Credly',
    category: 'Paid Search & Media',
    issuedDate: '2026-12-20',
    issuedDisplay: 'Dec 20, 2026',
    expiresDate: '2027-12-20',
    expiresDisplay: 'Dec 20, 2027',
    verifyUrl: 'https://www.credly.com/badges/540f4f74-7de0-49b9-90d8-58821ccb8c83/public_url',
    summary: 'Verified mastery of Microsoft Search campaigns, Bing/Copilot ad placements, UET conversion tracking, LinkedIn audience targeting, and search bidding.',
    badgeImage: '/images/badges/microsoft-advertising-search-certification.webp',
    badgeAlt: 'Microsoft Advertising Search Certification official verified badge issued to Peter DiMaira',
  },
  {
    id: 'microsoft-advertising-display-video',
    credentialCode: '338e0aa9-16bc-43eb-adde-abe6853198da',
    title: 'Microsoft Advertising Display & Video Certification',
    examTitle: 'Microsoft Advertising Display & Video Certification',
    issuer: 'Microsoft Advertising',
    issuerUrl: 'https://about.ads.microsoft.com',
    verifierName: 'Credly',
    category: 'Paid Search & Media',
    issuedDate: '2026-12-20',
    issuedDisplay: 'Dec 20, 2026',
    expiresDate: '2027-12-20',
    expiresDisplay: 'Dec 20, 2027',
    verifyUrl: 'https://www.credly.com/badges/338e0aa9-16bc-43eb-adde-abe6853198da/public_url',
    summary: 'Verified proficiency across the Microsoft Audience Network, native display, connected video formats, remarketing, and full-funnel audience targeting.',
    badgeImage: '/images/badges/microsoft-advertising-display-video-certification.webp',
    badgeAlt: 'Microsoft Advertising Display and Video Certification official verified badge issued to Peter DiMaira',
  },
  {
    id: 'microsoft-advertising-retail',
    credentialCode: 'a9b7a3b3-4b18-42e6-bf08-ac72fe81186e',
    title: 'Microsoft Advertising Retail Certification',
    examTitle: 'Microsoft Advertising Retail Certification',
    issuer: 'Microsoft Advertising',
    issuerUrl: 'https://about.ads.microsoft.com',
    verifierName: 'Credly',
    category: 'Paid Search & Media',
    issuedDate: '2026-12-20',
    issuedDisplay: 'Dec 20, 2026',
    expiresDate: '2027-12-20',
    expiresDisplay: 'Dec 20, 2027',
    verifyUrl: 'https://www.credly.com/badges/a9b7a3b3-4b18-42e6-bf08-ac72fe81186e/public_url',
    summary: 'Verified expertise in Microsoft Merchant Center product feeds, shopping campaigns, Performance Max retail structures, and commercial catalog bidding.',
    badgeImage: '/images/badges/microsoft-advertising-retail-certification.webp',
    badgeAlt: 'Microsoft Advertising Retail Certification official verified badge issued to Peter DiMaira',
  },
]

export const SEMRUSH_CREDENTIALS: VerifiedCredential[] = [
  {
    id: 'semrush-ai-search-os',
    credentialCode: 'sn6t66qhrkaw',
    title: 'AI Search OS Certification',
    examTitle: 'AI Search OS Certification Exam',
    issuer: 'Semrush Academy',
    issuerUrl: 'https://academy.semrush.com',
    verifierName: 'Skilljar',
    category: 'AI Search & AEO',
    issuedDate: '2026-12-20',
    issuedDisplay: 'Dec 20, 2026',
    expiresDate: '2027-12-20',
    expiresDisplay: 'Dec 20, 2027',
    verifyUrl: 'https://verify.skilljar.com/c/sn6t66qhrkaw',
    summary: 'End-to-end AI search operating systems covering entity modeling, citation engineering, and LLM retrieval.',
  },
  {
    id: 'semrush-ai-visibility-essentials',
    credentialCode: 'nnrv3vroj28s',
    title: 'AI Visibility Essentials Certification',
    examTitle: 'AI Visibility Essentials Certification Exam',
    issuer: 'Semrush Academy',
    issuerUrl: 'https://academy.semrush.com',
    verifierName: 'Skilljar',
    category: 'AI Search & AEO',
    issuedDate: '2026-12-20',
    issuedDisplay: 'Dec 20, 2026',
    expiresDate: '2027-12-20',
    expiresDisplay: 'Dec 20, 2027',
    verifyUrl: 'https://verify.skilljar.com/c/nnrv3vroj28s',
    summary: 'Measuring, tracking, and growing brand mentions across ChatGPT, Perplexity, Gemini, and Google AI Overviews.',
  },
  {
    id: 'semrush-ai-visibility-toolkit',
    credentialCode: 'jt98u2zmfawn',
    title: 'AI Visibility Toolkit Crash Course',
    examTitle: 'AI Visibility Toolkit Crash Course Certification Exam',
    issuer: 'Semrush Academy',
    issuerUrl: 'https://academy.semrush.com',
    verifierName: 'Skilljar',
    category: 'AI Search & AEO',
    issuedDate: '2026-12-21',
    issuedDisplay: 'Dec 21, 2026',
    expiresDate: '2027-12-21',
    expiresDisplay: 'Dec 21, 2027',
    verifyUrl: 'https://verify.skilljar.com/c/jt98u2zmfawn',
    summary: 'Hands-on AI visibility tracking, prompt-share monitoring, competitor citation audits, and brand sentiment diagnostics.',
  },
  {
    id: 'semrush-technical-seo-ai-search',
    credentialCode: 'e45u95jq5zg9',
    title: 'Technical SEO & AI Search Essentials',
    examTitle: 'Technical SEO and AI Search Essentials Certification Exam',
    issuer: 'Semrush Academy',
    issuerUrl: 'https://academy.semrush.com',
    verifierName: 'Skilljar',
    category: 'Technical & Local SEO',
    issuedDate: '2026-12-20',
    issuedDisplay: 'Dec 20, 2026',
    expiresDate: '2027-12-20',
    expiresDisplay: 'Dec 20, 2027',
    verifyUrl: 'https://verify.skilljar.com/c/e45u95jq5zg9',
    summary: 'Crawlability, rendering, Core Web Vitals, structured data graphs, and technical readiness for search and AI bots.',
  },
  {
    id: 'semrush-on-page-seo-ai-search',
    credentialCode: 'e9z8ohqeoj2s',
    title: 'On-Page SEO & AI Search Essentials',
    examTitle: 'On-Page SEO and AI Search Essentials Certification Exam',
    issuer: 'Semrush Academy',
    issuerUrl: 'https://academy.semrush.com',
    verifierName: 'Skilljar',
    category: 'Technical & Local SEO',
    issuedDate: '2026-12-21',
    issuedDisplay: 'Dec 21, 2026',
    expiresDate: '2027-12-21',
    expiresDisplay: 'Dec 21, 2027',
    verifyUrl: 'https://verify.skilljar.com/c/e9z8ohqeoj2s',
    summary: 'Semantic HTML5 structure, answer-first heading architecture, internal linking, and on-page signals for search and AI answers.',
  },
  {
    id: 'semrush-local-seo-essentials',
    credentialCode: 'myvz7qwvn57n',
    title: 'Local SEO Essentials Certification',
    examTitle: 'Local SEO Essentials Certification Exam',
    issuer: 'Semrush Academy',
    issuerUrl: 'https://academy.semrush.com',
    verifierName: 'Skilljar',
    category: 'Technical & Local SEO',
    issuedDate: '2026-12-20',
    issuedDisplay: 'Dec 20, 2026',
    expiresDate: '2027-12-20',
    expiresDisplay: 'Dec 20, 2027',
    verifyUrl: 'https://verify.skilljar.com/c/myvz7qwvn57n',
    summary: 'Google Business Profile optimization, NAP citation consistency, local pack prominence, and multi-town geo targeting.',
  },
  {
    id: 'semrush-off-page-seo-ai-search',
    credentialCode: '9rme32f66jw9',
    title: 'Off-Page SEO & AI Search Essentials',
    examTitle: 'Off-Page SEO and AI Search Essentials Certification Exam',
    issuer: 'Semrush Academy',
    issuerUrl: 'https://academy.semrush.com',
    verifierName: 'Skilljar',
    category: 'Content & Authority',
    issuedDate: '2026-12-20',
    issuedDisplay: 'Dec 20, 2026',
    expiresDate: '2027-12-20',
    expiresDisplay: 'Dec 20, 2027',
    verifyUrl: 'https://verify.skilljar.com/c/9rme32f66jw9',
    summary: 'White-hat link acquisition, earned digital PR mentions, and off-site entity corroboration for AI citations.',
  },
  {
    id: 'semrush-content-marketing-seo-ai',
    credentialCode: 'zd6ibywudo7i',
    title: 'Content Marketing for SEO & AI Search',
    examTitle: 'Content Marketing Essentials for SEO and AI Search Certification Exam',
    issuer: 'Semrush Academy',
    issuerUrl: 'https://academy.semrush.com',
    verifierName: 'Skilljar',
    category: 'Content & Authority',
    issuedDate: '2026-12-20',
    issuedDisplay: 'Dec 20, 2026',
    expiresDate: '2027-12-20',
    expiresDisplay: 'Dec 20, 2027',
    verifyUrl: 'https://verify.skilljar.com/c/zd6ibywudo7i',
    summary: 'Answer-first editorial architecture, topical authority clusters, and E-E-A-T content designed for human readers and LLMs.',
  },
  {
    id: 'semrush-keyword-research-essentials',
    credentialCode: 't57fe5eb25of',
    title: 'Keyword Research Essentials Certification',
    examTitle: 'Keyword Research Essentials Certification Exam',
    issuer: 'Semrush Academy',
    issuerUrl: 'https://academy.semrush.com',
    verifierName: 'Skilljar',
    category: 'Technical & Local SEO',
    issuedDate: '2026-12-20',
    issuedDisplay: 'Dec 20, 2026',
    expiresDate: '2027-12-20',
    expiresDisplay: 'Dec 20, 2027',
    verifyUrl: 'https://verify.skilljar.com/c/t57fe5eb25of',
    summary: 'Commercial search intent mapping, competitive gap discovery, and high-converting long-tail query targeting.',
  },
  {
    id: 'semrush-seo-essentials',
    credentialCode: 'fydoo3m8fb2t',
    title: 'SEO Essentials with Semrush',
    examTitle: 'SEO Essentials with Semrush Certification Exam',
    issuer: 'Semrush Academy',
    issuerUrl: 'https://academy.semrush.com',
    verifierName: 'Skilljar',
    category: 'Technical & Local SEO',
    issuedDate: '2026-12-20',
    issuedDisplay: 'Dec 20, 2026',
    expiresDate: '2027-12-20',
    expiresDisplay: 'Dec 20, 2027',
    verifyUrl: 'https://verify.skilljar.com/c/fydoo3m8fb2t',
    summary: 'Core organic search auditing, technical diagnostics, site health tracking, and competitive SEO benchmarking.',
  },
]

export const VERIFIED_CREDENTIALS: VerifiedCredential[] = [
  ...MICROSOFT_CREDENTIALS,
  ...SEMRUSH_CREDENTIALS,
]

export function buildCredentialsJsonLd() {
  return VERIFIED_CREDENTIALS.map((cred) => ({
    '@type': 'EducationalOccupationalCredential',
    name: cred.examTitle,
    credentialCategory: 'Professional Certification',
    identifier: cred.credentialCode,
    url: cred.verifyUrl,
    dateCreated: cred.issuedDate,
    validUntil: cred.expiresDate,
    recognizedBy: {
      '@type': 'Organization',
      name: cred.issuer,
      url: cred.issuerUrl,
    },
  }))
}
