#!/usr/bin/env node
/**
 * Max-Mode Deep Technical, Schema, Protocol, Media & Rich-Result Auditor
 * Probes live https://lionheartadvertising.com across all sitemap routes + edge cases.
 */
import { pathToFileURL } from 'node:url'
import { getRuntimeConfig } from '../lib/env.mjs'
import { writeReport } from '../lib/report-writer.mjs'
import { fetchSitemapUrls } from '../lib/sitemap-parser.mjs'

async function traceRedirects(startUrl, maxHops = 6) {
  const hops = []
  let current = startUrl
  for (let i = 0; i < maxHops; i++) {
    const t0 = performance.now()
    try {
      const res = await fetch(current, {
        redirect: 'manual',
        headers: { 'User-Agent': 'LionHeartMaxAuditor/1.0' },
      })
      const ms = Math.round(performance.now() - t0)
      const loc = res.headers.get('location')
      hops.push({
        url: current,
        status: res.status,
        location: loc || null,
        ms,
        hsts: res.headers.get('strict-transport-security') || null,
        xRobots: res.headers.get('x-robots-tag') || null,
        csp: res.headers.get('content-security-policy') || null,
        cacheControl: res.headers.get('cache-control') || null,
        contentEncoding: res.headers.get('content-encoding') || null,
        server: res.headers.get('server') || null,
      })
      if (res.status >= 300 && res.status < 400 && loc) {
        current = new URL(loc, current).href
        continue
      }
      break
    } catch (err) {
      hops.push({ url: current, status: 0, error: err.message, ms: Math.round(performance.now() - t0) })
      break
    }
  }
  return {
    startUrl,
    hopCount: Math.max(0, hops.length - 1),
    finalStatus: hops.at(-1)?.status ?? 0,
    finalUrl: hops.at(-1)?.url ?? startUrl,
    hops,
  }
}

function decodeHtml(s) {
  return String(s || '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&nbsp;/g, ' ')
}

function extractHeadings(html) {
  const list = []
  for (const m of html.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)) {
    const level = Number(m[1])
    const text = decodeHtml(m[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim())
    list.push({ level, text })
  }
  const skippedLevels = []
  for (let i = 1; i < list.length; i++) {
    if (list[i].level > list[i - 1].level + 1) {
      skippedLevels.push(`H${list[i - 1].level}->H${list[i].level} ("${list[i].text.slice(0, 40)}")`)
    }
  }
  return { list, skippedLevels }
}

function inspectJsonLdDeep(html, pageUrl) {
  const nodes = []
  const parseErrors = []
  const schemaIssues = []
  const idMap = new Map()

  function collect(obj) {
    if (!obj || typeof obj !== 'object') return
    if (Array.isArray(obj)) {
      obj.forEach(collect)
      return
    }
    if (obj['@graph'] && Array.isArray(obj['@graph'])) {
      obj['@graph'].forEach(collect)
      return
    }
    if (obj['@type']) {
      nodes.push(obj)
      if (obj['@id']) {
        const key = String(obj['@id'])
        idMap.set(key, (idMap.get(key) || 0) + 1)
      }
    }
  }

  for (const m of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      collect(JSON.parse(m[1].trim()))
    } catch (err) {
      parseErrors.push(err.message)
    }
  }

  const types = new Set()
  for (const n of nodes) {
    const tList = Array.isArray(n['@type']) ? n['@type'] : [n['@type']]
    tList.forEach((t) => types.add(String(t)))

    // Validate LocalBusiness / AdvertisingAgency properties
    if (tList.includes('LocalBusiness') || tList.includes('AdvertisingAgency')) {
      if (!n.openingHoursSpecification && !n.openingHours) {
        schemaIssues.push('LocalBusiness missing openingHours / openingHoursSpecification')
      }
      if (!n.email && !n.contactPoint) {
        schemaIssues.push('LocalBusiness missing contactPoint/email (recommended)')
      }
      if (!n.description) {
        schemaIssues.push('LocalBusiness missing description (recommended)')
      }
    }

    // Validate BlogPosting / Article properties
    if (tList.includes('BlogPosting') || tList.includes('Article')) {
      for (const req of ['headline', 'image', 'datePublished', 'author', 'publisher']) {
        if (!n[req]) schemaIssues.push(`${tList[0]} missing ${req}`)
      }
      if (!n.dateModified) schemaIssues.push(`${tList[0]} missing dateModified (recommended)`)
      if (n.author && !n.author.url) schemaIssues.push(`${tList[0]}.author missing url (recommended by Google)`)
    }

    // Validate BreadcrumbList
    if (tList.includes('BreadcrumbList')) {
      const items = n.itemListElement || []
      if (!Array.isArray(items) || items.length < 2) {
        schemaIssues.push('BreadcrumbList has fewer than 2 items')
      }
      for (const item of items) {
        if (!item.name || !item.position) schemaIssues.push('BreadcrumbList item missing name/position')
      }
    }

    // Validate FAQPage
    if (tList.includes('FAQPage')) {
      const qs = n.mainEntity || []
      if (!Array.isArray(qs) || qs.length === 0) schemaIssues.push('FAQPage has empty mainEntity')
    }

    // Validate Service
    if (tList.includes('Service')) {
      if (!n.provider) schemaIssues.push('Service missing provider')
      if (!n.areaServed) schemaIssues.push('Service missing areaServed')
    }

    // Validate ImageObject (Google Image Metadata Rich Results)
    if (tList.includes('ImageObject')) {
      for (const f of ['contentUrl', 'creditText', 'copyrightNotice', 'license', 'acquireLicensePage']) {
        if (!n[f]) schemaIssues.push(`ImageObject missing ${f}`)
      }
      const c = n.creator
      const cTypes = c ? (Array.isArray(c['@type']) ? c['@type'] : [c['@type']]) : []
      if (!c || (!cTypes.includes('Organization') && !cTypes.includes('Person')) || !c.name) {
        schemaIssues.push('ImageObject invalid creator (must be inline Organization or Person with name)')
      }
    }
  }

  const duplicateIds = [...idMap.entries()].filter(([, c]) => c > 1).map(([id]) => id)
  if (duplicateIds.length > 0) {
    schemaIssues.push(`Duplicate @id across script blocks: ${duplicateIds.join(', ')}`)
  }

  return {
    pageUrl,
    nodeCount: nodes.length,
    types: [...types],
    parseErrors,
    issues: [...new Set(schemaIssues)],
  }
}

async function runWithConcurrency(items, concurrency, fn) {
  const results = new Array(items.length)
  let nextIdx = 0
  async function worker() {
    while (nextIdx < items.length) {
      const i = nextIdx++
      results[i] = await fn(items[i], i)
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, () => worker()))
  return results
}

export async function runDeepTechnicalProbe() {
  const cfg = getRuntimeConfig()
  const siteUrl = cfg.siteUrl

  // 1. Protocol, host, trailing-slash, soft-404, and legacy redirect traces
  const protocolChecks = await Promise.all([
    traceRedirects(`http://${cfg.host}/`),
    traceRedirects(`https://${cfg.host}/`),
    traceRedirects(`http://www.${cfg.host}/`),
    traceRedirects(`https://www.${cfg.host}/`),
    traceRedirects(`${siteUrl}/services/`),
    traceRedirects(`${siteUrl}/locations/atlantic-highlands-nj/`),
    traceRedirects(`${siteUrl}/this-url-should-return-true-404-not-found`),
    traceRedirects(`${siteUrl}/what-is-lead-generation-a-comprehensive-guide/`),
    traceRedirects(`${siteUrl}/services/search-engine-optimization/local-seo/`),
    traceRedirects(`${siteUrl}/location/`),
    traceRedirects(`${siteUrl}/q-a/`),
  ])

  // 2. Fetch live sitemap & inspect lastmod patterns
  const sitemapEntries = await fetchSitemapUrls(cfg.sitemapUrl)
  const uniqueLastmods = [...new Set(sitemapEntries.map((e) => e.lastmod).filter(Boolean))]
  const todayStr = new Date().toISOString().slice(0, 10)
  const stampedTodayCount = sitemapEntries.filter((e) => e.lastmod && e.lastmod.startsWith(todayStr)).length

  // 3. Crawl all 74 live routes deeply
  const allImageUrls = new Set()
  const allOgImages = new Set()
  const externalLinks = new Set()

  const pages = await runWithConcurrency(sitemapEntries, 6, async (entry) => {
    const t0 = performance.now()
    const res = await fetch(entry.url, {
      redirect: 'follow',
      headers: { 'User-Agent': 'LionHeartMaxAuditor/1.0' },
    })
    const ttfbMs = Math.round(performance.now() - t0)
    const html = await res.text()
    const pathname = new URL(entry.url).pathname || '/'

    const title = decodeHtml((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '').replace(/\s+/g, ' ').trim())
    const descMatch =
      html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) ||
      html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i)
    const metaDesc = decodeHtml((descMatch?.[1] || '').trim())
    const canonMatch =
      html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/i) ||
      html.match(/<link[^>]+href=["']([^"']*)["'][^>]+rel=["']canonical["']/i)
    const canonical = (canonMatch?.[1] || '').trim()
    const ogImgMatch =
      html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']*)["']/i) ||
      html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+property=["']og:image["']/i)
    if (ogImgMatch?.[1]) {
      try {
        allOgImages.add(new URL(ogImgMatch[1], entry.url).href)
      } catch {}
    }

    // Collect images
    let imgCount = 0
    let missingDimensions = 0
    let missingAlt = 0
    for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
      imgCount++
      const tag = m[0]
      const src = tag.match(/\bsrc=["']([^"']+)["']/i)?.[1]
      if (src && !src.startsWith('data:')) {
        try {
          allImageUrls.add(new URL(src, entry.url).href)
        } catch {}
      }
      if (!/\balt=["'][^"']+["']/i.test(tag)) missingAlt++
      if (!/\bwidth=/i.test(tag) || !/\bheight=/i.test(tag)) missingDimensions++
    }

    // Collect external links
    for (const m of html.matchAll(/<a\b[^>]+href=["'](https?:\/\/[^"'#]+)["']/gi)) {
      try {
        const u = new URL(m[1])
        if (u.hostname !== cfg.host && u.hostname !== `www.${cfg.host}`) {
          externalLinks.add(u.href)
        }
      } catch {}
    }

    const headings = extractHeadings(html)
    const schema = inspectJsonLdDeep(html, entry.url)

    const stripped = decodeHtml(
      html
        .replace(/<script[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style[\s\S]*?<\/style>/gi, ' ')
        .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
        .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    const htmlBytes = Buffer.byteLength(html, 'utf8')
    const textBytes = Buffer.byteLength(stripped, 'utf8')
    const textHtmlRatio = htmlBytes > 0 ? Number(((textBytes / htmlBytes) * 100).toFixed(1)) : 0
    const wordCount = stripped ? stripped.split(' ').length : 0

    return {
      path: pathname,
      url: entry.url,
      status: res.status,
      ttfbMs,
      htmlKB: Number((htmlBytes / 1024).toFixed(1)),
      wordCount,
      textHtmlRatio,
      title,
      titleLen: title.length,
      metaDesc,
      metaDescLen: metaDesc.length,
      canonical,
      canonicalMatch: canonical.replace(/\/+$/, '') === entry.url.replace(/\/+$/, ''),
      xRobotsTag: res.headers.get('x-robots-tag') || null,
      cacheControl: res.headers.get('cache-control') || null,
      csp: res.headers.get('content-security-policy') || null,
      h1Count: headings.list.filter((h) => h.level === 1).length,
      skippedHeadingLevels: headings.skippedLevels,
      imgCount,
      missingAlt,
      missingDimensions,
      schemaTypes: schema.types,
      schemaParseErrors: schema.parseErrors,
      schemaIssues: schema.issues,
    }
  })

  // 4. Inspect all unique image sizes & status codes live
  const uniqueAssets = [...new Set([...allImageUrls, ...allOgImages])]
  const imageChecks = await runWithConcurrency(uniqueAssets, 8, async (imgUrl) => {
    try {
      const res = await fetch(imgUrl, { method: 'HEAD', headers: { 'User-Agent': 'LionHeartMaxAuditor/1.0' } })
      const len = Number(res.headers.get('content-length') || 0)
      return {
        url: imgUrl.replace(siteUrl, ''),
        status: res.status,
        sizeKB: len > 0 ? Number((len / 1024).toFixed(1)) : null,
        contentType: res.headers.get('content-type') || '',
        cacheControl: res.headers.get('cache-control') || '',
      }
    } catch (err) {
      return { url: imgUrl.replace(siteUrl, ''), status: 0, error: err.message }
    }
  })

  const brokenImages = imageChecks.filter((i) => i.status !== 200)
  const heavyImages = imageChecks
    .filter((i) => i.sizeKB !== null && i.sizeKB > 250)
    .sort((a, b) => (b.sizeKB || 0) - (a.sizeKB || 0))
  const uncachedImages = imageChecks.filter(
    (i) => i.status === 200 && !/max-age=\d{5,}/i.test(i.cacheControl || ''),
  )

  // 5. Summarize aggregate findings
  const titlesOver60 = pages.filter((p) => p.titleLen > 60).map((p) => ({ path: p.path, len: p.titleLen, title: p.title }))
  const descsOver155 = pages.filter((p) => p.metaDescLen > 155).map((p) => ({ path: p.path, len: p.metaDescLen }))
  const descsOver160 = pages.filter((p) => p.metaDescLen > 160).map((p) => ({ path: p.path, len: p.metaDescLen }))
  const pagesWithSkippedHeadings = pages.filter((p) => p.skippedHeadingLevels.length > 0).map((p) => ({
    path: p.path,
    skips: p.skippedHeadingLevels,
  }))
  const pagesWithMissingImgDims = pages.filter((p) => p.missingDimensions > 0).map((p) => ({
    path: p.path,
    missingDimensions: p.missingDimensions,
  }))
  const pagesWithMissingAlt = pages.filter((p) => p.missingAlt > 0).map((p) => ({
    path: p.path,
    missingAlt: p.missingAlt,
  }))

  // Aggregate unique schema issues across routes
  const schemaIssueCounts = new Map()
  for (const p of pages) {
    for (const iss of p.schemaIssues) {
      schemaIssueCounts.set(iss, (schemaIssueCounts.get(iss) || 0) + 1)
    }
  }

  const summary = {
    generatedAt: new Date().toISOString(),
    siteUrl,
    totalRoutes: pages.length,
    protocolChecks,
    sitemapLastmod: {
      totalEntries: sitemapEntries.length,
      stampedTodayCount,
      uniqueLastmodCount: uniqueLastmods.length,
      note:
        stampedTodayCount > 45
          ? 'Dynamic new Date() in app/sitemap.ts stamps all non-blog pages with the current request timestamp on every fetch.'
          : 'Static/meaningful lastmod timestamps.',
    },
    securityHeadersHome: {
      hsts: protocolChecks[1].hops[0]?.hsts,
      csp: protocolChecks[1].hops[0]?.csp,
      cacheControl: protocolChecks[1].hops[0]?.cacheControl,
      contentEncoding: protocolChecks[1].hops[0]?.contentEncoding,
    },
    htmlStats: {
      avgHtmlKB: Number((pages.reduce((a, p) => a + p.htmlKB, 0) / pages.length).toFixed(1)),
      maxHtmlPage: [...pages].sort((a, b) => b.htmlKB - a.htmlKB)[0],
      avgTextHtmlRatio: Number((pages.reduce((a, p) => a + p.textHtmlRatio, 0) / pages.length).toFixed(1)),
      below10PctPages: pages.filter((p) => p.textHtmlRatio < 10 && !/privacy-policy|terms/.test(p.path)).map((p) => ({
        path: p.path,
        ratio: p.textHtmlRatio,
        htmlKB: p.htmlKB,
      })),
    },
    metadataChecks: {
      titlesOver60Count: titlesOver60.length,
      titlesOver60Sample: titlesOver60.slice(0, 10),
      descsOver155Count: descsOver155.length,
      descsOver160Count: descsOver160.length,
      descsOver160,
    },
    headingChecks: {
      pagesWithSkippedHeadingsCount: pagesWithSkippedHeadings.length,
      pagesWithSkippedHeadings: pagesWithSkippedHeadings.slice(0, 15),
    },
    imageChecks: {
      uniqueImagesChecked: imageChecks.length,
      brokenImages,
      heavyImagesCount: heavyImages.length,
      heavyImages: heavyImages.slice(0, 15),
      uncachedImagesCount: uncachedImages.length,
      uncachedImages: uncachedImages.slice(0, 10),
      pagesWithMissingImgDimsCount: pagesWithMissingImgDims.length,
      pagesWithMissingImgDims: pagesWithMissingImgDims.slice(0, 10),
      pagesWithMissingAltCount: pagesWithMissingAlt.length,
      pagesWithMissingAlt,
    },
    schemaChecks: {
      parseErrorsCount: pages.reduce((a, p) => a + p.schemaParseErrors.length, 0),
      issueSummary: Object.fromEntries(schemaIssueCounts.entries()),
    },
    externalLinks: [...externalLinks],
  }

  const files = writeReport('deep-technical-probe', { jsonData: summary })
  return { summary, files }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runDeepTechnicalProbe()
    .then(({ summary, files }) => {
      console.log(JSON.stringify({
        totalRoutes: summary.totalRoutes,
        protocolSummary: summary.protocolChecks.map((c) => ({
          start: c.startUrl,
          hops: c.hopCount,
          statuses: c.hops.map((h) => h.status),
          finalUrl: c.finalUrl,
        })),
        sitemapLastmod: summary.sitemapLastmod,
        securityHeadersHome: summary.securityHeadersHome,
        htmlStats: {
          avgHtmlKB: summary.htmlStats.avgHtmlKB,
          maxHtmlPath: summary.htmlStats.maxHtmlPage?.path,
          maxHtmlKB: summary.htmlStats.maxHtmlPage?.htmlKB,
          avgTextHtmlRatio: summary.htmlStats.avgTextHtmlRatio,
          below10PctCount: summary.htmlStats.below10PctPages.length,
        },
        metadataChecks: {
          titlesOver60Count: summary.metadataChecks.titlesOver60Count,
          descsOver155Count: summary.metadataChecks.descsOver155Count,
          descsOver160Count: summary.metadataChecks.descsOver160Count,
        },
        headingSkipsPages: summary.headingChecks.pagesWithSkippedHeadingsCount,
        imageSummary: {
          unique: summary.imageChecks.uniqueImagesChecked,
          broken: summary.imageChecks.brokenImages.length,
          heavyOver250KB: summary.imageChecks.heavyImagesCount,
          topHeavy: summary.imageChecks.heavyImages.slice(0, 8),
          uncached: summary.imageChecks.uncachedImagesCount,
          missingDimsPages: summary.imageChecks.pagesWithMissingImgDimsCount,
          missingAltPages: summary.imageChecks.pagesWithMissingAltCount,
        },
        schemaChecks: summary.schemaChecks,
        reportPath: files.latestJsonPath,
      }, null, 2))
    })
    .catch((err) => {
      console.error('[DEEP PROBE ERROR]', err.message)
      process.exit(1)
    })
}
