/**
 * 2027 NJ & South Florida Local Business AI & Technical SEO Benchmark Study
 * -------------------------------------------------------------------------
 * Primary live HTTP crawl dataset collected on December 18, 2026 across 69
 * local service-business domains in Monmouth/Central NJ and Palm Beach/South FL,
 * yielding N = 63 clean, responsive HTTP 200 HTML sites (35 NJ, 28 FL).
 * All individual businesses remain strictly anonymized; only verified aggregate
 * regional and vertical statistics are published.
 */

export interface BenchmarkSlice {
  label: string
  n: number
  medianTtfbMs: number
  avgHtmlKb: number
  avgWords: number
  avgTextHtmlRatio: number
  under10PctTextRatioCount: number
  under10PctTextRatioPct: number
  missingLlmsTxtCount: number
  missingLlmsTxtPct: number
  hasLlmsTxtCount: number
  hasLlmsTxtPct: number
  pluginLlmsCount: number
  hasLlmsFullTxtCount: number
  missingLlmsFullTxtPct: number
  explicitAiBotWelcomeCount: number
  explicitAiBotWelcomePct: number
  missingFaqSchemaCount: number
  missingFaqSchemaPct: number
  missingLocalBusinessSchemaCount: number
  missingLocalBusinessSchemaPct: number
  missingPersonSchemaCount: number
  missingPersonSchemaPct: number
  missingSpeakableSchemaCount: number
  missingSpeakableSchemaPct: number
  missingSameAsCount: number
  missingSameAsPct: number
  missingTelLinkCount: number
  missingTelLinkPct: number
  badH1Count: number
  badH1Pct: number
  wordpressCount: number
  wordpressPct: number
  nextjsCount: number
  nextjsPct: number
}

export const BENCHMARK_2027_META = {
  studyTitle: '2027 NJ & South Florida Local Business AI & Technical SEO Benchmark Study',
  crawledAt: '2026-12-18',
  crawledDisplayDate: 'December 18, 2026',
  candidatesAttempted: 69,
  verifiedSampleSize: 63,
  excludedCount: 6,
  regionsLabel: 'Monmouth & Central NJ (n = 35) and Palm Beach County, FL (n = 28)',
  authorName: 'Peter DiMaira',
  publisherName: 'Lion Heart Advertising',
} as const

export const BENCHMARK_OVERALL: BenchmarkSlice = {
  label: 'All Audited NJ & FL Sites',
  n: 63,
  medianTtfbMs: 414,
  avgHtmlKb: 261,
  avgWords: 2029,
  avgTextHtmlRatio: 9.4,
  under10PctTextRatioCount: 45,
  under10PctTextRatioPct: 71.4,
  missingLlmsTxtCount: 41,
  missingLlmsTxtPct: 65.1,
  hasLlmsTxtCount: 22,
  hasLlmsTxtPct: 34.9,
  pluginLlmsCount: 7,
  hasLlmsFullTxtCount: 1,
  missingLlmsFullTxtPct: 98.4,
  explicitAiBotWelcomeCount: 7,
  explicitAiBotWelcomePct: 11.1,
  missingFaqSchemaCount: 48,
  missingFaqSchemaPct: 76.2,
  missingLocalBusinessSchemaCount: 24,
  missingLocalBusinessSchemaPct: 38.1,
  missingPersonSchemaCount: 47,
  missingPersonSchemaPct: 74.6,
  missingSpeakableSchemaCount: 61,
  missingSpeakableSchemaPct: 96.8,
  missingSameAsCount: 24,
  missingSameAsPct: 38.1,
  missingTelLinkCount: 10,
  missingTelLinkPct: 15.9,
  badH1Count: 19,
  badH1Pct: 30.2,
  wordpressCount: 31,
  wordpressPct: 49.2,
  nextjsCount: 5,
  nextjsPct: 7.9,
}

export const BENCHMARK_REGIONS: BenchmarkSlice[] = [
  {
    label: 'Monmouth & Central NJ',
    n: 35,
    medianTtfbMs: 414,
    avgHtmlKb: 229,
    avgWords: 1804,
    avgTextHtmlRatio: 9.2,
    under10PctTextRatioCount: 25,
    under10PctTextRatioPct: 71.4,
    missingLlmsTxtCount: 23,
    missingLlmsTxtPct: 65.7,
    hasLlmsTxtCount: 12,
    hasLlmsTxtPct: 34.3,
    pluginLlmsCount: 3,
    hasLlmsFullTxtCount: 0,
    missingLlmsFullTxtPct: 100.0,
    explicitAiBotWelcomeCount: 2,
    explicitAiBotWelcomePct: 5.7,
    missingFaqSchemaCount: 30,
    missingFaqSchemaPct: 85.7,
    missingLocalBusinessSchemaCount: 15,
    missingLocalBusinessSchemaPct: 42.9,
    missingPersonSchemaCount: 26,
    missingPersonSchemaPct: 74.3,
    missingSpeakableSchemaCount: 35,
    missingSpeakableSchemaPct: 100.0,
    missingSameAsCount: 18,
    missingSameAsPct: 51.4,
    missingTelLinkCount: 6,
    missingTelLinkPct: 17.1,
    badH1Count: 12,
    badH1Pct: 34.3,
    wordpressCount: 17,
    wordpressPct: 48.6,
    nextjsCount: 2,
    nextjsPct: 5.7,
  },
  {
    label: 'Palm Beach & South FL',
    n: 28,
    medianTtfbMs: 420,
    avgHtmlKb: 300,
    avgWords: 2309,
    avgTextHtmlRatio: 9.5,
    under10PctTextRatioCount: 20,
    under10PctTextRatioPct: 71.4,
    missingLlmsTxtCount: 18,
    missingLlmsTxtPct: 64.3,
    hasLlmsTxtCount: 10,
    hasLlmsTxtPct: 35.7,
    pluginLlmsCount: 4,
    hasLlmsFullTxtCount: 1,
    missingLlmsFullTxtPct: 96.4,
    explicitAiBotWelcomeCount: 5,
    explicitAiBotWelcomePct: 17.9,
    missingFaqSchemaCount: 18,
    missingFaqSchemaPct: 64.3,
    missingLocalBusinessSchemaCount: 9,
    missingLocalBusinessSchemaPct: 32.1,
    missingPersonSchemaCount: 21,
    missingPersonSchemaPct: 75.0,
    missingSpeakableSchemaCount: 26,
    missingSpeakableSchemaPct: 92.9,
    missingSameAsCount: 6,
    missingSameAsPct: 21.4,
    missingTelLinkCount: 4,
    missingTelLinkPct: 14.3,
    badH1Count: 7,
    badH1Pct: 25.0,
    wordpressCount: 14,
    wordpressPct: 50.0,
    nextjsCount: 3,
    nextjsPct: 10.7,
  },
]

export const BENCHMARK_VERTICALS: BenchmarkSlice[] = [
  {
    label: 'Home Services & Trades',
    n: 24,
    medianTtfbMs: 484,
    avgHtmlKb: 248,
    avgWords: 1603,
    avgTextHtmlRatio: 8.7,
    under10PctTextRatioCount: 17,
    under10PctTextRatioPct: 70.8,
    missingLlmsTxtCount: 15,
    missingLlmsTxtPct: 62.5,
    hasLlmsTxtCount: 9,
    hasLlmsTxtPct: 37.5,
    pluginLlmsCount: 3,
    hasLlmsFullTxtCount: 1,
    missingLlmsFullTxtPct: 95.8,
    explicitAiBotWelcomeCount: 2,
    explicitAiBotWelcomePct: 8.3,
    missingFaqSchemaCount: 16,
    missingFaqSchemaPct: 66.7,
    missingLocalBusinessSchemaCount: 8,
    missingLocalBusinessSchemaPct: 33.3,
    missingPersonSchemaCount: 18,
    missingPersonSchemaPct: 75.0,
    missingSpeakableSchemaCount: 23,
    missingSpeakableSchemaPct: 95.8,
    missingSameAsCount: 8,
    missingSameAsPct: 33.3,
    missingTelLinkCount: 0,
    missingTelLinkPct: 0.0,
    badH1Count: 6,
    badH1Pct: 25.0,
    wordpressCount: 9,
    wordpressPct: 37.5,
    nextjsCount: 5,
    nextjsPct: 20.8,
  },
  {
    label: 'Healthcare, Dental & Med-Spa',
    n: 15,
    medianTtfbMs: 347,
    avgHtmlKb: 216,
    avgWords: 1398,
    avgTextHtmlRatio: 8.4,
    under10PctTextRatioCount: 11,
    under10PctTextRatioPct: 73.3,
    missingLlmsTxtCount: 11,
    missingLlmsTxtPct: 73.3,
    hasLlmsTxtCount: 4,
    hasLlmsTxtPct: 26.7,
    pluginLlmsCount: 0,
    hasLlmsFullTxtCount: 0,
    missingLlmsFullTxtPct: 100.0,
    explicitAiBotWelcomeCount: 2,
    explicitAiBotWelcomePct: 13.3,
    missingFaqSchemaCount: 14,
    missingFaqSchemaPct: 93.3,
    missingLocalBusinessSchemaCount: 8,
    missingLocalBusinessSchemaPct: 53.3,
    missingPersonSchemaCount: 10,
    missingPersonSchemaPct: 66.7,
    missingSpeakableSchemaCount: 15,
    missingSpeakableSchemaPct: 100.0,
    missingSameAsCount: 6,
    missingSameAsPct: 40.0,
    missingTelLinkCount: 3,
    missingTelLinkPct: 20.0,
    badH1Count: 5,
    badH1Pct: 33.3,
    wordpressCount: 6,
    wordpressPct: 40.0,
    nextjsCount: 0,
    nextjsPct: 0.0,
  },
  {
    label: 'Legal Services',
    n: 10,
    medianTtfbMs: 396,
    avgHtmlKb: 290,
    avgWords: 2463,
    avgTextHtmlRatio: 6.2,
    under10PctTextRatioCount: 8,
    under10PctTextRatioPct: 80.0,
    missingLlmsTxtCount: 6,
    missingLlmsTxtPct: 60.0,
    hasLlmsTxtCount: 4,
    hasLlmsTxtPct: 40.0,
    pluginLlmsCount: 1,
    hasLlmsFullTxtCount: 0,
    missingLlmsFullTxtPct: 100.0,
    explicitAiBotWelcomeCount: 0,
    explicitAiBotWelcomePct: 0.0,
    missingFaqSchemaCount: 7,
    missingFaqSchemaPct: 70.0,
    missingLocalBusinessSchemaCount: 4,
    missingLocalBusinessSchemaPct: 40.0,
    missingPersonSchemaCount: 8,
    missingPersonSchemaPct: 80.0,
    missingSpeakableSchemaCount: 9,
    missingSpeakableSchemaPct: 90.0,
    missingSameAsCount: 5,
    missingSameAsPct: 50.0,
    missingTelLinkCount: 2,
    missingTelLinkPct: 20.0,
    badH1Count: 3,
    badH1Pct: 30.0,
    wordpressCount: 7,
    wordpressPct: 70.0,
    nextjsCount: 0,
    nextjsPct: 0.0,
  },
  {
    label: 'Property, Moving & Remodeling',
    n: 14,
    medianTtfbMs: 420,
    avgHtmlKb: 309,
    avgWords: 3124,
    avgTextHtmlRatio: 13.8,
    under10PctTextRatioCount: 9,
    under10PctTextRatioPct: 64.3,
    missingLlmsTxtCount: 9,
    missingLlmsTxtPct: 64.3,
    hasLlmsTxtCount: 5,
    hasLlmsTxtPct: 35.7,
    pluginLlmsCount: 3,
    hasLlmsFullTxtCount: 0,
    missingLlmsFullTxtPct: 100.0,
    explicitAiBotWelcomeCount: 3,
    explicitAiBotWelcomePct: 21.4,
    missingFaqSchemaCount: 11,
    missingFaqSchemaPct: 78.6,
    missingLocalBusinessSchemaCount: 4,
    missingLocalBusinessSchemaPct: 28.6,
    missingPersonSchemaCount: 11,
    missingPersonSchemaPct: 78.6,
    missingSpeakableSchemaCount: 14,
    missingSpeakableSchemaPct: 100.0,
    missingSameAsCount: 5,
    missingSameAsPct: 35.7,
    missingTelLinkCount: 5,
    missingTelLinkPct: 35.7,
    badH1Count: 5,
    badH1Pct: 35.7,
    wordpressCount: 9,
    wordpressPct: 64.3,
    nextjsCount: 0,
    nextjsPct: 0.0,
  },
]

export interface GapBarMetric {
  label: string
  gapPct: number
  countLabel: string
  whyItMatters: string
}

export const BENCHMARK_HEADLINE_GAPS: GapBarMetric[] = [
  {
    label: 'Missing /llms-full.txt Deep Context Feed',
    gapPct: 98.4,
    countLabel: '62 of 63 sites',
    whyItMatters: 'Only 1 site in the entire sample published a full machine-readable knowledge feed for LLMs.',
  },
  {
    label: 'Missing SpeakableSpecification Voice Schema',
    gapPct: 96.8,
    countLabel: '61 of 63 sites',
    whyItMatters: '100% of Monmouth County NJ sites and 92.9% of Palm Beach FL sites lack voice-readout markup.',
  },
  {
    label: 'No Explicit AI Crawler Welcome in robots.txt',
    gapPct: 88.9,
    countLabel: '56 of 63 sites',
    whyItMatters: 'Most local sites omit explicit Allow rules for GPTBot, OAI-SearchBot, PerplexityBot, and ClaudeBot.',
  },
  {
    label: 'Missing FAQPage JSON-LD Structured Data',
    gapPct: 76.2,
    countLabel: '48 of 63 sites',
    whyItMatters: 'Peaks at 93.3% missing in Healthcare/Dental and 85.7% missing across NJ local businesses.',
  },
  {
    label: 'Missing Person / Author E-E-A-T Schema',
    gapPct: 74.6,
    countLabel: '47 of 63 sites',
    whyItMatters: 'Even 80% of YMYL law firm homepages fail to declare a verified attorney or founder Person node.',
  },
  {
    label: 'Below 10% Raw Text-to-HTML Code Ratio',
    gapPct: 71.4,
    countLabel: '45 of 63 sites',
    whyItMatters: 'Heavy WordPress page builders average 261 KB of HTML, triggering Semrush low-text ratio warnings.',
  },
  {
    label: 'Missing Valid Markdown /llms.txt File',
    gapPct: 65.1,
    countLabel: '41 of 63 sites',
    whyItMatters: '22 sites published valid Markdown llms.txt, but 7 of those 22 were raw auto-generated plugin dumps.',
  },
  {
    label: 'Missing LocalBusiness or sameAs Entity Links',
    gapPct: 38.1,
    countLabel: '24 of 63 sites',
    whyItMatters: 'Over a third of local businesses do not connect their domain to external authority profiles via sameAs.',
  },
]
