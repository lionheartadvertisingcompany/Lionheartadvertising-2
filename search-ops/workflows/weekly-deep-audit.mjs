#!/usr/bin/env node
/**
 * Master Executive Workflow / Weekly Deep Audit
 *
 * Orchestrates:
 *   1. Full 4-Pillar Live Crawl (SEO, AIO, AEO, GEO) across all sitemap URLs
 *   2. llms.txt / llms-full.txt Route & Entity Parity Audit
 *   3. Google Search Console Suite (if credentials configured)
 *   4. Bing Webmaster Tools Suite (if API key configured)
 *   5. Optional Core Web Vitals via PageSpeed Insights (--with-cwv)
 *   6. Consolidated Executive Dashboard Markdown + JSON report
 *
 * Usage:
 *   npm run ops:weekly
 *   node search-ops/workflows/weekly-deep-audit.mjs [--with-cwv] [--submit] [--days 28]
 */
import { pathToFileURL } from 'node:url'
import { SITE_CONFIG } from '../config.mjs'
import { getCredentialStatus } from '../lib/env.mjs'
import { sendOpsNotification } from '../lib/notify.mjs'
import { formatNum, formatPct, writeReport } from '../lib/report-writer.mjs'
import { runFourPillarAudit } from '../optimizers/audit-seo-aio-aeo-geo.mjs'
import { runPageSpeedSuite } from '../optimizers/pagespeed.mjs'
import { runLlmsParityCheck } from '../optimizers/sync-llms.mjs'
import { runBingSuite } from '../webmasters/bing.mjs'
import { runGscSuite } from '../webmasters/gsc.mjs'

export async function runWeeklyDeepAudit({
  days = 28,
  withCwv = false,
  submit = false,
  inspectLimit = 15,
} = {}) {
  const creds = getCredentialStatus()
  const startedAt = new Date().toISOString()

  console.log('1/5 Running 4-Pillar SEO / AIO / AEO / GEO live crawl...')
  const auditRes = await runFourPillarAudit()

  console.log('2/5 Checking llms.txt & llms-full.txt entity/route parity...')
  const llmsRes = await runLlmsParityCheck({ writeAppendix: true })

  let gscRes = { status: 'unconfigured' }
  if (creds.gsc.configured) {
    console.log('3/5 Pulling Google Search Console analytics, sitemaps & URL inspection...')
    try {
      const data = await runGscSuite({ days, inspectMode: 'priority', inspectLimit, submit })
      gscRes = { status: 'ok', ...data }
    } catch (err) {
      gscRes = { status: 'error', error: err.message }
    }
  } else {
    console.log('3/5 Skipping Google Search Console (credentials not yet placed in search-ops/credentials/).')
  }

  let bingRes = { status: 'unconfigured' }
  if (creds.bing.configured) {
    console.log('4/5 Pulling Bing Webmaster Tools crawl, query, page stats & quota...')
    try {
      const data = await runBingSuite({ submitSitemap: submit })
      bingRes = { status: 'ok', ...data }
    } catch (err) {
      bingRes = { status: 'error', error: err.message }
    }
  } else {
    console.log('4/5 Skipping Bing Webmaster API (BING_WEBMASTER_API_KEY not yet set in search-ops/.env).')
  }

  let cwvRes = { status: 'skipped' }
  if (withCwv) {
    console.log('5/5 Running PageSpeed Insights / Core Web Vitals...')
    try {
      const data = await runPageSpeedSuite({ strategies: ['mobile'], limit: 4 })
      cwvRes = { status: 'ok', ...data }
    } catch (err) {
      cwvRes = { status: 'error', error: err.message }
    }
  } else {
    console.log('5/5 Skipping PageSpeed Insights (pass --with-cwv to include).')
  }

  // Build consolidated Executive Dashboard
  const a = auditRes.report
  const lines = [
    `# Executive Search Optimization Dashboard — ${SITE_CONFIG.brandName}`,
    '',
    `- **Generated:** ${new Date().toISOString()}`,
    `- **Domain:** ${a.siteUrl}`,
    `- **Sitemap Coverage Crawled:** ${a.stats.crawledPages}/${a.stats.sitemapUrls} URLs`,
    '',
    '## 1. 4-Pillar Score Summary',
    '| Pillar | Score | Key Signal |',
    '| --- | ---: | --- |',
    `| **Overall** | **${a.scores.overall} / 100** | P0 Issues: ${a.stats.criticalIssues} • Warnings: ${a.stats.warningIssues} |`,
    `| **SEO** | ${a.scores.seo} / 100 | Avg TTFB: ${a.stats.avgTtfbMs}ms • Orphans: ${a.siteWideChecks.orphanPages.length} |`,
    `| **AIO** | ${a.scores.aio} / 100 | \`llms.txt\` parity: ${llmsRes.report.coveredInCombined}/${llmsRes.report.coreSitemapUrls} • Text/HTML: ${a.stats.avgTextHtmlRatio}% |`,
    `| **AEO** | ${a.scores.aeo} / 100 | FAQ/Q&A schema + question heading coverage |`,
    `| **GEO** | ${a.scores.geo} / 100 | ${a.stats.locationPages} location hub pages + NJ/FL entity graph |`,
    '',
    '## 2. Google Search Console Status',
  ]

  if (gscRes.status === 'ok') {
    const cur = gscRes.report.analytics.totals.current
    const idxPass = gscRes.report.inspections.filter((i) => i.verdict === 'PASS').length
    lines.push(`- **Property:** \`${gscRes.report.property.siteUrl}\``)
    lines.push(
      `- **${days}-Day Performance:** ${formatNum(cur.clicks)} clicks | ${formatNum(cur.impressions)} impressions | CTR ${formatPct(cur.ctr)} | Avg Pos ${formatNum(cur.position, 1)}`,
    )
    lines.push(
      `- **Priority URL Inspection:** ${idxPass}/${gscRes.report.inspections.length} indexed`,
    )
    lines.push(
      `- **Quick-Win Keywords Found (Pos 4–20):** ${gscRes.report.analytics.quickWins.length}`,
    )
    lines.push(`- **Detailed Report:** \`search-ops/reports/latest-gsc.md\``)
  } else if (gscRes.status === 'unconfigured') {
    lines.push(
      '- **Pending Connection:** Drop your Google Service Account JSON in `search-ops/credentials/gsc-service-account.json` and run `npm run ops:check`.',
    )
  } else {
    lines.push(`- **Error:** ${gscRes.error}`)
  }
  lines.push('')

  lines.push('## 3. Bing Webmaster Tools & IndexNow Status')
  lines.push(
    `- **IndexNow Live Verification:** ${a.infrastructure.indexNowVerified ? 'PASS' : 'FAIL'}`,
  )
  if (bingRes.status === 'ok') {
    const latestCrawl = bingRes.report.crawlStats.at(-1)
    lines.push(`- **Bing Property:** \`${bingRes.report.siteUrl}\``)
    lines.push(
      `- **Daily URL Quota Remaining:** ${formatNum(bingRes.report.quota?.DailyQuota)}`,
    )
    if (latestCrawl) {
      lines.push(
        `- **Latest Bingbot Snapshot (${latestCrawl.date}):** ${formatNum(latestCrawl.inIndex)} in index | ${formatNum(latestCrawl.crawledPages)} crawled | ${formatNum(latestCrawl.crawlErrors)} errors`,
      )
    }
    lines.push(`- **Bing Crawl Issues:** ${bingRes.report.crawlIssues.length}`)
    lines.push(`- **Detailed Report:** \`search-ops/reports/latest-bing.md\``)
  } else if (bingRes.status === 'unconfigured') {
    lines.push(
      '- **Pending Connection:** Set `BING_WEBMASTER_API_KEY` in `search-ops/.env` and run `npm run ops:check`.',
    )
  } else {
    lines.push(`- **Error:** ${bingRes.error}`)
  }
  lines.push('')

  if (cwvRes.status === 'ok') {
    lines.push('## 4. Core Web Vitals Snapshot')
    for (const r of cwvRes.results) {
      const shortPath = r.url.replace(a.siteUrl, '') || '/'
      if (r.error) {
        lines.push(`- \`${shortPath}\` (${r.strategy}): ERROR (${r.error})`)
      } else {
        lines.push(
          `- \`${shortPath}\` (${r.strategy}): Perf **${r.scores.performance}** | SEO **${r.scores.seo}** | LCP ${r.vitals.lcp} | CLS ${r.vitals.cls}`,
        )
      }
    }
    lines.push('')
  }

  lines.push('## Prioritized Next Actions')
  if (a.actionItems.length === 0 && llmsRes.report.missingInEither.length === 0) {
    lines.push('- All core SEO, AIO, AEO, and GEO technical checks passed.')
  } else {
    for (const item of a.actionItems.slice(0, 12)) {
      lines.push(`- **[${item.priority} • ${item.pillar}]** ${item.issue}`)
    }
  }
  lines.push('')
  lines.push('## Generated Detail Reports')
  lines.push('- `search-ops/reports/latest-audit-4pillar.md`')
  lines.push('- `search-ops/reports/latest-llms-parity.md`')
  if (gscRes.status === 'ok') lines.push('- `search-ops/reports/latest-gsc.md`')
  if (bingRes.status === 'ok') lines.push('- `search-ops/reports/latest-bing.md`')
  if (cwvRes.status === 'ok') lines.push('- `search-ops/reports/latest-cwv.md`')
  lines.push('')

  const markdown = lines.join('\n')
  const dashboardData = {
    startedAt,
    completedAt: new Date().toISOString(),
    scores: a.scores,
    stats: a.stats,
    llmsParity: llmsRes.report,
    gscStatus: gscRes.status,
    bingStatus: bingRes.status,
    cwvStatus: cwvRes.status,
  }
  const files = writeReport('executive-dashboard', { jsonData: dashboardData, markdown })

  await sendOpsNotification({
    title: `Weekly Search Ops Dashboard — Overall ${a.scores.overall}/100`,
    summaryMarkdown: markdown,
    severity: a.stats.criticalIssues > 0 ? 'warning' : 'info',
  })

  return { dashboardData, markdown, files }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const argv = process.argv.slice(2)
  const withCwv = argv.includes('--with-cwv')
  const submit = argv.includes('--submit')
  const daysIdx = argv.indexOf('--days')
  const days = daysIdx !== -1 && argv[daysIdx + 1] ? Number(argv[daysIdx + 1]) : 28

  runWeeklyDeepAudit({ days, withCwv, submit })
    .then(({ markdown, files }) => {
      console.log('\n' + markdown)
      console.log(`Executive Dashboard saved: ${files.latestMdPath}`)
    })
    .catch((err) => {
      console.error(`[WEEKLY AUDIT ERROR] ${err.message}`)
      process.exit(1)
    })
}
