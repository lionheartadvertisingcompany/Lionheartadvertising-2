#!/usr/bin/env node
/**
 * Local Production Full Audit — Mirrors Google Search Console, Bing Webmaster Tools,
 * Semrush Site Audit, Ahrefs Site Audit & Lion Heart 4-Pillar SEO/AIO/AEO/GEO Auditor.
 */
import fs from 'node:fs'
import path from 'node:path'

const BASE = process.env.AUDIT_BASE || 'http://127.0.0.1:3077'
const PROD_ORIGIN = 'https://lionheartadvertising.com'
const REQUIRED_AI_BOTS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
  'ClaudeBot',
  'Google-Extended',
  'Applebot-Extended',
]

const LEGACY_REDIRECTS = [
  ['/what-is-lead-generation-a-comprehensive-guide', '/blog/what-is-lead-generation-comprehensive-guide'],
  ['/measuring-the-effectiveness-of-lead-generation-strategies-a-comprehensive-guide', '/blog/measuring-lead-generation-effectiveness-metrics-guide'],
  ['/using-lead-generation-metrics-to-improve-customer-experience', '/blog/lead-generation-metrics-customer-experience'],
  ['/the-benefits-of-bing-ads-for-businesses-a-comprehensive-guide', '/blog/benefits-of-bing-ads-microsoft-advertising-guide'],
  ['/the-top-products-and-services-sold-on-paid-advertising', '/services/digital-marketing'],
  ['/how-long-does-local-seo-usually-take', '/blog/local-seo-google-map-pack-20-mile-radius-monmouth-county'],
  ['/services/search-engine-optimization/link-building', '/blog/earned-backlinks-digital-pr-vs-spammy-link-building'],
  ['/services/search-engine-optimization/local-seo', '/blog/local-seo-google-map-pack-20-mile-radius-monmouth-county'],
  ['/services/search-engine-marketing/bing-ads-management', '/blog/benefits-of-bing-ads-microsoft-advertising-guide'],
  ['/services/lead-generation', '/services/digital-marketing'],
  ['/services/website-design', '/services/web-development'],
  ['/location', '/locations'],
  ['/agency/press-room', '/services/public-relations'],
  ['/blog/local-seo', '/blog/local-seo-google-map-pack-20-mile-radius-monmouth-county'],
  ['/tutorials/what-are-local-business-citations', '/diy/local-seo'],
  ['/category/tutorials', '/diy'],
  ['/category/tutorials/local-seo', '/diy/local-seo'],
  ['/category/lead-generation', '/blog'],
  ['/tag/local-seo', '/blog/local-seo-google-map-pack-20-mile-radius-monmouth-county'],
  ['/uncategorized/hello-world', '/blog'],
  ['/author/admin', '/founder'],
  ['/2018/05/27', '/blog'],
  ['/optimization-pricing', '/compare'],
  ['/our-works', '/showcase'],
  ['/our-works/self-storage-advertising', '/showcase'],
  ['/our-works/vapor-shop-advertising', '/showcase'],
  ['/our-works/weather-mobile-app', '/services/custom-app-development'],
  ['/project-category/1-photography', '/showcase'],
  ['/project-category/3-corporate-identity', '/services/branding-design'],
  ['/product/high-traffic-business-program', '/services/digital-marketing'],
  ['/product/optimize-web-appearance-starter', '/services/aeo-geo-ai-search'],
  ['/product/web-optimization-starter', '/services/aeo-geo-ai-search'],
  ['/website-terms-and-conditions', '/terms'],
  ['/q-a', '/qa'],
  ['/places/lion-heart-advertising', '/about'],
  ['/places/batcat-media-group', '/locations'],
  ['/sitemap_index.xml', '/sitemap.xml'],
  ['/product_cat-sitemap.xml', '/sitemap.xml'],
  ['/sitemap-product.xml', '/sitemap.xml'],
  ['/sitemap-archives.xml', '/sitemap.xml'],
  ['/sitemap-custom-posts.xml', '/sitemap.xml'],
  ['/sitemap.txt', '/sitemap.xml'],
  ['/services?_escaped_fragment_=/contact', '/contact'],
  ['/services?_escaped_fragment_=/webdesign', '/services/web-development'],
  ['/services?_escaped_fragment_=/strategy', '/services/strategy-analytics'],
  ['/establishing-a-strong-online-presence-a-step-by-step-guide-2', '/blog/high-converting-local-service-landing-page-ux-checklist'],
  ['/add-listing/places', '/locations'],
  ['/category-sitemap.xml', '/sitemap.xml'],
  ['/dt_portfolio-sitemap.xml', '/sitemap.xml'],
]

function decodeEntities(s) {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&nbsp;/g, ' ')
}

function parseJsonLd(html) {
  const types = new Set()
  const invalid = []
  let rawAll = ''
  let count = 0

  function walk(node) {
    if (!node || typeof node !== 'object') return
    if (Array.isArray(node)) {
      node.forEach(walk)
      return
    }
    if (node['@type']) {
      if (Array.isArray(node['@type'])) node['@type'].forEach((t) => types.add(String(t)))
      else types.add(String(node['@type']))
    }
    Object.values(node).forEach(walk)
  }

  for (const m of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    count++
    try {
      const parsed = JSON.parse(m[1].trim())
      walk(parsed)
      rawAll += ' ' + JSON.stringify(parsed)
    } catch (e) {
      invalid.push(e.message)
    }
  }

  return {
    count,
    invalid,
    types: [...types],
    hasGeoCircle: types.has('GeoCircle') || rawAll.includes('"GeoCircle"'),
    hasGeoCoords: types.has('GeoCoordinates') || rawAll.includes('"GeoCoordinates"'),
    hasFaqSchema: types.has('FAQPage') || types.has('Question'),
    hasServiceSchema: types.has('Service') || types.has('Offer'),
    hasLocalBusiness: types.has('LocalBusiness'),
    invalidTypes: [...types].filter((t) => ['AdvertisingAgency', 'MarketingAgency'].includes(t)),
    hasBreadcrumb: types.has('BreadcrumbList'),
    hasImageObject: types.has('ImageObject'),
    hasBlogPosting: types.has('BlogPosting'),
    hasHowTo: types.has('HowTo'),
    hasGbpCid: rawAll.includes('16598263531711260387'),
    hasSameAs: rawAll.includes('"sameAs"'),
  }
}

async function main() {
  // 1. Fetch sitemap
  const smRes = await fetch(`${BASE}/sitemap.xml`)
  if (!smRes.ok) throw new Error(`sitemap.xml returned ${smRes.status}`)
  const smXml = await smRes.text()
  const prodUrls = [...smXml.matchAll(/<loc>([^<]+)<\/loc>/gi)].map((m) => m[1].trim())
  const paths = prodUrls.map((u) => new URL(u).pathname || '/')
  console.log(`Sitemap URLs discovered: ${paths.length}`)

  // 2. Fetch infrastructure artifacts
  const [robotsRes, llmsRes, llmsFullRes, idxNowRes, gscRes] = await Promise.all([
    fetch(`${BASE}/robots.txt`),
    fetch(`${BASE}/llms.txt`),
    fetch(`${BASE}/llms-full.txt`),
    fetch(`${BASE}/7c8f4a9e2b1d4c6fa8e3b9d01f5e7a2c.txt`),
    fetch(`${BASE}/googlec71c18c0775a0a3b.html`),
  ])
  const robotsTxt = await robotsRes.text()
  const llmsTxt = await llmsRes.text()
  const llmsFullTxt = await llmsFullRes.text()
  const combinedLlms = `${llmsTxt}\n${llmsFullTxt}`

  // 3. Crawl all sitemap routes
  const pages = []
  const allImgSrcs = new Set()
  const allInternalTargets = new Set()
  const inboundCount = new Map(paths.map((p) => [p, 0]))
  const titleMap = new Map()
  const descMap = new Map()

  for (const p of paths) {
    const t0 = performance.now()
    const res = await fetch(`${BASE}${p}`, { redirect: 'follow' })
    const ttfbMs = Math.round(performance.now() - t0)
    const html = await res.text()
    const isLegal = /\/(privacy-policy|terms)\b/i.test(p)
    const expectedCanon = `${PROD_ORIGIN}${p === '/' ? '' : p}`

    const titleM = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)
    const title = titleM ? decodeEntities(titleM[1].replace(/\s+/g, ' ').trim()) : ''
    const descM =
      html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) ||
      html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i)
    const metaDesc = descM ? decodeEntities(descM[1].trim()) : ''
    const canonM =
      html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/i) ||
      html.match(/<link[^>]+href=["']([^"']*)["'][^>]+rel=["']canonical["']/i)
    const canonical = canonM ? canonM[1].trim() : ''

    const ogComplete =
      /property=["']og:title["']/i.test(html) &&
      /property=["']og:description["']/i.test(html) &&
      /property=["']og:image["']/i.test(html) &&
      /name=["']twitter:card["']/i.test(html)

    const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)]
    const h2h3 = [...html.matchAll(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/gi)]
      .map((m) => decodeEntities(m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()))
      .filter(Boolean)
    const questionHeadings = h2h3.filter(
      (h) => h.endsWith('?') || /^(what|how|why|where|when|who|can|does|do|is|are|should|which)\b/i.test(h),
    )

    const answerParas = [...html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
      .map((m) => decodeEntities(m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()))
      .filter((t) => {
        const wc = t.split(/\s+/).filter(Boolean).length
        return wc >= 25 && wc <= 95
      }).length

    const listCount = (html.match(/<(ul|ol|table|dl)[\s>]/gi) || []).length

    // Images
    const imgTags = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0])
    let missingAlt = 0
    let missingDims = 0
    for (const tag of imgTags) {
      if (!/\balt\s*=\s*["'][^"']+["']/i.test(tag)) missingAlt++
      if (!/\bwidth\s*=/i.test(tag) || !/\bheight\s*=/i.test(tag)) missingDims++
      const srcM = tag.match(/\bsrc\s*=\s*["']([^"']+)["']/i)
      if (srcM && srcM[1].startsWith('/')) allImgSrcs.add(srcM[1])
    }

    // Internal links
    const outLinks = new Set()
    for (const m of html.matchAll(/<a\b[^>]+href=["']([^"']+)["']/gi)) {
      const raw = m[1].trim()
      if (!raw || raw.startsWith('#') || raw.startsWith('tel:') || raw.startsWith('mailto:') || raw.startsWith('http')) {
        continue
      }
      const cleanPath = raw.split('#')[0].split('?')[0].replace(/\/+$/, '') || '/'
      outLinks.add(cleanPath)
      allInternalTargets.add(cleanPath)
      if (cleanPath !== p && inboundCount.has(cleanPath)) {
        inboundCount.set(cleanPath, inboundCount.get(cleanPath) + 1)
      }
    }

    // Visible text & ratio
    const stripped = decodeEntities(
      html
        .replace(/<script[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style[\s\S]*?<\/style>/gi, ' ')
        .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
        .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    const words = stripped ? stripped.split(' ').length : 0
    const textHtmlRatio = Number(((Buffer.byteLength(stripped) / Math.max(1, Buffer.byteLength(html))) * 100).toFixed(1))

    const schema = parseJsonLd(html)
    const landmarksOk = /<main[\s>]/i.test(html) && /<header[\s>]/i.test(html) && /<footer[\s>]/i.test(html)
    const hasTel = /href=["']tel:/i.test(html)
    const hasPhone = stripped.replace(/\D/g, '').includes('7327574841')
    const hasAH = /atlantic highlands/i.test(stripped)

    if (title) titleMap.set(title, [...(titleMap.get(title) || []), p])
    if (metaDesc) descMap.set(metaDesc, [...(descMap.get(metaDesc) || []), p])

    const issues = []
    if (res.status !== 200) issues.push(`HTTP ${res.status}`)
    if (title.length < 30 || title.length > 65) issues.push(`Title len ${title.length} (30-65)`)
    if (metaDesc.length < 110 || metaDesc.length > 165) issues.push(`Desc len ${metaDesc.length} (110-165)`)
    if (canonical !== expectedCanon) issues.push(`Canonical mismatch: ${canonical} != ${expectedCanon}`)
    if (h1s.length !== 1) issues.push(`H1 count ${h1s.length}`)
    if (!ogComplete) issues.push('Incomplete OG/Twitter tags')
    if (missingAlt > 0) issues.push(`${missingAlt} img missing alt`)
    if (missingDims > 0) issues.push(`${missingDims} img missing width/height`)
    if (!isLegal && words < 300) issues.push(`Thin words (${words})`)
    if (!isLegal && textHtmlRatio < 10) issues.push(`Low Text/HTML (${textHtmlRatio}%)`)
    if (schema.invalid.length > 0) issues.push(`Invalid JSON-LD (${schema.invalid.length})`)
    if (schema.invalidTypes.length > 0) issues.push(`Invalid Schema.org @type (${schema.invalidTypes.join(', ')})`)
    if (!landmarksOk) issues.push('Missing semantic landmarks')
    if (!isLegal && !schema.hasFaqSchema) issues.push('Missing FAQPage schema')

    pages.push({
      path: p,
      isLegal,
      status: res.status,
      ttfbMs,
      titleLen: title.length,
      descLen: metaDesc.length,
      canonicalOk: canonical === expectedCanon,
      h1Ok: h1s.length === 1,
      ogComplete,
      words,
      textHtmlRatio,
      missingAlt,
      missingDims,
      questionHeadings: questionHeadings.length,
      answerParas,
      listCount,
      schema,
      landmarksOk,
      napOk: hasTel && hasPhone && hasAH,
      issues,
    })
  }

  // 4. Verify all images return HTTP 200
  const brokenImages = []
  for (const src of allImgSrcs) {
    const r = await fetch(`${BASE}${src}`, { method: 'HEAD' })
    if (!r.ok) brokenImages.push(`${src} (${r.status})`)
  }

  // 5. Verify all internal links return HTTP 200
  const brokenLinks = []
  for (const target of allInternalTargets) {
    const r = await fetch(`${BASE}${target}`, { redirect: 'follow' })
    if (!r.ok) brokenLinks.push(`${target} (${r.status})`)
  }

  // 6. Verify all 15 sample legacy 301/308 WordPress redirects
  const redirectResults = []
  for (const [src, expectedDest] of LEGACY_REDIRECTS) {
    const r = await fetch(`${BASE}${src}`, { redirect: 'manual' })
    const loc = r.headers.get('location') || ''
    const ok = (r.status === 301 || r.status === 308) && loc.endsWith(expectedDest)
    redirectResults.push({ src, status: r.status, loc, expectedDest, ok })
  }

  // 7. Compute 4-pillar scores matching search-ops/optimizers/audit-seo-aio-aeo-geo.mjs
  const total = pages.length
  const core = pages.filter((p) => !p.isLegal)
  const dupTitles = [...titleMap.entries()].filter(([, arr]) => arr.length > 1)
  const dupDescs = [...descMap.entries()].filter(([, arr]) => arr.length > 1)
  const orphans = pages.filter((p) => p.path !== '/' && (inboundCount.get(p.path) || 0) === 0).map((p) => p.path)
  const weakInbound = pages
    .filter((p) => !p.isLegal && p.path !== '/' && (inboundCount.get(p.path) || 0) < 2)
    .map((p) => `${p.path} (${inboundCount.get(p.path)})`)

  const missingLlms = core.filter((p) => !combinedLlms.includes(`${PROD_ORIGIN}${p.path === '/' ? '' : p.path}`) && !combinedLlms.includes(p.path)).map((p) => p.path)
  const aiBotsAllowed = REQUIRED_AI_BOTS.filter((b) => robotsTxt.includes(b)).length

  const seoScore = Math.round(
    (pages.filter((p) => p.status === 200).length / total) * 25 +
      (pages.filter((p) => p.canonicalOk).length / total) * 15 +
      (pages.filter((p) => p.titleLen >= 30 && p.titleLen <= 65).length / total) * 12 +
      (pages.filter((p) => p.descLen >= 110 && p.descLen <= 165).length / total) * 12 +
      (pages.filter((p) => p.h1Ok).length / total) * 10 +
      (pages.filter((p) => p.ogComplete).length / total) * 8 +
      Math.max(0, 1 - (dupTitles.length + dupDescs.length) * 0.1) * 10 +
      (1 - orphans.length / total) * 8,
  )

  const aioScore = Math.round(
    (aiBotsAllowed / REQUIRED_AI_BOTS.length) * 25 +
      ((llmsRes.ok ? 0.5 : 0) + (llmsFullRes.ok ? 0.5 : 0)) * 20 +
      ((core.length - missingLlms.length) / core.length) * 15 +
      (pages.filter((p) => p.schema.count > 0 && p.schema.invalid.length === 0).length / total) * 20 +
      (core.filter((p) => p.textHtmlRatio >= 10).length / core.length) * 10 +
      (pages.filter((p) => p.landmarksOk).length / total) * 10,
  )

  const aeoScore = Math.round(
    (core.filter((p) => p.schema.hasFaqSchema || p.questionHeadings >= 2).length / core.length) * 28 +
      (core.filter((p) => p.schema.hasFaqSchema).length / core.length) * 22 +
      (core.filter((p) => p.answerParas >= 3).length / core.length) * 20 +
      (core.filter((p) => p.listCount >= 2).length / core.length) * 15 +
      (core.filter((p) => p.schema.hasServiceSchema || p.schema.hasLocalBusiness).length / core.length) * 15,
  )

  const locPages = pages.filter((p) => p.path.startsWith('/locations/'))
  const geoScore = Math.round(
    (pages.filter((p) => p.schema.hasLocalBusiness).length / total) * 25 +
      (pages.filter((p) => p.schema.hasGeoCircle || p.schema.hasGeoCoords).length / total) * 20 +
      (core.filter((p) => p.napOk).length / core.length) * 20 +
      (pages.filter((p) => p.schema.hasGbpCid && p.schema.hasSameAs).length / total) * 15 +
      (locPages.filter((p) => p.status === 200 && p.words >= 500 && p.schema.hasLocalBusiness).length / Math.max(1, locPages.length)) * 20,
  )

  const overall = Math.round((seoScore + aioScore + aeoScore + geoScore) / 4)
  const avgRatio = (core.reduce((a, p) => a + p.textHtmlRatio, 0) / core.length).toFixed(1)
  const minRatioPage = core.reduce((min, p) => (p.textHtmlRatio < min.textHtmlRatio ? p : min), core[0])
  const maxRatioPage = core.reduce((max, p) => (p.textHtmlRatio > max.textHtmlRatio ? p : max), core[0])
  const avgWords = Math.round(core.reduce((a, p) => a + p.words, 0) / core.length)
  const avgTtfb = Math.round(pages.reduce((a, p) => a + p.ttfbMs, 0) / total)
  const issuePages = pages.filter((p) => p.issues.length > 0)

  console.log('\n================ 4-PILLAR FULL SITE AUDIT ================')
  console.log(`Routes Audited: ${total} (${core.length} core + ${total - core.length} legal)`)
  console.log(`OVERALL: ${overall}/100 | SEO: ${seoScore} | AIO: ${aioScore} | AEO: ${aeoScore} | GEO: ${geoScore}`)
  console.log(`Avg TTFB: ${avgTtfb}ms | Avg Core Words: ${avgWords} | Avg Text/HTML: ${avgRatio}% (min: ${minRatioPage.textHtmlRatio}% on ${minRatioPage.path}, max: ${maxRatioPage.textHtmlRatio}% on ${maxRatioPage.path})`)
  console.log(`llms.txt parity: ${core.length - missingLlms.length}/${core.length} | AI Crawlers allowed: ${aiBotsAllowed}/${REQUIRED_AI_BOTS.length}`)
  console.log(`IndexNow 200: ${idxNowRes.ok} | GSC HTML 200: ${gscRes.ok}`)
  console.log(`Duplicate Titles: ${dupTitles.length} | Duplicate Descs: ${dupDescs.length} | Orphan Pages: ${orphans.length}`)
  console.log(`Weak Inbound (<2 links): ${weakInbound.length}${weakInbound.length ? ' -> ' + weakInbound.join(', ') : ''}`)
  console.log(`Unique Images Verified: ${allImgSrcs.size} | Broken Images: ${brokenImages.length}`)
  console.log(`Unique Internal Links Verified: ${allInternalTargets.size} | Broken Links: ${brokenLinks.length}`)
  console.log(`Legacy 301/308 Redirects Verified: ${redirectResults.filter((r) => r.ok).length}/${redirectResults.length}`)

  if (dupTitles.length) console.log('DUP TITLES:', dupTitles)
  if (dupDescs.length) console.log('DUP DESCS:', dupDescs)
  if (brokenImages.length) console.log('BROKEN IMAGES:', brokenImages)
  if (brokenLinks.length) console.log('BROKEN LINKS:', brokenLinks)
  if (missingLlms.length) console.log('MISSING LLMS:', missingLlms)
  const failedRedirects = redirectResults.filter((r) => !r.ok)
  if (failedRedirects.length) console.log('FAILED REDIRECTS:', failedRedirects)

  if (issuePages.length > 0) {
    console.log(`\nPages with Notes (${issuePages.length}):`)
    for (const p of issuePages) {
      console.log(`  - ${p.path}: ${p.issues.join(' | ')} (words=${p.words}, ratio=${p.textHtmlRatio}%)`)
    }
  } else {
    console.log(`\nZERO PAGE-LEVEL ISSUES ACROSS ALL ${paths.length} ROUTES!`)
  }

  // Save JSON report to search-ops/reports/latest-local-overhaul-audit.json
  const outDir = path.join(process.cwd(), 'search-ops', 'reports')
  fs.mkdirSync(outDir, { recursive: true })
  fs.writeFileSync(
    path.join(outDir, 'latest-local-overhaul-audit.json'),
    JSON.stringify(
      {
        overall,
        seoScore,
        aioScore,
        aeoScore,
        geoScore,
        avgRatio: Number(avgRatio),
        minRatioPage: { path: minRatioPage.path, ratio: minRatioPage.textHtmlRatio },
        maxRatioPage: { path: maxRatioPage.path, ratio: maxRatioPage.textHtmlRatio },
        avgWords,
        avgTtfb,
        totalRoutes: total,
        uniqueImages: allImgSrcs.size,
        brokenImages,
        brokenLinks,
        orphans,
        weakInbound,
        missingLlms,
        redirectPass: `${redirectResults.filter((r) => r.ok).length}/${redirectResults.length}`,
        issuePages: issuePages.map((p) => ({ path: p.path, issues: p.issues, ratio: p.textHtmlRatio, words: p.words })),
      },
      null,
      2,
    ),
  )
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
