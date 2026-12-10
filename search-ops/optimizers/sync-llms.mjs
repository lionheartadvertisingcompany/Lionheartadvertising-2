#!/usr/bin/env node
/**
 * AIO / GEO llms.txt & llms-full.txt Parity Checker
 *
 * Compares local public/llms.txt and public/llms-full.txt against live sitemap.xml
 * and authoritative NAP/entity facts in search-ops/config.mjs.
 *
 * Usage:
 *   node search-ops/optimizers/sync-llms.mjs [--write-appendix]
 */
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { REPO_ROOT, REPORTS_DIR, SITE_CONFIG } from '../config.mjs'
import { getRuntimeConfig } from '../lib/env.mjs'
import { writeReport } from '../lib/report-writer.mjs'
import { fetchSitemapUrls } from '../lib/sitemap-parser.mjs'

export async function runLlmsParityCheck({ writeAppendix = false } = {}) {
  const cfg = getRuntimeConfig()
  const llmsPath = path.join(REPO_ROOT, 'public', 'llms.txt')
  const llmsFullPath = path.join(REPO_ROOT, 'public', 'llms-full.txt')

  const llmsText = fs.existsSync(llmsPath) ? fs.readFileSync(llmsPath, 'utf8') : ''
  const llmsFullText = fs.existsSync(llmsFullPath) ? fs.readFileSync(llmsFullPath, 'utf8') : ''
  const combined = `${llmsText}\n${llmsFullText}`

  const sitemapEntries = await fetchSitemapUrls(cfg.sitemapUrl)
  const coreEntries = sitemapEntries.filter(
    (e) => !/\/(privacy-policy|terms)\b/i.test(new URL(e.url).pathname),
  )

  const missingInLlmsTxt = coreEntries.filter(
    (e) => !llmsText.includes(e.url) && !llmsText.includes(new URL(e.url).pathname),
  )
  const missingInEither = coreEntries.filter(
    (e) => !combined.includes(e.url) && !combined.includes(new URL(e.url).pathname),
  )

  // Check NAP & Entity ground truth presence
  const requiredFacts = [
    { label: 'Brand Name', check: combined.includes(SITE_CONFIG.entity.legalName) },
    { label: 'HQ Street Address', check: combined.includes(SITE_CONFIG.entity.hqStreet) },
    { label: 'HQ ZIP (07716)', check: combined.includes(SITE_CONFIG.entity.hqZip) },
    { label: 'Phone Number', check: combined.includes(SITE_CONFIG.entity.phoneDisplay) },
    { label: 'GBP Maps CID', check: combined.includes(SITE_CONFIG.entity.gbpCidUrl) },
    { label: 'Facebook SameAs', check: combined.includes(SITE_CONFIG.entity.facebookUrl) },
    { label: 'Delray Beach FL Hub', check: combined.includes(SITE_CONFIG.entity.flHubCity) },
    { label: 'Geo Coordinates', check: combined.includes(String(SITE_CONFIG.entity.hqLat)) },
  ]

  const missingTowns = SITE_CONFIG.entity.targetGeoTowns.filter(
    (town) => !new RegExp(town.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i').test(combined),
  )

  const report = {
    generatedAt: new Date().toISOString(),
    coreSitemapUrls: coreEntries.length,
    coveredInLlmsTxt: coreEntries.length - missingInLlmsTxt.length,
    coveredInCombined: coreEntries.length - missingInEither.length,
    missingInLlmsTxt: missingInLlmsTxt.map((e) => e.url),
    missingInEither: missingInEither.map((e) => e.url),
    requiredFacts,
    missingTowns,
  }

  if (writeAppendix && missingInLlmsTxt.length > 0) {
    fs.mkdirSync(REPORTS_DIR, { recursive: true })
    const snippetLines = [
      '## Additional Verified Routes (Ready to Append to public/llms.txt)',
      '',
      ...missingInLlmsTxt.map((e) => {
        const slug = new URL(e.url).pathname.replace(/^\/|\/$/g, '')
        const label = slug
          .split(/[/-]/)
          .filter(Boolean)
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' ')
        return `- [${label}](${e.url})`
      }),
      '',
    ]
    fs.writeFileSync(
      path.join(REPORTS_DIR, 'llms-route-appendix.md'),
      snippetLines.join('\n'),
      'utf8',
    )
  }

  const md = [
    `# llms.txt & AIO Entity Parity Check — ${SITE_CONFIG.brandName}`,
    '',
    `- **Generated:** ${report.generatedAt}`,
    `- **Core Sitemap URLs Covered in \`public/llms.txt\`:** ${report.coveredInLlmsTxt}/${report.coreSitemapUrls}`,
    `- **Core Sitemap URLs Covered in \`llms.txt\` + \`llms-full.txt\`:** ${report.coveredInCombined}/${report.coreSitemapUrls}`,
    '',
    '## Entity & NAP Fact Verification',
    ...requiredFacts.map((f) => `- **${f.label}:** ${f.check ? 'PASS' : 'MISSING'}`),
    '',
    `## Missing Geo Towns (${missingTowns.length})`,
    missingTowns.length === 0 ? '- All 22 target NJ/FL towns are represented.' : `- ${missingTowns.join(', ')}`,
    '',
    `## Core Routes Missing From \`public/llms.txt\` (${missingInLlmsTxt.length})`,
    ...(missingInLlmsTxt.length === 0
      ? ['- 100% of core sitemap routes are linked in `public/llms.txt`.']
      : missingInLlmsTxt.map((e) => `- ${e.url}`)),
    '',
  ].join('\n')

  const files = writeReport('llms-parity', { jsonData: report, markdown: md })
  return { report, markdown: md, files }
}

async function main() {
  const writeAppendix = process.argv.includes('--write-appendix')
  const { markdown, files } = await runLlmsParityCheck({ writeAppendix })
  console.log(markdown)
  console.log(`Saved report: ${files.latestMdPath}`)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error(`[LLMS CHECK ERROR] ${err.message}`)
    process.exit(1)
  })
}
