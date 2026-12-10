#!/usr/bin/env node
/**
 * 4-Pillar Live Site Auditor: SEO + AIO + AEO + GEO
 * Crawls every route in live sitemap.xml + robots.txt + llms.txt + llms-full.txt + verification files.
 *
 * Usage:
 *   node search-ops/optimizers/audit-seo-aio-aeo-geo.mjs [--limit N] [--concurrency 5]
 */
import { pathToFileURL } from 'node:url'
import { SITE_CONFIG } from '../config.mjs'
import { getRuntimeConfig } from '../lib/env.mjs'
import { formatNum, writeReport } from '../lib/report-writer.mjs'
import { fetchSitemapUrls } from '../lib/sitemap-parser.mjs'

async function fetchTimed(url, timeoutMs = 15000) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  const started = performance.now()
  try {
    const res = await fetch(url, {
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'User-Agent': 'LionHeartSearchOpsAuditor/2.0 (+https://lionheartadvertising.com)',
        Accept: 'text/html,text/plain,application/xml;q=0.9,*/*;q=0.8',
      },
    })
    const ttfbMs = Math.round(performance.now() - started)
    const body = await res.text()
    const headers = {}
    res.headers.forEach((v, k) => {
      headers[k.toLowerCase()] = v
    })
    return {
      ok: res.ok,
      status: res.status,
      finalUrl: res.url,
      redirected: res.redirected,
      ttfbMs,
      headers,
      body,
    }
  } catch (err) {
    return {
      ok: false,
      status: 0,
      finalUrl: url,
      redirected: false,
      ttfbMs: Math.round(performance.now() - started),
      headers: {},
      body: '',
      error: err.message,
    }
  } finally {
    clearTimeout(timer)
  }
}

function decodeBasicEntities(s) {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
}

function parseJsonLdBlocks(html) {
  const blocks = []
  const types = new Set()
  const invalidBlocks = []
  const rawMatches = html.matchAll(
    /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
  )

  function collectTypes(node) {
    if (!node || typeof node !== 'object') return
    if (Array.isArray(node)) {
      for (const item of node) collectTypes(item)
      return
    }
    if (node['@type']) {
      if (Array.isArray(node['@type'])) {
        for (const t of node['@type']) types.add(String(t))
      } else {
        types.add(String(node['@type']))
      }
    }
    for (const val of Object.values(node)) {
      if (val && typeof val === 'object') collectTypes(val)
    }
  }

  let idx = 0
  for (const m of rawMatches) {
    idx++
    const raw = (m[1] || '').trim()
    try {
      const parsed = JSON.parse(raw)
      blocks.push(parsed)
      collectTypes(parsed)
    } catch (err) {
      invalidBlocks.push({ index: idx, error: err.message })
    }
  }

  const rawJoined = blocks.map((b) => JSON.stringify(b)).join(' ')
  return {
    count: blocks.length,
    types: [...types],
    invalidBlocks,
    hasGeoCircle: types.has('GeoCircle') || rawJoined.includes('"GeoCircle"'),
    hasGeoCoords: types.has('GeoCoordinates') || rawJoined.includes('"GeoCoordinates"'),
    hasPostalAddress: types.has('PostalAddress') || rawJoined.includes('"PostalAddress"'),
    hasHasMap: rawJoined.includes('"hasMap"'),
    hasSameAs: rawJoined.includes('"sameAs"'),
    hasAreaServed: rawJoined.includes('"areaServed"'),
    hasFaqSchema: types.has('FAQPage') || types.has('Question') || types.has('QAPage'),
    hasServiceSchema: types.has('Service') || types.has('Offer'),
    hasLocalBusiness:
      types.has('LocalBusiness') ||
      types.has('AdvertisingAgency') ||
      types.has('ProfessionalService'),
    hasBreadcrumb: types.has('BreadcrumbList'),
    hasGbpCid: rawJoined.includes('16598263531711260387'),
  }
}

function analyzePageHtml(url, fetchRes, siteUrl) {
  const html = fetchRes.body || ''
  const pathOnly = new URL(url).pathname || '/'
  const isLegalPage = /\/(privacy-policy|terms)\b/i.test(pathOnly)

  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)
  const title = titleMatch ? decodeBasicEntities(titleMatch[1].replace(/\s+/g, ' ').trim()) : ''

  const descMatch =
    html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) ||
    html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i)
  const metaDescription = descMatch ? decodeBasicEntities(descMatch[1].trim()) : ''

  const canonMatch =
    html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/i) ||
    html.match(/<link[^>]+href=["']([^"']*)["'][^>]+rel=["']canonical["']/i)
  const canonical = canonMatch ? canonMatch[1].trim() : ''

  const robotsMetaMatch =
    html.match(/<meta[^>]+name=["']robots["'][^>]+content=["']([^"']*)["']/i) ||
    html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']robots["']/i)
  const robotsMeta = robotsMetaMatch ? robotsMetaMatch[1].toLowerCase() : ''
  const hasNoindex = robotsMeta.includes('noindex')

  const hasOgTitle = /property=["']og:title["']/i.test(html)
  const hasOgDesc = /property=["']og:description["']/i.test(html)
  const hasOgImage = /property=["']og:image["']/i.test(html)
  const hasTwitterCard = /name=["']twitter:card["']/i.test(html)
  const hasViewport = /name=["']viewport["']/i.test(html)

  // Headings
  const h1Matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)]
  const h2Matches = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)]
  const h3Matches = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/gi)]
  const stripTags = (s) => decodeBasicEntities(s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim())

  const h1Texts = h1Matches.map((m) => stripTags(m[1]))
  const subHeadings = [...h2Matches, ...h3Matches].map((m) => stripTags(m[1])).filter(Boolean)
  const questionHeadings = subHeadings.filter(
    (h) =>
      h.endsWith('?') ||
      /^(what|how|why|where|when|who|can|does|do|is|are|should|which)\b/i.test(h),
  )

  // Paragraphs for AEO direct-answer extractability
  const pMatches = [...html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
  const answerSizedParagraphs = pMatches
    .map((m) => stripTags(m[1]))
    .filter((txt) => {
      const wc = txt.split(/\s+/).filter(Boolean).length
      return wc >= 25 && wc <= 95
    }).length

  const listCount = (html.match(/<(ul|ol|table)[\s>]/gi) || []).length

  // Images alt check
  const imgTags = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0])
  const missingAltImages = imgTags.filter((tag) => !/\balt\s*=\s*["'][^"']+["']/i.test(tag)).length

  // Internal links extraction
  const internalLinks = new Set()
  for (const m of html.matchAll(/<a\b[^>]+href=["']([^"'#]+)["']/gi)) {
    const rawHref = m[1].trim()
    if (
      !rawHref ||
      rawHref.startsWith('mailto:') ||
      rawHref.startsWith('tel:') ||
      rawHref.startsWith('javascript:')
    ) {
      continue
    }
    try {
      const resolved = new URL(rawHref, url)
      if (resolved.hostname === new URL(siteUrl).hostname) {
        const clean = `${resolved.origin}${resolved.pathname.replace(/\/+$/, '') || '/'}`
        internalLinks.add(clean)
      }
    } catch {
      // ignore malformed href
    }
  }

  // Semantic landmarks (AIO)
  const landmarks = {
    main: /<main[\s>]/i.test(html),
    header: /<header[\s>]/i.test(html),
    footer: /<footer[\s>]/i.test(html),
    nav: /<nav[\s>]/i.test(html),
    sectionOrArticle: /<(section|article)[\s>]/i.test(html),
  }

  // Visible text & text-to-HTML ratio
  const stripped = decodeBasicEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
      .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim(),
  )
  const wordCount = stripped ? stripped.split(' ').length : 0
  const htmlBytes = Buffer.byteLength(html, 'utf8')
  const textBytes = Buffer.byteLength(stripped, 'utf8')
  const textHtmlRatio = htmlBytes > 0 ? Number(((textBytes / htmlBytes) * 100).toFixed(1)) : 0

  // Entity / NAP signals (GEO)
  const hasTelLink = /href=["']tel:/i.test(html)
  const hasPhoneText = stripped.replace(/\D/g, '').includes(SITE_CONFIG.entity.phoneDigits)
  const hasAtlanticHighlands = /atlantic highlands/i.test(stripped)
  const hasMonmouth = /monmouth county/i.test(stripped)
  const hasDelray = /delray beach/i.test(stripped)
  const hasZip07716 = /\b07716\b/.test(stripped)
  const hasPricingSignal = /\$499|\$995/i.test(stripped)

  const schema = parseJsonLdBlocks(html)

  // Canonical exact match check
  const normUrl = (u) => String(u || '').replace(/\/+$/, '')
  const canonicalMatches = Boolean(canonical) && normUrl(canonical) === normUrl(url)

  // Security headers check
  const headers = fetchRes.headers || {}
  const securityHeaders = {
    hsts: Boolean(headers['strict-transport-security']),
    nosniff: headers['x-content-type-options'] === 'nosniff',
    xfo: Boolean(headers['x-frame-options']),
    referrerPolicy: Boolean(headers['referrer-policy']),
  }

  // Page-level issue list
  const issues = []
  if (fetchRes.status !== 200) {
    issues.push({ pillar: 'SEO', severity: 'critical', message: `HTTP ${fetchRes.status}` })
  }
  if (hasNoindex) {
    issues.push({ pillar: 'SEO', severity: 'critical', message: 'Page has noindex directive' })
  }
  if (!title) {
    issues.push({ pillar: 'SEO', severity: 'critical', message: 'Missing <title>' })
  } else if (title.length < SITE_CONFIG.thresholds.titleMin || title.length > SITE_CONFIG.thresholds.titleMax) {
    issues.push({
      pillar: 'SEO',
      severity: 'warning',
      message: `Title length ${title.length} chars (target ${SITE_CONFIG.thresholds.titleMin}-${SITE_CONFIG.thresholds.titleMax})`,
    })
  }

  if (!metaDescription) {
    issues.push({ pillar: 'SEO', severity: 'critical', message: 'Missing meta description' })
  } else if (
    metaDescription.length < SITE_CONFIG.thresholds.descriptionMin ||
    metaDescription.length > SITE_CONFIG.thresholds.descriptionMax
  ) {
    issues.push({
      pillar: 'SEO',
      severity: 'warning',
      message: `Meta description ${metaDescription.length} chars (target ${SITE_CONFIG.thresholds.descriptionMin}-${SITE_CONFIG.thresholds.descriptionMax})`,
    })
  }

  if (!canonical) {
    issues.push({ pillar: 'SEO', severity: 'critical', message: 'Missing canonical tag' })
  } else if (!canonicalMatches) {
    issues.push({
      pillar: 'SEO',
      severity: 'warning',
      message: `Canonical mismatch (${canonical} != ${url})`,
    })
  }

  if (h1Matches.length === 0) {
    issues.push({ pillar: 'SEO', severity: 'critical', message: 'Missing H1 heading' })
  } else if (h1Matches.length > 1) {
    issues.push({ pillar: 'SEO', severity: 'warning', message: `Multiple H1 tags (${h1Matches.length})` })
  }

  if (!isLegalPage && wordCount < SITE_CONFIG.thresholds.minWordsCorePage) {
    issues.push({
      pillar: 'SEO',
      severity: 'warning',
      message: `Thin content (${wordCount} words; target >=${SITE_CONFIG.thresholds.minWordsCorePage})`,
    })
  }

  if (!isLegalPage && textHtmlRatio < SITE_CONFIG.thresholds.minTextHtmlRatioPct) {
    issues.push({
      pillar: 'AIO',
      severity: 'warning',
      message: `Low text/HTML ratio (${textHtmlRatio}%; target >=${SITE_CONFIG.thresholds.minTextHtmlRatioPct}%)`,
    })
  }

  if (missingAltImages > 0) {
    issues.push({
      pillar: 'SEO',
      severity: 'warning',
      message: `${missingAltImages} image(s) missing descriptive alt text`,
    })
  }

  if (schema.invalidBlocks.length > 0) {
    issues.push({
      pillar: 'AIO',
      severity: 'critical',
      message: `${schema.invalidBlocks.length} invalid JSON-LD script block(s)`,
    })
  }

  if (!landmarks.main) {
    issues.push({ pillar: 'AIO', severity: 'warning', message: 'Missing <main> semantic landmark' })
  }

  if (!isLegalPage && !schema.hasFaqSchema && questionHeadings.length === 0) {
    issues.push({
      pillar: 'AEO',
      severity: 'opportunity',
      message: 'No FAQPage schema or question-phrased H2/H3 headings detected for AI answer extraction',
    })
  }

  if (!isLegalPage && pathOnly.startsWith('/locations/') && !schema.hasLocalBusiness) {
    issues.push({
      pillar: 'GEO',
      severity: 'warning',
      message: 'Location page missing LocalBusiness/AdvertisingAgency JSON-LD',
    })
  }

  if (!isLegalPage && !hasTelLink) {
    issues.push({
      pillar: 'GEO',
      severity: 'opportunity',
      message: 'No clickable tel: link detected on page',
    })
  }

  return {
    url,
    path: pathOnly,
    isLegalPage,
    status: fetchRes.status,
    ttfbMs: fetchRes.ttfbMs,
    redirected: fetchRes.redirected,
    title,
    titleLen: title.length,
    metaDescription,
    metaDescLen: metaDescription.length,
    canonical,
    canonicalMatches,
    hasNoindex,
    ogComplete: hasOgTitle && hasOgDesc && hasOgImage && hasTwitterCard,
    hasViewport,
    h1Count: h1Matches.length,
    h1Primary: h1Texts[0] || '',
    subHeadingCount: subHeadings.length,
    questionHeadingCount: questionHeadings.length,
    answerSizedParagraphs,
    listCount,
    imgCount: imgTags.length,
    missingAltImages,
    wordCount,
    textHtmlRatio,
    internalOutlinksCount: internalLinks.size,
    internalLinks: [...internalLinks],
    landmarks,
    securityHeaders,
    schema,
    geoSignals: {
      hasTelLink,
      hasPhoneText,
      hasAtlanticHighlands,
      hasMonmouth,
      hasDelray,
      hasZip07716,
      hasPricingSignal,
    },
    issues,
  }
}

function analyzeRobotsTxt(text) {
  const lines = text.split(/\r?\n/).map((l) => l.trim())
  const hasSitemap = lines.some((l) => /^sitemap:/i.test(l))

  // Parse blocks per user-agent
  const blocks = []
  let current = { agents: [], allow: [], disallow: [] }
  for (const line of lines) {
    if (!line || line.startsWith('#')) continue
    const [rawKey, ...rest] = line.split(':')
    const key = rawKey.trim().toLowerCase()
    const val = rest.join(':').trim()
    if (key === 'user-agent') {
      if (current.allow.length > 0 || current.disallow.length > 0) {
        blocks.push(current)
        current = { agents: [], allow: [], disallow: [] }
      }
      current.agents.push(val)
    } else if (key === 'allow') {
      current.allow.push(val)
    } else if (key === 'disallow') {
      current.disallow.push(val)
    }
  }
  if (current.agents.length > 0) blocks.push(current)

  const crawlerStatus = {}
  for (const bot of SITE_CONFIG.requiredAiCrawlers) {
    const matchedBlock =
      blocks.find((b) => b.agents.some((a) => a.toLowerCase() === bot.toLowerCase())) ||
      blocks.find((b) => b.agents.includes('*'))
    const blockedRoot = matchedBlock ? matchedBlock.disallow.includes('/') : false
    const explicitlyAllowed = blocks.some(
      (b) =>
        b.agents.some((a) => a.toLowerCase() === bot.toLowerCase()) &&
        b.allow.includes('/') &&
        !b.disallow.includes('/'),
    )
    crawlerStatus[bot] = {
      allowed: !blockedRoot,
      explicitlyAllowed,
    }
  }

  return { hasSitemap, crawlerStatus }
}

async function runWithConcurrency(items, concurrency, fn) {
  const results = new Array(items.length)
  let nextIdx = 0

  async function worker() {
    while (nextIdx < items.length) {
      const idx = nextIdx++
      results[idx] = await fn(items[idx], idx)
    }
  }

  const workers = Array.from({ length: Math.min(concurrency, items.length) }, () => worker())
  await Promise.all(workers)
  return results
}

export async function runFourPillarAudit({ limit = 0, concurrency = 5 } = {}) {
  const cfg = getRuntimeConfig()

  // 1. Fetch site-wide technical / AIO / verification artifacts in parallel
  const [sitemapEntries, robotsRes, llmsRes, llmsFullRes, indexNowRes, gscFileRes] =
    await Promise.all([
      fetchSitemapUrls(cfg.sitemapUrl),
      fetchTimed(cfg.robotsUrl),
      fetchTimed(cfg.llmsUrl),
      fetchTimed(cfg.llmsFullUrl),
      fetchTimed(`${cfg.siteUrl}/${cfg.indexNowKey}.txt`),
      fetchTimed(`${cfg.siteUrl}/${SITE_CONFIG.gscVerificationFile}`),
    ])

  const urlsToCrawl = (limit > 0 ? sitemapEntries.slice(0, limit) : sitemapEntries).map((e) => e.url)

  // 2. Crawl sitemap pages
  const pages = await runWithConcurrency(urlsToCrawl, concurrency, async (url) => {
    const res = await fetchTimed(url)
    return analyzePageHtml(url, res, cfg.siteUrl)
  })

  // 3. Site-wide duplicate checks & internal link graph (orphan detection)
  const titleMap = new Map()
  const descMap = new Map()
  const inboundCount = new Map()

  for (const p of pages) {
    const norm = p.url.replace(/\/+$/, '') || cfg.siteUrl
    inboundCount.set(norm, 0)
    if (p.title) {
      const arr = titleMap.get(p.title) || []
      arr.push(p.path)
      titleMap.set(p.title, arr)
    }
    if (p.metaDescription) {
      const arr = descMap.get(p.metaDescription) || []
      arr.push(p.path)
      descMap.set(p.metaDescription, arr)
    }
  }

  for (const p of pages) {
    const selfNorm = p.url.replace(/\/+$/, '')
    for (const target of p.internalLinks) {
      const targetNorm = target.replace(/\/+$/, '')
      if (targetNorm !== selfNorm && inboundCount.has(targetNorm)) {
        inboundCount.set(targetNorm, inboundCount.get(targetNorm) + 1)
      }
    }
  }

  const duplicateTitles = [...titleMap.entries()].filter(([, paths]) => paths.length > 1)
  const duplicateDescriptions = [...descMap.entries()].filter(([, paths]) => paths.length > 1)
  const orphanPages = pages
    .filter((p) => {
      const norm = p.url.replace(/\/+$/, '')
      return p.path !== '/' && (inboundCount.get(norm) || 0) === 0
    })
    .map((p) => p.path)

  // 4. Analyze robots.txt & llms.txt route coverage
  const robotsAnalysis = robotsRes.ok ? analyzeRobotsTxt(robotsRes.body) : null
  const llmsText = `${llmsRes.body || ''}\n${llmsFullRes.body || ''}`
  const coreNonLegal = pages.filter((p) => !p.isLegalPage)
  const coveredInLlms = coreNonLegal.filter(
    (p) => llmsText.includes(p.url) || llmsText.includes(p.path),
  )
  const missingFromLlms = coreNonLegal
    .filter((p) => !llmsText.includes(p.url) && !llmsText.includes(p.path))
    .map((p) => p.path)

  // 5. Compute 4-Pillar Scores (0–100)
  const totalPages = Math.max(pages.length, 1)
  const totalCore = Math.max(coreNonLegal.length, 1)

  const ok200Rate = pages.filter((p) => p.status === 200).length / totalPages
  const canonRate = pages.filter((p) => p.canonicalMatches).length / totalPages
  const titleOkRate =
    pages.filter(
      (p) =>
        p.titleLen >= SITE_CONFIG.thresholds.titleMin &&
        p.titleLen <= SITE_CONFIG.thresholds.titleMax,
    ).length / totalPages
  const descOkRate =
    pages.filter(
      (p) =>
        p.metaDescLen >= SITE_CONFIG.thresholds.descriptionMin &&
        p.metaDescLen <= SITE_CONFIG.thresholds.descriptionMax,
    ).length / totalPages
  const h1OkRate = pages.filter((p) => p.h1Count === 1).length / totalPages
  const ogOkRate = pages.filter((p) => p.ogComplete).length / totalPages
  const noDuplicatePenalty = Math.max(0, 1 - (duplicateTitles.length + duplicateDescriptions.length) * 0.1)
  const nonOrphanRate = 1 - orphanPages.length / totalPages

  const seoScore = Math.round(
    (ok200Rate * 25 +
      canonRate * 15 +
      titleOkRate * 12 +
      descOkRate * 12 +
      h1OkRate * 10 +
      ogOkRate * 8 +
      noDuplicatePenalty * 10 +
      nonOrphanRate * 8),
  )

  const aiBotsAllowedCount = robotsAnalysis
    ? Object.values(robotsAnalysis.crawlerStatus).filter((c) => c.allowed).length
    : 0
  const aiBotsRate = aiBotsAllowedCount / SITE_CONFIG.requiredAiCrawlers.length
  const llmsOk = (llmsRes.ok ? 0.5 : 0) + (llmsFullRes.ok ? 0.5 : 0)
  const llmsCoverageRate = coveredInLlms.length / totalCore
  const validJsonLdRate =
    pages.filter((p) => p.schema.count > 0 && p.schema.invalidBlocks.length === 0).length / totalPages
  const textRatioRate =
    coreNonLegal.filter((p) => p.textHtmlRatio >= SITE_CONFIG.thresholds.minTextHtmlRatioPct).length /
    totalCore
  const landmarkRate = pages.filter((p) => p.landmarks.main && p.landmarks.header && p.landmarks.footer).length / totalPages

  const aioScore = Math.round(
    aiBotsRate * 25 +
      llmsOk * 20 +
      llmsCoverageRate * 15 +
      validJsonLdRate * 20 +
      textRatioRate * 10 +
      landmarkRate * 10,
  )

  const faqOrQuestionRate =
    coreNonLegal.filter((p) => p.schema.hasFaqSchema || p.questionHeadingCount >= 2).length / totalCore
  const faqSchemaRate = coreNonLegal.filter((p) => p.schema.hasFaqSchema).length / totalCore
  const answerParaRate =
    coreNonLegal.filter((p) => p.answerSizedParagraphs >= 3).length / totalCore
  const structuredListRate = coreNonLegal.filter((p) => p.listCount >= 2).length / totalCore
  const serviceOrOfferRate =
    coreNonLegal.filter((p) => p.schema.hasServiceSchema || p.schema.hasLocalBusiness).length / totalCore

  const aeoScore = Math.round(
    faqOrQuestionRate * 28 +
      faqSchemaRate * 22 +
      answerParaRate * 20 +
      structuredListRate * 15 +
      serviceOrOfferRate * 15,
  )

  const localSchemaRate = pages.filter((p) => p.schema.hasLocalBusiness).length / totalPages
  const geoCoordsRate =
    pages.filter((p) => p.schema.hasGeoCircle || p.schema.hasGeoCoords).length / totalPages
  const napConsistentRate =
    coreNonLegal.filter(
      (p) => p.geoSignals.hasTelLink && p.geoSignals.hasPhoneText && p.geoSignals.hasAtlanticHighlands,
    ).length / totalCore
  const cidSchemaRate = pages.filter((p) => p.schema.hasGbpCid && p.schema.hasSameAs).length / totalPages
  const locationPages = pages.filter((p) => p.path.startsWith('/locations/'))
  const locationHealthRate =
    locationPages.length > 0
      ? locationPages.filter((p) => p.status === 200 && p.wordCount >= 500 && p.schema.hasLocalBusiness)
          .length / locationPages.length
      : 1

  const geoScore = Math.round(
    localSchemaRate * 25 +
      geoCoordsRate * 20 +
      napConsistentRate * 20 +
      cidSchemaRate * 15 +
      locationHealthRate * 20,
  )

  const overallScore = Math.round((seoScore + aioScore + aeoScore + geoScore) / 4)

  // Collect prioritized site-wide action items
  const actionItems = []
  if (!gscFileRes.ok) {
    actionItems.push({
      priority: 'P0',
      pillar: 'Webmaster',
      issue: `GSC verification file missing (${SITE_CONFIG.gscVerificationFile})`,
    })
  }
  if (!indexNowRes.ok || indexNowRes.body.trim() !== cfg.indexNowKey) {
    actionItems.push({
      priority: 'P0',
      pillar: 'Webmaster',
      issue: `IndexNow verification file invalid at ${cfg.siteUrl}/${cfg.indexNowKey}.txt`,
    })
  }
  if (!robotsRes.ok || !robotsAnalysis?.hasSitemap) {
    actionItems.push({ priority: 'P0', pillar: 'SEO', issue: 'robots.txt missing or lacks Sitemap declaration' })
  }
  if (aiBotsAllowedCount < SITE_CONFIG.requiredAiCrawlers.length) {
    actionItems.push({
      priority: 'P0',
      pillar: 'AIO',
      issue: `Some required AI crawlers are blocked in robots.txt (${aiBotsAllowedCount}/${SITE_CONFIG.requiredAiCrawlers.length} allowed)`,
    })
  }
  if (duplicateTitles.length > 0) {
    actionItems.push({
      priority: 'P1',
      pillar: 'SEO',
      issue: `${duplicateTitles.length} duplicate <title> tag(s) detected across routes`,
    })
  }
  if (duplicateDescriptions.length > 0) {
    actionItems.push({
      priority: 'P1',
      pillar: 'SEO',
      issue: `${duplicateDescriptions.length} duplicate meta description(s) detected`,
    })
  }
  if (orphanPages.length > 0) {
    actionItems.push({
      priority: 'P1',
      pillar: 'SEO',
      issue: `${orphanPages.length} sitemap page(s) have 0 internal inbound links: ${orphanPages.slice(0, 6).join(', ')}`,
    })
  }
  if (missingFromLlms.length > 0) {
    actionItems.push({
      priority: 'P2',
      pillar: 'AIO',
      issue: `${missingFromLlms.length} core route(s) not referenced in llms.txt / llms-full.txt: ${missingFromLlms.slice(0, 6).join(', ')}`,
    })
  }

  const criticalPages = pages.filter((p) => p.issues.some((i) => i.severity === 'critical'))
  for (const cp of criticalPages) {
    for (const iss of cp.issues.filter((i) => i.severity === 'critical')) {
      actionItems.push({ priority: 'P0', pillar: iss.pillar, issue: `${cp.path}: ${iss.message}` })
    }
  }

  const warningCount = pages.reduce(
    (acc, p) => acc + p.issues.filter((i) => i.severity === 'warning').length,
    0,
  )
  const avgTtfbMs = Math.round(pages.reduce((a, p) => a + p.ttfbMs, 0) / totalPages)
  const avgWordCount = Math.round(coreNonLegal.reduce((a, p) => a + p.wordCount, 0) / totalCore)
  const avgTextRatio = Number(
    (coreNonLegal.reduce((a, p) => a + p.textHtmlRatio, 0) / totalCore).toFixed(1),
  )

  const report = {
    generatedAt: new Date().toISOString(),
    siteUrl: cfg.siteUrl,
    scores: {
      overall: overallScore,
      seo: seoScore,
      aio: aioScore,
      aeo: aeoScore,
      geo: geoScore,
    },
    stats: {
      sitemapUrls: sitemapEntries.length,
      crawledPages: pages.length,
      locationPages: locationPages.length,
      avgTtfbMs,
      avgWordCount,
      avgTextHtmlRatio: avgTextRatio,
      criticalIssues: actionItems.filter((a) => a.priority === 'P0').length,
      warningIssues: warningCount,
    },
    infrastructure: {
      robotsOk: robotsRes.ok,
      robotsHasSitemap: Boolean(robotsAnalysis?.hasSitemap),
      aiCrawlers: robotsAnalysis?.crawlerStatus || {},
      llmsTxtOk: llmsRes.ok,
      llmsFullTxtOk: llmsFullRes.ok,
      llmsCoveredCount: coveredInLlms.length,
      llmsCoreTotal: coreNonLegal.length,
      missingFromLlms,
      indexNowVerified: indexNowRes.ok && indexNowRes.body.trim() === cfg.indexNowKey,
      gscVerificationFileLive: gscFileRes.ok,
    },
    siteWideChecks: {
      duplicateTitles,
      duplicateDescriptions,
      orphanPages,
    },
    actionItems,
    pages: pages.map(({ internalLinks, ...rest }) => ({
      ...rest,
      inboundLinks: inboundCount.get(rest.url.replace(/\/+$/, '')) || 0,
    })),
  }

  const markdown = renderAuditMarkdown(report)
  const files = writeReport('audit-4pillar', { jsonData: report, markdown })
  return { report, markdown, files }
}

export function renderAuditMarkdown(r) {
  const lines = []
  lines.push(`# 4-Pillar Search Optimization Audit (SEO • AIO • AEO • GEO)`)
  lines.push('')
  lines.push(`- **Site:** ${r.siteUrl}`)
  lines.push(`- **Generated:** ${r.generatedAt}`)
  lines.push(
    `- **Pages Audited:** ${r.stats.crawledPages}/${r.stats.sitemapUrls} | **Avg TTFB:** ${r.stats.avgTtfbMs} ms | **Avg Core Words:** ${formatNum(r.stats.avgWordCount)} | **Avg Text/HTML:** ${r.stats.avgTextHtmlRatio}%`,
  )
  lines.push('')
  lines.push('## Pillar Scorecard')
  lines.push('| Pillar | Score | Focus |')
  lines.push('| --- | ---: | --- |')
  lines.push(`| **Overall** | **${r.scores.overall} / 100** | Combined search & AI visibility index |`)
  lines.push(`| **SEO** | ${r.scores.seo} / 100 | HTTP, canonicals, titles/metas, H1, OG, internal link graph |`)
  lines.push(`| **AIO** | ${r.scores.aio} / 100 | AI crawler policies, \`llms.txt\` parity, JSON-LD syntax, DOM efficiency |`)
  lines.push(`| **AEO** | ${r.scores.aeo} / 100 | FAQ/Q&A schema, question headings, extractable answer blocks |`)
  lines.push(`| **GEO** | ${r.scores.geo} / 100 | LocalBusiness/GeoCircle schema, NAP consistency, GBP CID, 20-mi hubs |`)
  lines.push('')

  lines.push('## Core Webmaster & AI Discovery Infrastructure')
  lines.push(`- **robots.txt:** ${r.infrastructure.robotsOk ? 'PASS' : 'FAIL'} (Sitemap declared: ${r.infrastructure.robotsHasSitemap ? 'Yes' : 'No'})`)
  lines.push(`- **llms.txt / llms-full.txt:** ${r.infrastructure.llmsTxtOk ? 'PASS' : 'FAIL'} / ${r.infrastructure.llmsFullTxtOk ? 'PASS' : 'FAIL'} (Route parity: ${r.infrastructure.llmsCoveredCount}/${r.infrastructure.llmsCoreTotal} core pages)`)
  lines.push(`- **IndexNow Verification File:** ${r.infrastructure.indexNowVerified ? 'PASS' : 'FAIL'}`)
  lines.push(`- **GSC Verification File:** ${r.infrastructure.gscVerificationFileLive ? 'PASS' : 'FAIL'}`)
  const botsSummary = Object.entries(r.infrastructure.aiCrawlers)
    .map(([b, s]) => `${b}: ${s.allowed ? 'ALLOW' : 'BLOCK'}`)
    .join(' | ')
  if (botsSummary) lines.push(`- **AI Crawlers:** ${botsSummary}`)
  lines.push('')

  lines.push(`## Prioritized Action Items (${r.actionItems.length})`)
  if (r.actionItems.length === 0) {
    lines.push('- Zero critical or site-wide structural issues detected.')
  } else {
    for (const item of r.actionItems) {
      lines.push(`- **[${item.priority} • ${item.pillar}]** ${item.issue}`)
    }
  }
  lines.push('')

  // Pages with warnings or opportunities
  const flaggedPages = r.pages.filter((p) => p.issues.length > 0)
  lines.push(`## Per-Route Diagnostic Summary (${flaggedPages.length}/${r.pages.length} routes with notes)`)
  lines.push('| Route | Status | TTFB | Words | Text% | Inbound | Schema Types | Notes |')
  lines.push('| --- | ---: | ---: | ---: | ---: | ---: | --- | --- |')
  for (const p of r.pages) {
    const notes =
      p.issues.length === 0
        ? 'PASS'
        : p.issues.map((i) => `[${i.pillar}] ${i.message}`).join('; ')
    const schemas = p.schema.types.slice(0, 4).join(', ') || 'none'
    lines.push(
      `| \`${p.path}\` | ${p.status} | ${p.ttfbMs}ms | ${p.wordCount} | ${p.textHtmlRatio}% | ${p.inboundLinks} | ${schemas} | ${notes} |`,
    )
  }
  lines.push('')

  return lines.join('\n')
}

async function main() {
  const argv = process.argv.slice(2)
  const getFlag = (name, def) => {
    const idx = argv.indexOf(`--${name}`)
    return idx !== -1 && argv[idx + 1] ? Number(argv[idx + 1]) : def
  }
  const limit = getFlag('limit', 0)
  const concurrency = getFlag('concurrency', 5)

  const { report, files } = await runFourPillarAudit({ limit, concurrency })
  console.log(
    `4-Pillar Audit Complete — Overall: ${report.scores.overall}/100 | SEO: ${report.scores.seo} | AIO: ${report.scores.aio} | AEO: ${report.scores.aeo} | GEO: ${report.scores.geo}`,
  )
  console.log(
    `Crawled: ${report.stats.crawledPages} pages | P0 Actions: ${report.stats.criticalIssues} | Warnings: ${report.stats.warningIssues}`,
  )
  if (report.actionItems.length > 0) {
    console.log('\nTop Actions:')
    for (const a of report.actionItems.slice(0, 10)) {
      console.log(`  [${a.priority} ${a.pillar}] ${a.issue}`)
    }
  }
  console.log(`\nFull Markdown report: ${files.latestMdPath}`)
  console.log(`Full JSON report:     ${files.latestJsonPath}`)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error(`[AUDIT ERROR] ${err.message}`)
    process.exit(1)
  })
}
