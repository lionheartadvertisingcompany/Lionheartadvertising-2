#!/usr/bin/env node
/**
 * Core Web Vitals & Lighthouse Runner via Google PageSpeed Insights API v5
 *
 * Usage:
 *   node search-ops/optimizers/pagespeed.mjs [--strategy mobile|desktop|both] [--limit 4] [--url <url>]
 */
import { pathToFileURL } from 'node:url'
import { SITE_CONFIG } from '../config.mjs'
import { getRuntimeConfig } from '../lib/env.mjs'
import { writeReport } from '../lib/report-writer.mjs'

const PSI_ENDPOINT = 'https://www.googleapis.com/pagespeedonline/v5/runPagespeed'

export async function runPageSpeedSingle(url, strategy = 'mobile') {
  const cfg = getRuntimeConfig()
  const params = new URLSearchParams({
    url,
    strategy,
  })
  for (const cat of ['performance', 'seo', 'accessibility', 'best-practices']) {
    params.append('category', cat)
  }
  if (cfg.psiApiKey) {
    params.set('key', cfg.psiApiKey)
  }

  const res = await fetch(`${PSI_ENDPOINT}?${params.toString()}`)
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const msg = data?.error?.message || `HTTP ${res.status}`
    throw new Error(`PSI error for ${url} (${strategy}): ${msg}`)
  }

  const cats = data?.lighthouseResult?.categories || {}
  const audits = data?.lighthouseResult?.audits || {}
  const score = (c) => (cats[c]?.score !== undefined && cats[c]?.score !== null ? Math.round(cats[c].score * 100) : null)

  return {
    url,
    strategy,
    scores: {
      performance: score('performance'),
      seo: score('seo'),
      accessibility: score('accessibility'),
      bestPractices: score('best-practices'),
    },
    vitals: {
      lcp: audits['largest-contentful-paint']?.displayValue || 'n/a',
      cls: audits['cumulative-layout-shift']?.displayValue || 'n/a',
      tbt: audits['total-blocking-time']?.displayValue || 'n/a',
      fcp: audits['first-contentful-paint']?.displayValue || 'n/a',
      speedIndex: audits['speed-index']?.displayValue || 'n/a',
      ttfb: audits['server-response-time']?.displayValue || 'n/a',
    },
    fieldDataOverall: data?.loadingExperience?.overall_category || 'NO_CRUX_DATA',
  }
}

export async function runPageSpeedSuite({ urls, strategies = ['mobile'], limit = 4 } = {}) {
  const cfg = getRuntimeConfig()
  const targetUrls =
    urls && urls.length > 0
      ? urls
      : SITE_CONFIG.priorityPaths
          .slice(0, limit)
          .map((p) => `${cfg.siteUrl}${p === '/' ? '/' : p}`)

  const results = []
  for (const u of targetUrls) {
    for (const strat of strategies) {
      try {
        results.push(await runPageSpeedSingle(u, strat))
      } catch (err) {
        results.push({ url: u, strategy: strat, error: err.message })
      }
      // Small delay to be friendly to unauthenticated PSI quotas
      await new Promise((r) => setTimeout(r, 750))
    }
  }

  const mdLines = [
    `# Core Web Vitals & PageSpeed Insights Report — ${SITE_CONFIG.brandName}`,
    '',
    `- **Generated:** ${new Date().toISOString()}`,
    '',
    '| Route | Strategy | Perf | SEO | A11y | BP | LCP | CLS | TBT | FCP | CrUX |',
    '| --- | --- | ---: | ---: | ---: | ---: | --- | --- | --- | --- | --- |',
  ]
  for (const r of results) {
    const shortUrl = r.url.replace(cfg.siteUrl, '') || '/'
    if (r.error) {
      mdLines.push(`| \`${shortUrl}\` | ${r.strategy} | ERR | — | — | — | ${r.error} | — | — | — | — |`)
    } else {
      mdLines.push(
        `| \`${shortUrl}\` | ${r.strategy} | ${r.scores.performance} | ${r.scores.seo} | ${r.scores.accessibility} | ${r.scores.bestPractices} | ${r.vitals.lcp} | ${r.vitals.cls} | ${r.vitals.tbt} | ${r.vitals.fcp} | ${r.fieldDataOverall} |`,
      )
    }
  }
  mdLines.push('')

  const markdown = mdLines.join('\n')
  const files = writeReport('cwv', { jsonData: { generatedAt: new Date().toISOString(), results }, markdown })
  return { results, markdown, files }
}

async function main() {
  const argv = process.argv.slice(2)
  const getFlag = (name, def) => {
    const idx = argv.indexOf(`--${name}`)
    return idx !== -1 && argv[idx + 1] ? argv[idx + 1] : def
  }
  const stratFlag = getFlag('strategy', 'mobile')
  const strategies = stratFlag === 'both' ? ['mobile', 'desktop'] : [stratFlag]
  const limit = Number(getFlag('limit', '4'))
  const urlFlag = getFlag('url', '')

  const { markdown, files } = await runPageSpeedSuite({
    urls: urlFlag ? [urlFlag] : undefined,
    strategies,
    limit,
  })
  console.log(markdown)
  console.log(`Saved report: ${files.latestMdPath}`)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error(`[PSI ERROR] ${err.message}`)
    process.exit(1)
  })
}
