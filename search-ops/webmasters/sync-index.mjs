#!/usr/bin/env node
/**
 * Unified Smart Indexing Sync (Google Search Console + Bing Webmaster + IndexNow)
 *
 * Compares live sitemap.xml against search-ops/state/url-manifest.json and pushes
 * new/changed URLs (or --all URLs) cleanly across all connected webmaster channels.
 *
 * Flags:
 *   --all       Force submit all sitemap URLs (ignores change diff)
 *   --dry-run   Preview what would be submitted without making write API calls
 *   --inspect   Also run GSC URL Inspection on newly submitted URLs
 */
import { pathToFileURL } from 'node:url'
import { SITE_CONFIG } from '../config.mjs'
import { getCredentialStatus, getRuntimeConfig } from '../lib/env.mjs'
import { writeReport } from '../lib/report-writer.mjs'
import {
  diffSitemapAgainstManifest,
  fetchSitemapUrls,
  writeUrlManifest,
} from '../lib/sitemap-parser.mjs'
import {
  resolveBingSiteUrl,
  submitBingSitemap,
  submitBingUrlBatch,
  submitIndexNow,
} from './bing.mjs'
import { inspectUrls, resolveSiteProperty, submitSitemap as submitGscSitemap } from './gsc.mjs'

export async function runSmartIndexSync({
  forceAll = false,
  dryRun = false,
  inspectChanged = false,
} = {}) {
  const cfg = getRuntimeConfig()
  const creds = getCredentialStatus()
  const entries = await fetchSitemapUrls(cfg.sitemapUrl)
  const diff = diffSitemapAgainstManifest(entries)

  const targetEntries = forceAll ? entries : [...diff.added, ...diff.modified]
  const targetUrls = targetEntries.map((e) => e.url)

  const summary = {
    generatedAt: new Date().toISOString(),
    dryRun,
    forceAll,
    sitemapUrl: cfg.sitemapUrl,
    totalSitemapUrls: entries.length,
    diff: {
      added: diff.added.length,
      modified: diff.modified.length,
      unchanged: diff.unchanged.length,
      removed: diff.removed.length,
    },
    targetUrlCount: targetUrls.length,
    channels: {
      indexNow: { status: 'skipped' },
      bingWebmaster: { status: 'skipped' },
      googleSearchConsole: { status: 'skipped' },
    },
  }

  let indexNowOk = false
  let bingOk = false

  // 1. IndexNow (Bing, Copilot, Yandex, Naver, Seznam)
  if (creds.indexNow.configured && targetUrls.length > 0) {
    try {
      const res = await submitIndexNow(targetUrls, { dryRun })
      summary.channels.indexNow = { status: dryRun ? 'dry-run' : 'ok', ...res }
      indexNowOk = !dryRun
    } catch (err) {
      summary.channels.indexNow = { status: 'error', error: err.message }
    }
  } else if (targetUrls.length === 0) {
    summary.channels.indexNow = { status: 'noop', reason: 'No new or modified URLs detected.' }
  }

  // 2. Bing Webmaster Tools API (SubmitUrlBatch + SubmitFeed)
  if (creds.bing.configured) {
    try {
      const site = await resolveBingSiteUrl()
      const batch =
        targetUrls.length > 0
          ? await submitBingUrlBatch(site.siteUrl, targetUrls, { dryRun })
          : { submitted: 0, skipped: 0, noop: true }
      const sitemapRes = dryRun
        ? { dryRun: true, feedUrl: cfg.sitemapUrl }
        : await submitBingSitemap(site.siteUrl, cfg.sitemapUrl)
      summary.channels.bingWebmaster = {
        status: dryRun ? 'dry-run' : 'ok',
        siteUrl: site.siteUrl,
        urlBatch: batch,
        sitemap: sitemapRes,
      }
      bingOk = !dryRun
    } catch (err) {
      summary.channels.bingWebmaster = { status: 'error', error: err.message }
    }
  } else {
    summary.channels.bingWebmaster = {
      status: 'unconfigured',
      reason: 'Set BING_WEBMASTER_API_KEY in search-ops/.env',
    }
  }

  // 3. Google Search Console API (Sitemap submission + optional URL inspection)
  if (creds.gsc.configured) {
    try {
      const prop = await resolveSiteProperty()
      const sm = dryRun
        ? { dryRun: true, feedUrl: cfg.sitemapUrl }
        : await submitGscSitemap(prop.siteUrl, cfg.sitemapUrl)

      let inspections = []
      if (!dryRun && inspectChanged && targetUrls.length > 0) {
        inspections = await inspectUrls(prop.siteUrl, targetUrls.slice(0, 15))
      }

      summary.channels.googleSearchConsole = {
        status: dryRun ? 'dry-run' : 'ok',
        siteUrl: prop.siteUrl,
        sitemap: sm,
        inspections,
      }
    } catch (err) {
      summary.channels.googleSearchConsole = { status: 'error', error: err.message }
    }
  } else {
    summary.channels.googleSearchConsole = {
      status: 'unconfigured',
      reason: 'Add Google Service Account JSON to search-ops/credentials/',
    }
  }

  if (!dryRun && (indexNowOk || bingOk || targetUrls.length === 0)) {
    writeUrlManifest(entries, { indexNowSubmitted: indexNowOk, bingSubmitted: bingOk })
  }

  const md = [
    `# Automated Webmaster Index Sync — ${SITE_CONFIG.brandName}`,
    '',
    `- **Generated:** ${summary.generatedAt}`,
    `- **Mode:** ${dryRun ? 'DRY RUN' : 'LIVE'}${forceAll ? ' (--all)' : ' (smart diff)'}`,
    `- **Sitemap URLs:** ${summary.totalSitemapUrls} (Added: ${summary.diff.added}, Modified: ${summary.diff.modified}, Unchanged: ${summary.diff.unchanged}, Removed: ${summary.diff.removed})`,
    `- **URLs Targeted:** ${summary.targetUrlCount}`,
    '',
    '## Channel Results',
    `- **IndexNow:** \`${summary.channels.indexNow.status}\` ${summary.channels.indexNow.error || (summary.channels.indexNow.submitted !== undefined ? `(${summary.channels.indexNow.submitted} submitted)` : '')}`,
    `- **Bing Webmaster API:** \`${summary.channels.bingWebmaster.status}\` ${summary.channels.bingWebmaster.error || summary.channels.bingWebmaster.reason || ''}`,
    `- **Google Search Console:** \`${summary.channels.googleSearchConsole.status}\` ${summary.channels.googleSearchConsole.error || summary.channels.googleSearchConsole.reason || ''}`,
    '',
  ].join('\n')

  const files = writeReport('index-sync', { jsonData: summary, markdown: md })
  return { summary, markdown: md, files }
}

async function main() {
  const argv = process.argv.slice(2)
  const forceAll = argv.includes('--all')
  const dryRun = argv.includes('--dry-run')
  const inspectChanged = argv.includes('--inspect')

  const { markdown, files } = await runSmartIndexSync({ forceAll, dryRun, inspectChanged })
  console.log(markdown)
  console.log(`Saved report: ${files.latestMdPath}`)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error(`[SYNC ERROR] ${err.message}`)
    process.exit(1)
  })
}
