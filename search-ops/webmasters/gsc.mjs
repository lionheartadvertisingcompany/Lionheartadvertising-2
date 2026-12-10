#!/usr/bin/env node
/**
 * Google Search Console Automation CLI & Library
 *
 * Subcommands:
 *   verify                         Verify Service Account auth & list accessible GSC properties
 *   sitemaps                       List sitemaps and error/warning status
 *   submit-sitemap [url]           Submit sitemap.xml to Google Search Console
 *   analytics [--days 28]          Pull search performance, period deltas, quick wins & CTR gaps
 *   inspect [--priority|--all|--url <u...>] [--limit N]  Run URL Inspection API
 *   report [--days 28] [--inspect-limit 15]              Full GSC report (Markdown + JSON)
 */
import { pathToFileURL } from 'node:url'
import { SITE_CONFIG } from '../config.mjs'
import { getRuntimeConfig } from '../lib/env.mjs'
import { getGoogleAccessToken, loadServiceAccountCredentials } from '../lib/google-auth.mjs'
import { formatNum, formatPct, writeReport } from '../lib/report-writer.mjs'
import { fetchSitemapUrls } from '../lib/sitemap-parser.mjs'

const GSC_WEBMASTERS_BASE = 'https://www.googleapis.com/webmasters/v3'
const GSC_INSPECTION_URL = 'https://searchconsole.googleapis.com/v1/urlInspection/index:inspect'
const GSC_SCOPE = 'https://www.googleapis.com/auth/webmasters'

function isoDateDaysAgo(daysAgo) {
  const d = new Date()
  d.setUTCDate(d.getUTCDate() - daysAgo)
  return d.toISOString().slice(0, 10)
}

async function gscFetch(url, { method = 'GET', body } = {}) {
  const token = await getGoogleAccessToken([GSC_SCOPE])
  const res = await fetch(url, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })

  if (res.status === 204) return { ok: true }
  const text = await res.text()
  let data = {}
  try {
    data = text ? JSON.parse(text) : {}
  } catch {
    data = { raw: text }
  }

  if (!res.ok) {
    const msg = data?.error?.message || text || `HTTP ${res.status}`
    throw new Error(`GSC API error (${res.status}) on ${method} ${url}: ${msg}`)
  }
  return data
}

export async function listProperties() {
  const data = await gscFetch(`${GSC_WEBMASTERS_BASE}/sites`)
  return data.siteEntry || []
}

export async function resolveSiteProperty() {
  const cfg = getRuntimeConfig()
  const sites = await listProperties()

  if (cfg.gscSiteUrl) {
    const exact = sites.find((s) => s.siteUrl === cfg.gscSiteUrl)
    if (exact) return { siteUrl: exact.siteUrl, permissionLevel: exact.permissionLevel, allSites: sites }
    // Try forgiving trailing slash match
    const normalizedTarget = cfg.gscSiteUrl.replace(/\/+$/, '')
    const fuzzy = sites.find((s) => s.siteUrl.replace(/\/+$/, '') === normalizedTarget)
    if (fuzzy) return { siteUrl: fuzzy.siteUrl, permissionLevel: fuzzy.permissionLevel, allSites: sites }
    throw new Error(
      `Configured GSC_SITE_URL="${cfg.gscSiteUrl}" not found in properties accessible to this Service Account. Accessible properties: ${
        sites.map((s) => s.siteUrl).join(', ') || '(none — add the service account email as Full User in Google Search Console)'
      }`,
    )
  }

  // Auto-detect sc-domain first, then https://host/
  const host = cfg.host.replace(/^www\./i, '')
  const preferredOrder = [
    `sc-domain:${host}`,
    `https://${host}/`,
    `https://www.${host}/`,
    `http://${host}/`,
  ]
  for (const candidate of preferredOrder) {
    const match = sites.find((s) => s.siteUrl.toLowerCase() === candidate.toLowerCase())
    if (match) {
      return { siteUrl: match.siteUrl, permissionLevel: match.permissionLevel, allSites: sites }
    }
  }

  const partial = sites.find((s) => s.siteUrl.toLowerCase().includes(host.toLowerCase()))
  if (partial) {
    return { siteUrl: partial.siteUrl, permissionLevel: partial.permissionLevel, allSites: sites }
  }

  const creds = loadServiceAccountCredentials()
  throw new Error(
    `No Google Search Console property matching "${host}" is shared with service account "${creds.clientEmail}". Go to Search Console -> Settings -> Users and permissions -> Add user -> grant Full/Owner access to ${creds.clientEmail}.`,
  )
}

export async function listSitemaps(siteUrl) {
  const encoded = encodeURIComponent(siteUrl)
  const data = await gscFetch(`${GSC_WEBMASTERS_BASE}/sites/${encoded}/sitemaps`)
  return data.sitemap || []
}

export async function submitSitemap(siteUrl, feedUrl) {
  const cfg = getRuntimeConfig()
  const targetFeed = feedUrl || cfg.sitemapUrl
  const encodedSite = encodeURIComponent(siteUrl)
  const encodedFeed = encodeURIComponent(targetFeed)
  await gscFetch(`${GSC_WEBMASTERS_BASE}/sites/${encodedSite}/sitemaps/${encodedFeed}`, {
    method: 'PUT',
  })
  return { siteUrl, feedUrl: targetFeed, submittedAt: new Date().toISOString() }
}

export async function querySearchAnalytics(
  siteUrl,
  { startDate, endDate, dimensions = [], rowLimit = 100, startRow = 0, type = 'web', dataState = 'all' },
) {
  const encoded = encodeURIComponent(siteUrl)
  const data = await gscFetch(`${GSC_WEBMASTERS_BASE}/sites/${encoded}/searchAnalytics/query`, {
    method: 'POST',
    body: {
      startDate,
      endDate,
      dimensions,
      rowLimit,
      startRow,
      type,
      dataState,
    },
  })
  return data.rows || []
}

export async function getPerformanceReport(siteUrl, days = 28) {
  // GSC data typically lags by ~2 days for finalized metrics, but dataState:'all' includes fresh data
  const endDate = isoDateDaysAgo(1)
  const startDate = isoDateDaysAgo(days)
  const prevEndDate = isoDateDaysAgo(days + 1)
  const prevStartDate = isoDateDaysAgo(days * 2)

  const [currTotalsRows, prevTotalsRows, queries, pages, devices, countries] = await Promise.all([
    querySearchAnalytics(siteUrl, { startDate, endDate, dimensions: [], rowLimit: 1 }),
    querySearchAnalytics(siteUrl, { startDate: prevStartDate, endDate: prevEndDate, dimensions: [], rowLimit: 1 }),
    querySearchAnalytics(siteUrl, { startDate, endDate, dimensions: ['query'], rowLimit: 250 }),
    querySearchAnalytics(siteUrl, { startDate, endDate, dimensions: ['page'], rowLimit: 100 }),
    querySearchAnalytics(siteUrl, { startDate, endDate, dimensions: ['device'], rowLimit: 10 }),
    querySearchAnalytics(siteUrl, { startDate, endDate, dimensions: ['country'], rowLimit: 15 }),
  ])

  const zero = { clicks: 0, impressions: 0, ctr: 0, position: 0 }
  const current = currTotalsRows[0] || zero
  const previous = prevTotalsRows[0] || zero

  const pctDelta = (cur, prev) => (prev > 0 ? ((cur - prev) / prev) * 100 : null)

  // Brand vs Non-Brand
  let brandClicks = 0
  let brandImpressions = 0
  let nonBrandClicks = 0
  let nonBrandImpressions = 0

  const quickWins = []
  const localIntentQueries = []
  const geoRegex = new RegExp(
    SITE_CONFIG.entity.targetGeoTowns.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') +
      '|monmouth|nj|new jersey|delray|boca|palm beach|near me',
    'i',
  )

  for (const row of queries) {
    const q = row.keys?.[0] || ''
    const isBrand = SITE_CONFIG.brandPatterns.some((re) => re.test(q))
    if (isBrand) {
      brandClicks += row.clicks
      brandImpressions += row.impressions
    } else {
      nonBrandClicks += row.clicks
      nonBrandImpressions += row.impressions
    }

    if (
      !isBrand &&
      row.position >= SITE_CONFIG.thresholds.quickWinMinPos &&
      row.position <= SITE_CONFIG.thresholds.quickWinMaxPos &&
      row.impressions >= SITE_CONFIG.thresholds.quickWinMinImpressions
    ) {
      quickWins.push({
        query: q,
        clicks: row.clicks,
        impressions: row.impressions,
        ctr: row.ctr,
        position: row.position,
      })
    }

    if (geoRegex.test(q)) {
      localIntentQueries.push({
        query: q,
        clicks: row.clicks,
        impressions: row.impressions,
        ctr: row.ctr,
        position: row.position,
      })
    }
  }

  quickWins.sort((a, b) => b.impressions - a.impressions)
  localIntentQueries.sort((a, b) => b.impressions - a.impressions)

  // Low-CTR high-impression pages (prime title/meta/AEO rewrite candidates)
  const lowCtrPages = pages
    .filter((p) => p.impressions >= 50 && p.ctr < 0.025)
    .map((p) => ({
      page: p.keys?.[0] || '',
      clicks: p.clicks,
      impressions: p.impressions,
      ctr: p.ctr,
      position: p.position,
    }))
    .sort((a, b) => b.impressions - a.impressions)

  return {
    period: { startDate, endDate, prevStartDate, prevEndDate, days },
    totals: {
      current,
      previous,
      deltas: {
        clicksPct: pctDelta(current.clicks, previous.clicks),
        impressionsPct: pctDelta(current.impressions, previous.impressions),
        positionDiff:
          previous.position > 0 && current.position > 0 ? current.position - previous.position : null,
      },
    },
    brandSplit: {
      brand: { clicks: brandClicks, impressions: brandImpressions },
      nonBrand: { clicks: nonBrandClicks, impressions: nonBrandImpressions },
    },
    topQueries: queries.slice(0, 25).map((r) => ({
      query: r.keys?.[0],
      clicks: r.clicks,
      impressions: r.impressions,
      ctr: r.ctr,
      position: r.position,
    })),
    topPages: pages.slice(0, 25).map((r) => ({
      page: r.keys?.[0],
      clicks: r.clicks,
      impressions: r.impressions,
      ctr: r.ctr,
      position: r.position,
    })),
    quickWins: quickWins.slice(0, 25),
    lowCtrPages: lowCtrPages.slice(0, 15),
    localIntentQueries: localIntentQueries.slice(0, 25),
    devices: devices.map((r) => ({
      device: r.keys?.[0],
      clicks: r.clicks,
      impressions: r.impressions,
      ctr: r.ctr,
      position: r.position,
    })),
    countries: countries.slice(0, 10).map((r) => ({
      country: r.keys?.[0],
      clicks: r.clicks,
      impressions: r.impressions,
      ctr: r.ctr,
      position: r.position,
    })),
  }
}

export async function inspectUrl(siteUrl, inspectionUrl) {
  const data = await gscFetch(GSC_INSPECTION_URL, {
    method: 'POST',
    body: {
      inspectionUrl,
      siteUrl,
      languageCode: 'en-US',
    },
  })
  const idx = data?.inspectionResult?.indexStatusResult || {}
  const rich = data?.inspectionResult?.richResultsResult || {}
  return {
    url: inspectionUrl,
    verdict: idx.verdict || 'UNKNOWN',
    coverageState: idx.coverageState || 'Unknown',
    indexingState: idx.indexingState || 'Unknown',
    robotsTxtState: idx.robotsTxtState || 'Unknown',
    pageFetchState: idx.pageFetchState || 'Unknown',
    crawledAs: idx.crawledAs || 'Unknown',
    lastCrawlTime: idx.lastCrawlTime || null,
    userCanonical: idx.userCanonical || null,
    googleCanonical: idx.googleCanonical || null,
    canonicalMismatch:
      Boolean(idx.userCanonical && idx.googleCanonical) &&
      idx.userCanonical.replace(/\/+$/, '') !== idx.googleCanonical.replace(/\/+$/, ''),
    richResultVerdict: rich.verdict || 'NONE',
    richResultTypes: (rich.detectedItems || []).map((i) => i.richResultType),
    inspectionLink: data?.inspectionResult?.inspectionResultLink || null,
  }
}

export async function inspectUrls(siteUrl, urls, { delayMs = 350 } = {}) {
  const results = []
  for (let i = 0; i < urls.length; i++) {
    const url = urls[i]
    try {
      const res = await inspectUrl(siteUrl, url)
      results.push(res)
    } catch (err) {
      results.push({
        url,
        verdict: 'ERROR',
        coverageState: err.message,
        error: err.message,
      })
    }
    if (i < urls.length - 1 && delayMs > 0) {
      await new Promise((r) => setTimeout(r, delayMs))
    }
  }
  return results
}

export function renderGscMarkdown(report) {
  const lines = []
  lines.push(`# Google Search Console Report — ${SITE_CONFIG.brandName}`)
  lines.push('')
  lines.push(`- **Generated:** ${report.generatedAt}`)
  lines.push(`- **GSC Property:** \`${report.property.siteUrl}\` (${report.property.permissionLevel})`)
  if (report.analytics) {
    lines.push(
      `- **Analytics Window:** ${report.analytics.period.startDate} to ${report.analytics.period.endDate} (${report.analytics.period.days} days)`,
    )
  }
  lines.push('')

  if (report.sitemaps) {
    lines.push('## Sitemaps Status')
    if (report.sitemaps.length === 0) {
      lines.push('- No sitemaps submitted yet. Run `npm run ops:gsc:sitemap`.')
    } else {
      lines.push('| Sitemap | Last Submitted | Last Downloaded | Warnings | Errors | Contents |')
      lines.push('| --- | --- | --- | ---: | ---: | --- |')
      for (const sm of report.sitemaps) {
        const contents = (sm.contents || [])
          .map((c) => `${c.type}: ${c.submitted || 0} sub / ${c.indexed || 0} idx`)
          .join(', ')
        lines.push(
          `| ${sm.path} | ${sm.lastSubmitted || 'n/a'} | ${sm.lastDownloaded || 'n/a'} | ${sm.warnings || 0} | ${sm.errors || 0} | ${contents || 'n/a'} |`,
        )
      }
    }
    lines.push('')
  }

  if (report.analytics) {
    const { current, previous, deltas } = report.analytics.totals
    const fmtDelta = (v) =>
      v === null || v === undefined ? 'n/a' : `${v >= 0 ? '+' : ''}${v.toFixed(1)}%`

    lines.push('## Search Performance Summary')
    lines.push('| Metric | Current Period | Previous Period | Change |')
    lines.push('| --- | ---: | ---: | ---: |')
    lines.push(
      `| Clicks | ${formatNum(current.clicks)} | ${formatNum(previous.clicks)} | ${fmtDelta(deltas.clicksPct)} |`,
    )
    lines.push(
      `| Impressions | ${formatNum(current.impressions)} | ${formatNum(previous.impressions)} | ${fmtDelta(deltas.impressionsPct)} |`,
    )
    lines.push(`| CTR | ${formatPct(current.ctr)} | ${formatPct(previous.ctr)} | — |`)
    lines.push(
      `| Avg Position | ${formatNum(current.position, 1)} | ${formatNum(previous.position, 1)} | ${
        deltas.positionDiff === null ? 'n/a' : `${deltas.positionDiff > 0 ? '+' : ''}${deltas.positionDiff.toFixed(1)}`
      } |`,
    )
    lines.push('')
    lines.push(
      `- **Brand vs Non-Brand:** Brand = ${formatNum(report.analytics.brandSplit.brand.clicks)} clicks (${formatNum(report.analytics.brandSplit.brand.impressions)} impr) | Non-Brand = ${formatNum(report.analytics.brandSplit.nonBrand.clicks)} clicks (${formatNum(report.analytics.brandSplit.nonBrand.impressions)} impr)`,
    )
    lines.push('')

    if (report.analytics.quickWins.length > 0) {
      lines.push('## SEO / AEO Quick-Win Keywords (Non-Brand Pos 4–20)')
      lines.push('| Query | Impressions | Clicks | CTR | Avg Pos |')
      lines.push('| --- | ---: | ---: | ---: | ---: |')
      for (const q of report.analytics.quickWins.slice(0, 15)) {
        lines.push(
          `| ${q.query} | ${formatNum(q.impressions)} | ${formatNum(q.clicks)} | ${formatPct(q.ctr)} | ${q.position.toFixed(1)} |`,
        )
      }
      lines.push('')
    }

    if (report.analytics.lowCtrPages.length > 0) {
      lines.push('## Low-CTR Pages (Title / Meta / FAQ Rich Snippet Opportunities)')
      lines.push('| Page | Impressions | Clicks | CTR | Avg Pos |')
      lines.push('| --- | ---: | ---: | ---: | ---: |')
      for (const p of report.analytics.lowCtrPages.slice(0, 10)) {
        lines.push(
          `| ${p.page} | ${formatNum(p.impressions)} | ${formatNum(p.clicks)} | ${formatPct(p.ctr)} | ${p.position.toFixed(1)} |`,
        )
      }
      lines.push('')
    }

    if (report.analytics.topQueries.length > 0) {
      lines.push('## Top Queries')
      lines.push('| Query | Clicks | Impressions | CTR | Avg Pos |')
      lines.push('| --- | ---: | ---: | ---: | ---: |')
      for (const q of report.analytics.topQueries.slice(0, 15)) {
        lines.push(
          `| ${q.query} | ${formatNum(q.clicks)} | ${formatNum(q.impressions)} | ${formatPct(q.ctr)} | ${q.position.toFixed(1)} |`,
        )
      }
      lines.push('')
    }

    if (report.analytics.topPages.length > 0) {
      lines.push('## Top Pages')
      lines.push('| Page | Clicks | Impressions | CTR | Avg Pos |')
      lines.push('| --- | ---: | ---: | ---: | ---: |')
      for (const p of report.analytics.topPages.slice(0, 15)) {
        lines.push(
          `| ${p.page} | ${formatNum(p.clicks)} | ${formatNum(p.impressions)} | ${formatPct(p.ctr)} | ${p.position.toFixed(1)} |`,
        )
      }
      lines.push('')
    }
  }

  if (report.inspections && report.inspections.length > 0) {
    const indexed = report.inspections.filter((r) => r.verdict === 'PASS').length
    const issues = report.inspections.filter((r) => r.verdict !== 'PASS' || r.canonicalMismatch)
    lines.push(`## URL Inspection Results (${indexed}/${report.inspections.length} Indexed)`)
    lines.push('| URL | Verdict | Coverage State | Last Crawl | Canonical Match | Rich Results |')
    lines.push('| --- | --- | --- | --- | --- | --- |')
    for (const r of report.inspections) {
      const shortUrl = r.url.replace(SITE_CONFIG.siteUrl, '') || '/'
      const canonStatus = r.canonicalMismatch ? `MISMATCH (${r.googleCanonical})` : 'OK'
      const rich = (r.richResultTypes || []).join(', ') || '—'
      lines.push(
        `| ${shortUrl} | ${r.verdict} | ${r.coverageState} | ${r.lastCrawlTime ? r.lastCrawlTime.slice(0, 10) : 'n/a'} | ${canonStatus} | ${rich} |`,
      )
    }
    lines.push('')
    if (issues.length > 0) {
      lines.push(`> **Action Required:** ${issues.length} inspected URL(s) are not yet indexed or have canonical mismatches.`)
      lines.push('')
    }
  }

  return lines.join('\n')
}

export async function runGscSuite({ days = 28, inspectMode = 'priority', inspectLimit = 15, submit = false } = {}) {
  const cfg = getRuntimeConfig()
  const property = await resolveSiteProperty()

  let submission = null
  if (submit) {
    submission = await submitSitemap(property.siteUrl, cfg.sitemapUrl)
  }

  const [sitemaps, analytics] = await Promise.all([
    listSitemaps(property.siteUrl),
    getPerformanceReport(property.siteUrl, days),
  ])

  let inspectTargets = []
  if (inspectMode === 'all') {
    const entries = await fetchSitemapUrls(cfg.sitemapUrl)
    inspectTargets = entries.map((e) => e.url).slice(0, inspectLimit)
  } else if (inspectMode === 'priority') {
    inspectTargets = SITE_CONFIG.priorityPaths
      .map((p) => `${cfg.siteUrl}${p === '/' ? '/' : p}`)
      .slice(0, inspectLimit)
  }

  const inspections = inspectTargets.length > 0 ? await inspectUrls(property.siteUrl, inspectTargets) : []

  const report = {
    generatedAt: new Date().toISOString(),
    property: { siteUrl: property.siteUrl, permissionLevel: property.permissionLevel },
    submission,
    sitemaps,
    analytics,
    inspections,
  }

  const markdown = renderGscMarkdown(report)
  const files = writeReport('gsc', { jsonData: report, markdown })
  return { report, markdown, files }
}

// --- CLI Entrypoint ---
function parseCliArgs(argv) {
  const args = { cmd: argv[0] || 'report', flags: {} }
  for (let i = 1; i < argv.length; i++) {
    const a = argv[i]
    if (a.startsWith('--')) {
      const key = a.slice(2)
      const next = argv[i + 1]
      if (next && !next.startsWith('--')) {
        args.flags[key] = next
        i++
      } else {
        args.flags[key] = true
      }
    } else if (!args.positional) {
      args.positional = a
    }
  }
  return args
}

async function main() {
  const { cmd, flags, positional } = parseCliArgs(process.argv.slice(2))
  const cfg = getRuntimeConfig()

  if (cmd === 'verify') {
    const creds = loadServiceAccountCredentials()
    const prop = await resolveSiteProperty()
    console.log(`OK: Authenticated as ${creds.clientEmail}`)
    console.log(`Matched GSC Property: ${prop.siteUrl} (${prop.permissionLevel})`)
    console.log(`Total accessible properties: ${prop.allSites.length}`)
    return
  }

  if (cmd === 'sitemaps') {
    const prop = await resolveSiteProperty()
    const sitemaps = await listSitemaps(prop.siteUrl)
    console.log(`GSC Sitemaps for ${prop.siteUrl}:`)
    console.log(JSON.stringify(sitemaps, null, 2))
    return
  }

  if (cmd === 'submit-sitemap') {
    const prop = await resolveSiteProperty()
    const feed = positional || cfg.sitemapUrl
    const res = await submitSitemap(prop.siteUrl, feed)
    console.log(`OK: Submitted sitemap ${res.feedUrl} to GSC property ${res.siteUrl}`)
    return
  }

  if (cmd === 'analytics') {
    const days = Number(flags.days || 28)
    const prop = await resolveSiteProperty()
    const analytics = await getPerformanceReport(prop.siteUrl, days)
    const report = {
      generatedAt: new Date().toISOString(),
      property: { siteUrl: prop.siteUrl, permissionLevel: prop.permissionLevel },
      analytics,
    }
    const md = renderGscMarkdown(report)
    const files = writeReport('gsc-analytics', { jsonData: report, markdown: md })
    console.log(md)
    console.log(`\nSaved: ${files.latestMdPath}`)
    return
  }

  if (cmd === 'inspect') {
    const prop = await resolveSiteProperty()
    let targets = []
    if (flags.url) {
      targets = [flags.url]
    } else if (flags.all) {
      const entries = await fetchSitemapUrls(cfg.sitemapUrl)
      targets = entries.map((e) => e.url)
      if (flags.limit) targets = targets.slice(0, Number(flags.limit))
    } else {
      const limit = Number(flags.limit || 15)
      targets = SITE_CONFIG.priorityPaths
        .map((p) => `${cfg.siteUrl}${p === '/' ? '/' : p}`)
        .slice(0, limit)
    }
    console.log(`Inspecting ${targets.length} URL(s) in GSC (${prop.siteUrl})...`)
    const inspections = await inspectUrls(prop.siteUrl, targets)
    const report = {
      generatedAt: new Date().toISOString(),
      property: { siteUrl: prop.siteUrl, permissionLevel: prop.permissionLevel },
      inspections,
    }
    const md = renderGscMarkdown(report)
    const files = writeReport('gsc-inspect', { jsonData: report, markdown: md })
    console.log(md)
    console.log(`\nSaved: ${files.latestMdPath}`)
    return
  }

  // Default: full report
  const days = Number(flags.days || 28)
  const inspectLimit = Number(flags['inspect-limit'] || 15)
  const inspectMode = flags['no-inspect'] ? 'none' : flags.all ? 'all' : 'priority'
  const { markdown, files } = await runGscSuite({
    days,
    inspectMode,
    inspectLimit,
    submit: Boolean(flags.submit),
  })
  console.log(markdown)
  console.log(`\nSaved report: ${files.latestMdPath}`)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error(`[GSC ERROR] ${err.message}`)
    process.exit(1)
  })
}
