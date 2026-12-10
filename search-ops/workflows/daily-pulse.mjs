#!/usr/bin/env node
/**
 * Daily Automated Webmaster Pulse
 * 1. Verifies uptime of homepage, sitemap.xml, robots.txt, llms.txt, llms-full.txt
 * 2. Diffs sitemap.xml against last manifest & submits any new/changed URLs via IndexNow + Bing + GSC
 * 3. Writes search-ops/reports/latest-daily-pulse.md and sends alert on any failure
 *
 * Usage:
 *   npm run ops:daily
 *   node search-ops/workflows/daily-pulse.mjs --dry-run
 */
import { pathToFileURL } from 'node:url'
import { SITE_CONFIG } from '../config.mjs'
import { getRuntimeConfig } from '../lib/env.mjs'
import { sendOpsNotification } from '../lib/notify.mjs'
import { writeReport } from '../lib/report-writer.mjs'
import { runSmartIndexSync } from '../webmasters/sync-index.mjs'

async function checkEndpoint(label, url) {
  const started = performance.now()
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'LionHeartSearchOpsPulse/1.0' },
    })
    return {
      label,
      url,
      ok: res.ok,
      status: res.status,
      ms: Math.round(performance.now() - started),
    }
  } catch (err) {
    return {
      label,
      url,
      ok: false,
      status: 0,
      ms: Math.round(performance.now() - started),
      error: err.message,
    }
  }
}

export async function runDailyPulse({ dryRun = false, forceAll = false } = {}) {
  const cfg = getRuntimeConfig()

  const endpoints = await Promise.all([
    checkEndpoint('Homepage', `${cfg.siteUrl}/`),
    checkEndpoint('Sitemap XML', cfg.sitemapUrl),
    checkEndpoint('Robots TXT', cfg.robotsUrl),
    checkEndpoint('llms.txt', cfg.llmsUrl),
    checkEndpoint('llms-full.txt', cfg.llmsFullUrl),
    checkEndpoint('IndexNow Key', `${cfg.siteUrl}/${cfg.indexNowKey}.txt`),
  ])

  const failedEndpoints = endpoints.filter((e) => !e.ok)
  const syncResult = await runSmartIndexSync({ forceAll, dryRun, inspectChanged: true })

  const severity =
    failedEndpoints.length > 0 ||
    syncResult.summary.channels.indexNow.status === 'error' ||
    syncResult.summary.channels.bingWebmaster.status === 'error' ||
    syncResult.summary.channels.googleSearchConsole.status === 'error'
      ? 'warning'
      : 'info'

  const mdLines = [
    `# Daily Search Ops Pulse — ${SITE_CONFIG.brandName}`,
    '',
    `- **Run Time:** ${new Date().toISOString()}`,
    `- **Status:** ${severity === 'info' ? 'HEALTHY' : 'ATTENTION REQUIRED'}`,
    '',
    '## Core Discovery Endpoints',
    '| Endpoint | Status | Latency |',
    '| --- | --- | ---: |',
    ...endpoints.map(
      (e) => `| ${e.label} | ${e.ok ? `OK (${e.status})` : `FAIL (${e.status || e.error})`} | ${e.ms}ms |`,
    ),
    '',
    '## Webmaster Indexing Sync',
    `- **Sitemap Total:** ${syncResult.summary.totalSitemapUrls} | **Targeted:** ${syncResult.summary.targetUrlCount} (Added: ${syncResult.summary.diff.added}, Modified: ${syncResult.summary.diff.modified})`,
    `- **IndexNow:** \`${syncResult.summary.channels.indexNow.status}\``,
    `- **Bing Webmaster:** \`${syncResult.summary.channels.bingWebmaster.status}\``,
    `- **Google Search Console:** \`${syncResult.summary.channels.googleSearchConsole.status}\``,
    '',
  ]

  const markdown = mdLines.join('\n')
  const files = writeReport('daily-pulse', {
    jsonData: { generatedAt: new Date().toISOString(), severity, endpoints, sync: syncResult.summary },
    markdown,
  })

  if (severity !== 'info') {
    await sendOpsNotification({
      title: 'Daily Search Ops Pulse detected an issue',
      summaryMarkdown: markdown,
      severity,
    })
  }

  return { severity, endpoints, sync: syncResult.summary, markdown, files }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dryRun = process.argv.includes('--dry-run')
  const forceAll = process.argv.includes('--all')
  runDailyPulse({ dryRun, forceAll })
    .then(({ markdown, files }) => {
      console.log(markdown)
      console.log(`Saved report: ${files.latestMdPath}`)
    })
    .catch((err) => {
      console.error(`[DAILY PULSE ERROR] ${err.message}`)
      process.exit(1)
    })
}
