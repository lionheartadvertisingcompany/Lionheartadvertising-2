#!/usr/bin/env node
/**
 * Bing Webmaster Tools API + IndexNow Automation CLI & Library
 *
 * Why Bing matters for AEO & GEO:
 *   Bing powers Microsoft Copilot and underpins web search discovery used by AI answer engines.
 *
 * Subcommands:
 *   verify                         Verify Bing API key & list verified sites + verify live IndexNow key
 *   indexnow [--all|--url <u...>] [--dry-run]   Push URLs instantly via IndexNow API
 *   quota                          Check Bing URL Submission daily/monthly quota
 *   submit-sitemap [url]           Submit sitemap.xml via Bing SubmitFeed API
 *   submit-urls [--all|--url <u...>] [--dry-run] Submit URLs via Bing SubmitUrlBatch API
 *   report                         Pull Bing quota, feeds, crawl stats, crawl issues, query & page stats
 */
import { pathToFileURL } from 'node:url'
import { SITE_CONFIG } from '../config.mjs'
import { getRuntimeConfig } from '../lib/env.mjs'
import { formatNum, writeReport } from '../lib/report-writer.mjs'
import { fetchSitemapUrls } from '../lib/sitemap-parser.mjs'

const BING_API_BASE = 'https://ssl.bing.com/webmaster/api.svc/json'
const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow'

export function parseBingWcfDate(raw) {
  if (!raw) return null
  if (typeof raw !== 'string') return String(raw)
  const m = raw.match(/\/Date\((-?\d+)(?:[+-]\d{4})?\)\//)
  if (!m) return raw
  const d = new Date(Number(m[1]))
  return Number.isNaN(d.getTime()) ? raw : d.toISOString().slice(0, 10)
}

function requireBingKey() {
  const cfg = getRuntimeConfig()
  if (!cfg.bingApiKey) {
    throw new Error(
      'BING_WEBMASTER_API_KEY is not set. Add it to search-ops/.env (Bing Webmaster Tools -> Settings -> API Access -> API Key).',
    )
  }
  return cfg
}

async function bingRequest(methodName, { httpMethod = 'GET', query = {}, body } = {}) {
  const cfg = requireBingKey()
  const params = new URLSearchParams({ apikey: cfg.bingApiKey })
  for (const [k, v] of Object.entries(query)) {
    if (v !== undefined && v !== null) params.set(k, String(v))
  }
  const url = `${BING_API_BASE}/${methodName}?${params.toString()}`
  const res = await fetch(url, {
    method: httpMethod,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      Accept: 'application/json',
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })

  const text = await res.text()
  let data = {}
  try {
    data = text ? JSON.parse(text) : {}
  } catch {
    data = { raw: text }
  }

  if (!res.ok) {
    const errMsg = data?.Message || data?.ErrorCode || text || `HTTP ${res.status}`
    throw new Error(`Bing Webmaster API error (${res.status}) on ${methodName}: ${errMsg}`)
  }
  return data.d !== undefined ? data.d : data
}

export async function getBingUserSites() {
  const sites = await bingRequest('GetUserSites')
  return Array.isArray(sites) ? sites : []
}

export async function addBingSite(siteUrl) {
  await bingRequest('AddSite', {
    httpMethod: 'POST',
    body: { siteUrl },
  })
  return { siteUrl, addedAt: new Date().toISOString() }
}

export async function verifyBingSite(siteUrl) {
  const res = await bingRequest('VerifySite', {
    httpMethod: 'POST',
    body: { siteUrl },
  })
  return res
}

export async function resolveBingSiteUrl() {
  const cfg = requireBingKey()
  const sites = await getBingUserSites()
  const host = cfg.host.replace(/^www\./i, '').toLowerCase()

  const norm = (u) => String(u || '').toLowerCase().replace(/\/+$/, '')
  const exact = sites.find((s) => norm(s.Url) === norm(cfg.bingSiteUrl) && s.IsVerified)
  if (exact) return { siteUrl: exact.Url, verified: exact.IsVerified, allSites: sites }

  const httpsMatch = sites.find(
    (s) =>
      String(s.Url || '').toLowerCase().startsWith('https://') &&
      String(s.Url || '').toLowerCase().includes(host) &&
      s.IsVerified,
  )
  if (httpsMatch) return { siteUrl: httpsMatch.Url, verified: httpsMatch.IsVerified, allSites: sites }

  const byHost = sites.find((s) => String(s.Url || '').toLowerCase().includes(host))
  if (byHost) return { siteUrl: byHost.Url, verified: byHost.IsVerified, allSites: sites }

  throw new Error(
    `No verified Bing Webmaster property found matching "${host}". Accessible Bing sites: ${
      sites.map((s) => s.Url).join(', ') || '(none)'
    }`,
  )
}

export async function getUrlSubmissionQuota(siteUrl) {
  return await bingRequest('GetUrlSubmissionQuota', { query: { siteUrl } })
}

export async function getBingFeeds(siteUrl) {
  try {
    const feeds = await bingRequest('GetFeeds', { query: { siteUrl } })
    return Array.isArray(feeds) ? feeds : []
  } catch {
    return []
  }
}

export async function submitBingSitemap(siteUrl, feedUrl) {
  const cfg = getRuntimeConfig()
  const targetFeed = feedUrl || cfg.sitemapUrl
  await bingRequest('SubmitFeed', {
    httpMethod: 'POST',
    body: { siteUrl, feedUrl: targetFeed },
  })
  return { siteUrl, feedUrl: targetFeed, submittedAt: new Date().toISOString() }
}

export async function submitBingUrlBatch(siteUrl, urls, { dryRun = false } = {}) {
  const quota = await getUrlSubmissionQuota(siteUrl)
  const dailyRemaining = Number(quota?.DailyQuota ?? 0)

  if (!urls || urls.length === 0) {
    return { submitted: 0, skipped: 0, quota, dryRun, batches: [] }
  }

  const allowedCount = dailyRemaining > 0 ? Math.min(urls.length, dailyRemaining) : urls.length
  const toSubmit = urls.slice(0, allowedCount)
  const skipped = urls.length - toSubmit.length

  if (dryRun) {
    return { submitted: 0, wouldSubmit: toSubmit.length, skipped, quota, dryRun: true, batches: [] }
  }

  const batchSize = 500
  const batches = []
  for (let i = 0; i < toSubmit.length; i += batchSize) {
    const chunk = toSubmit.slice(i, i + batchSize)
    await bingRequest('SubmitUrlBatch', {
      httpMethod: 'POST',
      body: { siteUrl, urlList: chunk },
    })
    batches.push({ count: chunk.length, ok: true })
  }

  return { submitted: toSubmit.length, skipped, quota, dryRun: false, batches }
}

export async function getBingCrawlStats(siteUrl) {
  const rows = await bingRequest('GetCrawlStats', { query: { siteUrl } })
  return (Array.isArray(rows) ? rows : []).map((r) => ({
    date: parseBingWcfDate(r.Date),
    crawledPages: r.CrawledPages ?? 0,
    crawlErrors: r.CrawlErrors ?? 0,
    inIndex: r.InIndex ?? 0,
    inLinks: r.InLinks ?? 0,
    blockedByRobots: r.BlockedByRobotsTxt ?? 0,
    code2xx: r.Code2xx ?? 0,
    code301: r.Code301 ?? 0,
    code302: r.Code302 ?? 0,
    code4xx: r.Code4xx ?? 0,
    code5xx: r.Code5xx ?? 0,
  }))
}

export async function getBingCrawlIssues(siteUrl) {
  try {
    const rows = await bingRequest('GetCrawlIssues', { query: { siteUrl } })
    return Array.isArray(rows) ? rows : []
  } catch {
    return []
  }
}

export async function getBingQueryStats(siteUrl) {
  const rows = await bingRequest('GetQueryStats', { query: { siteUrl } })
  const aggregated = new Map()
  for (const r of Array.isArray(rows) ? rows : []) {
    const q = r.Query || ''
    if (!q) continue
    const prev = aggregated.get(q) || {
      query: q,
      clicks: 0,
      impressions: 0,
      posSum: 0,
      posWeight: 0,
    }
    const impr = Number(r.Impressions || 0)
    const clicks = Number(r.Clicks || 0)
    const avgPos = Number(r.AvgImpressionPosition || 0)
    prev.clicks += clicks
    prev.impressions += impr
    if (avgPos > 0) {
      prev.posSum += avgPos * Math.max(impr, 1)
      prev.posWeight += Math.max(impr, 1)
    }
    aggregated.set(q, prev)
  }
  return [...aggregated.values()]
    .map((v) => ({
      query: v.query,
      clicks: v.clicks,
      impressions: v.impressions,
      ctr: v.impressions > 0 ? v.clicks / v.impressions : 0,
      avgPosition: v.posWeight > 0 ? v.posSum / v.posWeight : 0,
    }))
    .sort((a, b) => b.impressions - a.impressions)
}

export async function getBingPageStats(siteUrl) {
  const rows = await bingRequest('GetPageStats', { query: { siteUrl } })
  const aggregated = new Map()
  for (const r of Array.isArray(rows) ? rows : []) {
    const page = r.Query || r.Url || ''
    if (!page) continue
    const prev = aggregated.get(page) || { page, clicks: 0, impressions: 0 }
    prev.clicks += Number(r.Clicks || 0)
    prev.impressions += Number(r.Impressions || 0)
    aggregated.set(page, prev)
  }
  return [...aggregated.values()].sort((a, b) => b.impressions - a.impressions)
}

export async function getBingRankAndTrafficStats(siteUrl) {
  try {
    const rows = await bingRequest('GetRankAndTrafficStats', { query: { siteUrl } })
    return (Array.isArray(rows) ? rows : []).map((r) => ({
      date: parseBingWcfDate(r.Date),
      clicks: Number(r.Clicks || 0),
      impressions: Number(r.Impressions || 0),
    }))
  } catch {
    return []
  }
}

// --- IndexNow (Works standalone with no Bing API key required!) ---
export async function verifyIndexNowKeyLive() {
  const cfg = getRuntimeConfig()
  const key = cfg.indexNowKey
  const keyLocation = `${cfg.siteUrl}/${key}.txt`
  const res = await fetch(keyLocation, {
    headers: { 'User-Agent': 'LionHeartSearchOps/1.0' },
  })
  if (!res.ok) {
    return { ok: false, keyLocation, status: res.status, reason: `HTTP ${res.status}` }
  }
  const body = (await res.text()).trim()
  const matches = body === key
  return {
    ok: matches,
    keyLocation,
    status: res.status,
    reason: matches ? 'Verified live key file matches INDEXNOW_KEY' : `Key file content mismatch ("${body.slice(0, 40)}")`,
  }
}

export async function submitIndexNow(urls, { dryRun = false, skipVerify = false } = {}) {
  const cfg = getRuntimeConfig()
  const key = cfg.indexNowKey
  const keyLocation = `${cfg.siteUrl}/${key}.txt`

  if (!urls || urls.length === 0) {
    return { ok: true, submitted: 0, dryRun, message: 'No URLs to submit.' }
  }

  let keyCheck = { ok: true, keyLocation }
  if (!skipVerify) {
    keyCheck = await verifyIndexNowKeyLive()
    if (!keyCheck.ok) {
      throw new Error(`IndexNow key verification failed at ${keyLocation}: ${keyCheck.reason}`)
    }
  }

  if (dryRun) {
    return {
      ok: true,
      dryRun: true,
      wouldSubmit: urls.length,
      keyLocation,
      sampleUrls: urls.slice(0, 5),
    }
  }

  const payload = {
    host: cfg.host,
    key,
    keyLocation,
    urlList: urls.slice(0, 10000),
  }

  const res = await fetch(INDEXNOW_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  })

  const text = await res.text().catch(() => '')
  const ok = res.status === 200 || res.status === 202
  if (!ok) {
    throw new Error(`IndexNow submission failed (HTTP ${res.status}): ${text}`)
  }

  return {
    ok: true,
    status: res.status,
    submitted: payload.urlList.length,
    host: cfg.host,
    keyLocation,
    submittedAt: new Date().toISOString(),
  }
}

export function renderBingMarkdown(report) {
  const lines = []
  lines.push(`# Bing Webmaster & IndexNow Report — ${SITE_CONFIG.brandName}`)
  lines.push('')
  lines.push(`- **Generated:** ${report.generatedAt}`)
  lines.push(`- **Bing Property:** \`${report.siteUrl}\``)
  if (report.indexNowVerification) {
    lines.push(
      `- **IndexNow Key Check:** ${report.indexNowVerification.ok ? 'PASS' : 'FAIL'} (${report.indexNowVerification.keyLocation})`,
    )
  }
  if (report.quota) {
    lines.push(
      `- **URL Submission Quota:** Daily = ${formatNum(report.quota.DailyQuota)} | Monthly = ${formatNum(report.quota.MonthlyQuota)}`,
    )
  }
  lines.push('')

  if (report.feeds) {
    lines.push('## Submitted Sitemaps / Feeds')
    if (report.feeds.length === 0) {
      lines.push('- No feeds reported. Run `npm run ops:bing -- submit-sitemap`.')
    } else {
      lines.push('| Feed URL | Status | URL Count | Last Crawled |')
      lines.push('| --- | --- | ---: | --- |')
      for (const f of report.feeds) {
        lines.push(
          `| ${f.Url || 'n/a'} | ${f.Status || 'n/a'} | ${formatNum(f.UrlCount || 0)} | ${parseBingWcfDate(f.LastCrawled) || 'n/a'} |`,
        )
      }
    }
    lines.push('')
  }

  if (report.crawlStats && report.crawlStats.length > 0) {
    const recent = report.crawlStats.slice(-7)
    lines.push('## Recent Bingbot Crawl Stats (Last 7 Entries)')
    lines.push('| Date | Crawled | In Index | Crawl Errors | 2xx | 4xx | 5xx |')
    lines.push('| --- | ---: | ---: | ---: | ---: | ---: | ---: |')
    for (const c of recent) {
      lines.push(
        `| ${c.date} | ${formatNum(c.crawledPages)} | ${formatNum(c.inIndex)} | ${formatNum(c.crawlErrors)} | ${formatNum(c.code2xx)} | ${formatNum(c.code4xx)} | ${formatNum(c.code5xx)} |`,
      )
    }
    lines.push('')
  }

  if (report.crawlIssues && report.crawlIssues.length > 0) {
    lines.push(`## Bing Crawl Issues (${report.crawlIssues.length})`)
    for (const issue of report.crawlIssues.slice(0, 20)) {
      lines.push(`- \`${issue.Url || 'unknown'}\` — ${issue.HttpCode || ''} ${issue.Issues || JSON.stringify(issue)}`)
    }
    lines.push('')
  }

  if (report.queryStats && report.queryStats.length > 0) {
    lines.push('## Top Bing / Copilot Search Queries')
    lines.push('| Query | Impressions | Clicks | Avg Pos |')
    lines.push('| --- | ---: | ---: | ---: |')
    for (const q of report.queryStats.slice(0, 20)) {
      lines.push(
        `| ${q.query} | ${formatNum(q.impressions)} | ${formatNum(q.clicks)} | ${q.avgPosition ? q.avgPosition.toFixed(1) : 'n/a'} |`,
      )
    }
    lines.push('')
  }

  if (report.pageStats && report.pageStats.length > 0) {
    lines.push('## Top Pages in Bing Search')
    lines.push('| Page | Impressions | Clicks |')
    lines.push('| --- | ---: | ---: |')
    for (const p of report.pageStats.slice(0, 15)) {
      lines.push(`| ${p.page} | ${formatNum(p.impressions)} | ${formatNum(p.clicks)} |`)
    }
    lines.push('')
  }

  return lines.join('\n')
}

export async function runBingSuite({ submitSitemap = false } = {}) {
  const cfg = getRuntimeConfig()
  const indexNowVerification = await verifyIndexNowKeyLive()
  const siteInfo = await resolveBingSiteUrl()

  if (submitSitemap) {
    await submitBingSitemap(siteInfo.siteUrl, cfg.sitemapUrl)
  }

  const [quota, feeds, crawlStats, crawlIssues, queryStats, pageStats, trafficStats] =
    await Promise.all([
      getUrlSubmissionQuota(siteInfo.siteUrl),
      getBingFeeds(siteInfo.siteUrl),
      getBingCrawlStats(siteInfo.siteUrl),
      getBingCrawlIssues(siteInfo.siteUrl),
      getBingQueryStats(siteInfo.siteUrl),
      getBingPageStats(siteInfo.siteUrl),
      getBingRankAndTrafficStats(siteInfo.siteUrl),
    ])

  const report = {
    generatedAt: new Date().toISOString(),
    siteUrl: siteInfo.siteUrl,
    verified: siteInfo.verified,
    indexNowVerification,
    quota,
    feeds,
    crawlStats,
    crawlIssues,
    queryStats: queryStats.slice(0, 50),
    pageStats: pageStats.slice(0, 50),
    trafficStats,
  }

  const markdown = renderBingMarkdown(report)
  const files = writeReport('bing', { jsonData: report, markdown })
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
    const idx = await verifyIndexNowKeyLive()
    console.log(`IndexNow Key: ${idx.ok ? 'PASS' : 'FAIL'} — ${idx.reason} (${idx.keyLocation})`)
    if (cfg.bingApiKey) {
      const site = await resolveBingSiteUrl()
      const quota = await getUrlSubmissionQuota(site.siteUrl)
      console.log(`Bing Webmaster API: OK — Matched ${site.siteUrl} (verified: ${site.verified})`)
      console.log(`Bing Quota: Daily=${quota.DailyQuota}, Monthly=${quota.MonthlyQuota}`)
    } else {
      console.log('Bing Webmaster API: NOT CONFIGURED (set BING_WEBMASTER_API_KEY in search-ops/.env)')
    }
    return
  }

  if (cmd === 'indexnow') {
    const urls = flags.url
      ? [flags.url]
      : (await fetchSitemapUrls(cfg.sitemapUrl)).map((e) => e.url)
    const res = await submitIndexNow(urls, { dryRun: Boolean(flags['dry-run']) })
    console.log(JSON.stringify(res, null, 2))
    return
  }

  if (cmd === 'quota') {
    const site = await resolveBingSiteUrl()
    const quota = await getUrlSubmissionQuota(site.siteUrl)
    console.log(JSON.stringify({ siteUrl: site.siteUrl, quota }, null, 2))
    return
  }

  if (cmd === 'add-https') {
    const targetUrl = positional || `${cfg.siteUrl}/`
    try {
      await addBingSite(targetUrl)
      console.log(`Added site in Bing Webmaster Tools: ${targetUrl}`)
    } catch (e) {
      console.log(`AddSite note (${targetUrl}): ${e.message}`)
    }
    try {
      const verifyRes = await verifyBingSite(targetUrl)
      console.log(`VerifySite result (${targetUrl}):`, JSON.stringify(verifyRes))
    } catch (e) {
      console.log(`VerifySite note (${targetUrl}): ${e.message}`)
    }
    const sites = await getBingUserSites()
    const match = sites.find((s) => String(s.Url || '').toLowerCase() === targetUrl.toLowerCase())
    console.log('Matched property state:', JSON.stringify(match || null))
    if (match?.IsVerified) {
      await submitBingSitemap(match.Url, cfg.sitemapUrl)
      console.log(`Submitted sitemap ${cfg.sitemapUrl} under ${match.Url}`)
    }
    return
  }

  if (cmd === 'submit-sitemap') {
    const site = await resolveBingSiteUrl()
    const res = await submitBingSitemap(site.siteUrl, positional || cfg.sitemapUrl)
    console.log(`OK: Submitted sitemap ${res.feedUrl} to Bing Webmaster Tools (${res.siteUrl})`)
    return
  }

  if (cmd === 'submit-urls') {
    const site = await resolveBingSiteUrl()
    const urls = flags.url
      ? [flags.url]
      : (await fetchSitemapUrls(cfg.sitemapUrl)).map((e) => e.url)
    const res = await submitBingUrlBatch(site.siteUrl, urls, { dryRun: Boolean(flags['dry-run']) })
    console.log(JSON.stringify(res, null, 2))
    return
  }

  const { markdown, files } = await runBingSuite({ submitSitemap: Boolean(flags.submit) })
  console.log(markdown)
  console.log(`\nSaved report: ${files.latestMdPath}`)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error(`[BING ERROR] ${err.message}`)
    process.exit(1)
  })
}
