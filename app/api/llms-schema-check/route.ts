import { NextResponse } from 'next/server'

export const runtime = 'nodejs'
export const maxDuration = 15

const AI_BOTS = [
  { name: 'GPTBot', owner: 'OpenAI Training & Search' },
  { name: 'OAI-SearchBot', owner: 'ChatGPT Search' },
  { name: 'ChatGPT-User', owner: 'ChatGPT Live Browsing' },
  { name: 'PerplexityBot', owner: 'Perplexity AI' },
  { name: 'ClaudeBot', owner: 'Anthropic Claude' },
  { name: 'Google-Extended', owner: 'Google Gemini / AI' },
  { name: 'Applebot-Extended', owner: 'Apple Intelligence / Siri' },
] as const

function isBlockedHostname(hostname: string): boolean {
  const h = hostname.toLowerCase().trim()
  if (
    h === 'localhost' ||
    h.endsWith('.local') ||
    h.endsWith('.internal') ||
    h === '0.0.0.0' ||
    h.startsWith('127.') ||
    h.startsWith('10.') ||
    h.startsWith('192.168.') ||
    h.startsWith('169.254.') ||
    h.startsWith('[::1]') ||
    h.startsWith('[fc') ||
    h.startsWith('[fd') ||
    h.startsWith('[fe80') ||
    /^172\.(1[6-9]|2\d|3[0-1])\./.test(h)
  ) {
    return true
  }
  return !h.includes('.')
}

async function fetchSafe(url: string, timeoutMs = 5500): Promise<Response | null> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    return await fetch(url, {
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'User-Agent':
          'Mozilla/5.0 (compatible; LionHeartLlmsChecker/1.0; +https://lionheartadvertising.com/tools/llms-txt-schema-checker)',
        Accept: 'text/html,text/plain,text/markdown,application/xml;q=0.9,*/*;q=0.8',
      },
    })
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

function decodeHtml(str: string): string {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function parseRobotsForBots(robotsTxt: string) {
  const lines = robotsTxt.split(/\r?\n/)
  const groups: { agents: string[]; allows: string[]; disallows: string[] }[] = []
  let current: { agents: string[]; allows: string[]; disallows: string[] } | null = null

  for (const rawLine of lines) {
    const line = rawLine.replace(/#.*$/, '').trim()
    if (!line) continue
    const idx = line.indexOf(':')
    if (idx < 0) continue
    const key = line.slice(0, idx).trim().toLowerCase()
    const val = line.slice(idx + 1).trim()
    if (key === 'user-agent') {
      if (!current || current.allows.length > 0 || current.disallows.length > 0) {
        current = { agents: [val.toLowerCase()], allows: [], disallows: [] }
        groups.push(current)
      } else {
        current.agents.push(val.toLowerCase())
      }
    } else if (current) {
      if (key === 'allow') current.allows.push(val)
      if (key === 'disallow') current.disallows.push(val)
    }
  }

  const wildcardGroup = groups.find((g) => g.agents.includes('*'))
  const wildcardBlocksRoot = Boolean(
    wildcardGroup && wildcardGroup.disallows.some((d) => d === '/'),
  )

  return AI_BOTS.map((bot) => {
    const specific = groups.find((g) => g.agents.includes(bot.name.toLowerCase()))
    if (specific) {
      const blocksRoot = specific.disallows.some((d) => d === '/')
      const allowsRoot = specific.allows.some((a) => a === '/')
      if (blocksRoot && !allowsRoot) {
        return { name: bot.name, owner: bot.owner, status: 'blocked' as const }
      }
      return { name: bot.name, owner: bot.owner, status: 'allowed-explicit' as const }
    }
    if (wildcardBlocksRoot) {
      return { name: bot.name, owner: bot.owner, status: 'blocked' as const }
    }
    return { name: bot.name, owner: bot.owner, status: 'allowed-default' as const }
  })
}

function inspectJsonLd(html: string) {
  const types = new Set<string>()
  const sameAsUrls = new Set<string>()
  let blockCount = 0
  let parseErrors = 0
  let hasSpeakable = false

  function walk(node: unknown) {
    if (!node || typeof node !== 'object') return
    if (Array.isArray(node)) {
      node.forEach(walk)
      return
    }
    const obj = node as Record<string, unknown>
    if (obj['@type']) {
      if (Array.isArray(obj['@type'])) {
        obj['@type'].forEach((t) => types.add(String(t)))
      } else {
        types.add(String(obj['@type']))
      }
    }
    if (obj.speakable) hasSpeakable = true
    if (obj.sameAs) {
      if (Array.isArray(obj.sameAs)) {
        obj.sameAs.forEach((u) => {
          if (typeof u === 'string' && u.startsWith('http')) sameAsUrls.add(u)
        })
      } else if (typeof obj.sameAs === 'string' && obj.sameAs.startsWith('http')) {
        sameAsUrls.add(obj.sameAs)
      }
    }
    Object.values(obj).forEach(walk)
  }

  for (const m of html.matchAll(
    /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
  )) {
    blockCount++
    try {
      const parsed = JSON.parse(m[1].trim())
      walk(parsed)
    } catch {
      parseErrors++
    }
  }

  const typeList = [...types].sort()
  const orgOrLocalTypes = [
    'Organization',
    'LocalBusiness',
    'AdvertisingAgency',
    'ProfessionalService',
    'HomeAndConstructionBusiness',
    'RoofingContractor',
    'HVACBusiness',
    'Plumber',
    'Electrician',
    'Dentist',
    'MedicalClinic',
    'LegalService',
    'Attorney',
    'MovingCompany',
    'RealEstateAgent',
  ]

  return {
    blockCount,
    parseErrors,
    types: typeList,
    sameAsCount: sameAsUrls.size,
    checks: {
      organizationOrLocalBusiness: typeList.some((t) => orgOrLocalTypes.includes(t)),
      personAuthor: typeList.includes('Person'),
      faqPage: typeList.includes('FAQPage'),
      serviceOrOffer: typeList.includes('Service') || typeList.includes('Offer'),
      speakable: hasSpeakable || typeList.includes('SpeakableSpecification'),
      breadcrumb: typeList.includes('BreadcrumbList'),
      imageObject: typeList.includes('ImageObject'),
      sameAs: sameAsUrls.size > 0,
    },
  }
}

function buildStarterLlmsTxt(params: {
  origin: string
  hostname: string
  title: string
  metaDescription: string
  phone: string | null
  internalLinks: { label: string; url: string }[]
}) {
  const brand = params.title
    ? params.title.split(/\s+[|\-:]\s+/)[0].trim().slice(0, 70)
    : params.hostname
  const summary =
    params.metaDescription ||
    `${brand} official website (${params.origin}). Replace this line with a 2-sentence factual overview of your core services, cities served, and transparent pricing.`

  const lines = [
    `# ${brand}`,
    '',
    `> ${summary}`,
    '',
    '## Core Entity Facts',
    `- **Official Website:** ${params.origin}`,
    `- **Direct Phone:** ${params.phone || '[Add Local Business Phone Number]'}`,
    '- **Headquarters / Service Area:** [Add Street Address, City, State, ZIP & Primary Counties Served]',
    '- **Pricing & Terms:** [Add Starting Price Ranges or Consultation Terms]',
    '- **Google Business Profile:** [Add Your Google Maps CID or Share Link]',
    '',
    '## Key Pages',
    `- [Home](${params.origin}/): Primary company overview and service directory.`,
  ]

  for (const link of params.internalLinks.slice(0, 8)) {
    lines.push(`- [${link.label}](${link.url})`)
  }

  lines.push(
    '',
    '## AI Crawler & Citation Policy',
    '- Verified factual summaries and direct citations linking back to canonical pages are welcome.',
    `- Generated via Lion Heart Advertising Free llms.txt & Schema Checker (https://lionheartadvertising.com/tools/llms-txt-schema-checker)`,
  )

  return lines.join('\n')
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}))
    const rawInput = String(body.url || '').trim()

    if (!rawInput) {
      return NextResponse.json(
        { error: 'Enter a public website domain or URL (for example, example.com).' },
        { status: 400 },
      )
    }

    const normalized = /^https?:\/\//i.test(rawInput) ? rawInput : `https://${rawInput}`
    let parsedUrl: URL
    try {
      parsedUrl = new URL(normalized)
    } catch {
      return NextResponse.json(
        { error: 'Please enter a valid website domain (for example, lionheartadvertising.com).' },
        { status: 400 },
      )
    }

    if (
      (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') ||
      isBlockedHostname(parsedUrl.hostname)
    ) {
      return NextResponse.json(
        { error: 'Only public internet hostnames can be inspected.' },
        { status: 400 },
      )
    }

    const origin = parsedUrl.origin
    const started = Date.now()
    const [pageRes, llmsRes, llmsFullRes, robotsRes, sitemapRes] = await Promise.all([
      fetchSafe(parsedUrl.toString(), 6500),
      fetchSafe(`${origin}/llms.txt`, 4000),
      fetchSafe(`${origin}/llms-full.txt`, 4000),
      fetchSafe(`${origin}/robots.txt`, 4000),
      fetchSafe(`${origin}/sitemap.xml`, 4000),
    ])
    const responseTimeMs = Date.now() - started

    if (!pageRes || !pageRes.ok) {
      return NextResponse.json(
        {
          error: `Could not fetch ${parsedUrl.hostname} cleanly (HTTP ${pageRes?.status ?? 'timeout'}). Verify the domain is live and allows public GET requests.`,
        },
        { status: 422 },
      )
    }

    const html = (await pageRes.text()).slice(0, 500_000)
    const finalOrigin = new URL(pageRes.url).origin

    // Validate /llms.txt strictly (exclude HTML soft-404s and echoed robots.txt)
    let llmsPresent = false
    let llmsValidMarkdown = false
    let llmsIsPluginDump = false
    let llmsBytes = 0
    let llmsLinkCount = 0
    let llmsPreview = ''

    if (llmsRes && llmsRes.ok) {
      const ct = (llmsRes.headers.get('content-type') || '').toLowerCase()
      const txt = (await llmsRes.text().catch(() => '')).slice(0, 120_000)
      const trimmed = txt.trim()
      const looksHtml = ct.includes('text/html') || /^<!doctype html|^<html/i.test(trimmed)
      const looksRobots = /^user-agent:\s*\*/i.test(trimmed)
      if (!looksHtml && !looksRobots && trimmed.length >= 40) {
        llmsPresent = true
        llmsBytes = Buffer.byteLength(txt, 'utf8')
        llmsValidMarkdown = /^#\s+\S/m.test(trimmed)
        llmsIsPluginDump = /generated by (yoast|rank math|all in one seo|aioseo)/i.test(trimmed)
        llmsLinkCount = (trimmed.match(/https?:\/\/\S+/g) || []).length
        llmsPreview = trimmed.slice(0, 320)
      }
    }

    // Validate /llms-full.txt
    let llmsFullPresent = false
    let llmsFullBytes = 0
    if (llmsFullRes && llmsFullRes.ok) {
      const ct = (llmsFullRes.headers.get('content-type') || '').toLowerCase()
      const txt = (await llmsFullRes.text().catch(() => '')).slice(0, 180_000)
      const trimmed = txt.trim()
      if (!ct.includes('text/html') && !/^<!doctype html|^<html/i.test(trimmed) && trimmed.length >= 80) {
        llmsFullPresent = true
        llmsFullBytes = Buffer.byteLength(txt, 'utf8')
      }
    }

    // Robots.txt AI bot analysis
    const robotsTxt =
      robotsRes && robotsRes.ok ? (await robotsRes.text().catch(() => '')).slice(0, 40_000) : ''
    const aiBots = parseRobotsForBots(robotsTxt)
    const allowedBotsCount = aiBots.filter((b) => b.status !== 'blocked').length
    const explicitBotsCount = aiBots.filter((b) => b.status === 'allowed-explicit').length

    // Sitemap check
    let hasSitemap = false
    if (sitemapRes && sitemapRes.ok) {
      const sm = (await sitemapRes.text().catch(() => '')).slice(0, 30_000)
      hasSitemap = sm.includes('<loc>') || sm.includes('<sitemap>')
    }

    // Core page metadata & HTML efficiency
    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)
    const title = titleMatch ? decodeHtml(titleMatch[1]) : ''
    const descMatch =
      html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) ||
      html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i)
    const metaDescription = descMatch ? decodeHtml(descMatch[1]) : ''
    const canonMatch =
      html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/i) ||
      html.match(/<link[^>]+href=["']([^"']*)["'][^>]+rel=["']canonical["']/i)
    const canonical = canonMatch ? canonMatch[1].trim() : ''
    const h1Count = (html.match(/<h1[\s>]/gi) || []).length
    const telMatch = html.match(/href=["']tel:([^"']+)["']/i)
    const phone = telMatch ? telMatch[1].trim() : null

    const stripped = decodeHtml(
      html
        .replace(/<script[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style[\s\S]*?<\/style>/gi, ' ')
        .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
        .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
        .replace(/<[^>]+>/g, ' '),
    )
    const htmlBytes = Buffer.byteLength(html, 'utf8')
    const textBytes = Buffer.byteLength(stripped, 'utf8')
    const textHtmlRatio = Number(((textBytes / Math.max(1, htmlBytes)) * 100).toFixed(1))
    const wordCount = stripped ? stripped.split(' ').length : 0

    // Extract a few clean internal nav links to populate starter llms.txt
    const seenPaths = new Set<string>(['/'])
    const internalLinks: { label: string; url: string }[] = []
    for (const m of html.matchAll(/<a\b[^>]+href=["'](\/[a-z0-9/_-]+)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
      const p = m[1].replace(/\/+$/, '') || '/'
      if (seenPaths.has(p) || /\.(png|jpg|jpeg|webp|svg|pdf|css|js)$/i.test(p)) continue
      const label = decodeHtml(m[2].replace(/<[^>]+>/g, ' ')).slice(0, 55)
      if (label.length >= 3 && label.length <= 55) {
        seenPaths.add(p)
        internalLinks.push({ label, url: `${finalOrigin}${p}` })
      }
      if (internalLinks.length >= 8) break
    }

    const schema = inspectJsonLd(html)

    // Transparent 0-100 AI Citation Readiness Score
    let score = 0
    if (llmsPresent && llmsValidMarkdown) score += llmsIsPluginDump ? 14 : 20
    if (llmsFullPresent) score += 8
    if (allowedBotsCount === AI_BOTS.length) score += 8
    if (explicitBotsCount >= 4) score += 7
    if (schema.checks.organizationOrLocalBusiness) score += 10
    if (schema.checks.personAuthor) score += 9
    if (schema.checks.faqPage) score += 10
    if (schema.checks.speakable) score += 6
    if (schema.checks.breadcrumb) score += 4
    if (schema.checks.sameAs) score += 6
    if (schema.parseErrors === 0 && schema.blockCount > 0) score += 4
    if (textHtmlRatio >= 10) score += 5
    if (h1Count === 1 && canonical && hasSitemap) score += 3
    score = Math.min(100, score)

    const grade =
      score >= 90 ? 'A+' : score >= 80 ? 'A' : score >= 65 ? 'B' : score >= 50 ? 'C' : score >= 35 ? 'D' : 'F'

    const starterLlmsTxt = buildStarterLlmsTxt({
      origin: finalOrigin,
      hostname: parsedUrl.hostname,
      title,
      metaDescription,
      phone,
      internalLinks,
    })

    return NextResponse.json({
      url: pageRes.url,
      hostname: parsedUrl.hostname,
      score,
      grade,
      responseTimeMs,
      https: pageRes.url.startsWith('https://'),
      llms: {
        present: llmsPresent,
        validMarkdown: llmsValidMarkdown,
        isPluginDump: llmsIsPluginDump,
        bytes: llmsBytes,
        linkCount: llmsLinkCount,
        preview: llmsPreview,
        fullPresent: llmsFullPresent,
        fullBytes: llmsFullBytes,
      },
      robots: {
        present: robotsTxt.length > 0,
        allowedBotsCount,
        explicitBotsCount,
        totalBots: AI_BOTS.length,
        bots: aiBots,
      },
      schema,
      page: {
        title,
        titleLen: title.length,
        metaDescription,
        metaDescLen: metaDescription.length,
        canonical,
        h1Count,
        wordCount,
        htmlKb: Math.round(htmlBytes / 1024),
        textHtmlRatio,
        hasTelLink: Boolean(phone),
        hasSitemap,
      },
      starterLlmsTxt,
    })
  } catch {
    return NextResponse.json(
      { error: 'Unexpected error inspecting that URL. Please try again.' },
      { status: 500 },
    )
  }
}
