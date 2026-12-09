import { NextResponse } from 'next/server'

export const runtime = 'nodejs'
export const maxDuration = 15

interface LiveFinding {
  status: 'critical' | 'warning' | 'pass'
  title: string
  detail: string
  fix: string
}

function isBlockedHostname(hostname: string): boolean {
  const h = hostname.toLowerCase()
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
    /^172\.(1[6-9]|2\d|3[0-1])\./.test(h)
  ) {
    return true
  }
  return !h.includes('.')
}

async function fetchWithTimeout(url: string, timeoutMs = 5500): Promise<Response | null> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const res = await fetch(url, {
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'User-Agent':
          'Mozilla/5.0 (compatible; LionHeartAEOAuditor/2.0; +https://lionheartadvertising.com)',
        Accept: 'text/html,text/plain,application/xml;q=0.9,*/*;q=0.8',
      },
    })
    return res
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

function extractTextAndStats(html: string) {
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)
  const title = titleMatch ? titleMatch[1].replace(/\s+/g, ' ').trim() : ''

  const descMatch =
    html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) ||
    html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i)
  const metaDescription = descMatch ? descMatch[1].trim() : ''

  const canonicalMatch =
    html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/i) ||
    html.match(/<link[^>]+href=["']([^"']*)["'][^>]+rel=["']canonical["']/i)
  const canonical = canonicalMatch ? canonicalMatch[1].trim() : ''

  const h1Count = (html.match(/<h1[\s>]/gi) || []).length
  const hasTelLink = /href=["']tel:/i.test(html)
  const hasViewport = /name=["']viewport["']/i.test(html)

  // Extract JSON-LD @type occurrences
  const schemaTypes = new Set<string>()
  const ldMatches = html.matchAll(
    /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
  )
  for (const m of ldMatches) {
    const raw = m[1] || ''
    for (const tm of raw.matchAll(/"@type"\s*:\s*"([^"]+)"/g)) {
      schemaTypes.add(tm[1])
    }
    for (const am of raw.matchAll(/"@type"\s*:\s*\[([^\]]+)\]/g)) {
      for (const inner of am[1].matchAll(/"([^"]+)"/g)) {
        schemaTypes.add(inner[1])
      }
    }
  }

  // Compute approximate raw text-to-HTML ratio
  const stripped = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  const wordCount = stripped ? stripped.split(' ').length : 0
  const htmlBytes = Buffer.byteLength(html, 'utf8')
  const textBytes = Buffer.byteLength(stripped, 'utf8')
  const textHtmlRatio = htmlBytes > 0 ? Number(((textBytes / htmlBytes) * 100).toFixed(1)) : 0

  return {
    title,
    metaDescription,
    canonical,
    h1Count,
    hasTelLink,
    hasViewport,
    schemaTypes: Array.from(schemaTypes),
    wordCount,
    textHtmlRatio,
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}))
    const rawInput = String(body.url || '').trim()
    const region = String(body.region || 'atlantic-highlands-nj')
    const spend = String(body.spend || 'growth')

    const savingsMap: Record<string, string> = {
      starter: '$12,400 / yr',
      growth: '$38,400 / yr',
      legacy: '$74,000+ / yr',
    }
    const estimatedAnnualSavings = savingsMap[spend] || '$38,400 / yr'

    const regionLabels: Record<string, string> = {
      'atlantic-highlands-nj': 'Atlantic Highlands / Monmouth County, NJ',
      'delray-fl': 'Delray Beach / Palm Beach County, FL',
      national: 'National / Multi-State',
    }
    const regionLabel = regionLabels[region] || regionLabels['atlantic-highlands-nj']

    // Try normalizing input into a real public URL
    let parsedUrl: URL | null = null
    const looksLikeDomain = /^[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i.test(
      rawInput.replace(/^https?:\/\//i, '').trim(),
    )

    if (looksLikeDomain) {
      const candidate = /^https?:\/\//i.test(rawInput) ? rawInput : `https://${rawInput}`
      try {
        const u = new URL(candidate)
        if ((u.protocol === 'http:' || u.protocol === 'https:') && !isBlockedHostname(u.hostname)) {
          parsedUrl = u
        }
      } catch {
        parsedUrl = null
      }
    }

    if (!parsedUrl) {
      return NextResponse.json({
        mode: 'benchmark',
        domain: rawInput || 'yourbusiness.com',
        regionLabel,
        estimatedAnnualSavings,
        aeoScore: 38,
        schemaScore: 42,
        voiceScore: 31,
        telemetry: null,
        findings: [
          {
            status: 'critical',
            title: 'Enter a Live Domain (e.g. yoursite.com) for Real-Time HTML & AI Crawl Telemetry',
            detail: `We ran ${regionLabel} local benchmark projections for "${rawInput || 'your business'}". Enter a full domain URL to inspect live llms.txt, Schema.org JSON-LD, robots.txt AI crawler rules, and Text-to-HTML ratio in real time.`,
            fix: 'Re-run with your live website URL (e.g. example.com) or call (732) 757-4841 for a manual 15-minute review.',
          },
          {
            status: 'critical',
            title: 'After-Hours Missed-Call Revenue Leak Exposure',
            detail:
              'Over 60% of high-intent local calls happen after 5:00 PM or while your team is on another line. Without a 24/7 AI Voice Receptionist and <60-second SMS rescue, callers immediately dial your next local competitor.',
            fix: 'Activate Lion Heart’s $499/mo 24/7 Bilingual AI Voice Receptionist & Missed-Call SMS Rescue.',
          },
        ],
      })
    }

    const origin = parsedUrl.origin
    const started = Date.now()
    const [pageRes, robotsRes, llmsRes, sitemapRes] = await Promise.all([
      fetchWithTimeout(parsedUrl.toString(), 6000),
      fetchWithTimeout(`${origin}/robots.txt`, 3500),
      fetchWithTimeout(`${origin}/llms.txt`, 3500),
      fetchWithTimeout(`${origin}/sitemap.xml`, 3500),
    ])
    const responseTimeMs = Date.now() - started

    if (!pageRes || !pageRes.ok) {
      return NextResponse.json({
        mode: 'unreachable',
        domain: parsedUrl.hostname,
        regionLabel,
        estimatedAnnualSavings,
        aeoScore: 35,
        schemaScore: 30,
        voiceScore: 30,
        telemetry: {
          httpStatus: pageRes?.status ?? 0,
          responseTimeMs,
          https: parsedUrl.protocol === 'https:',
        },
        findings: [
          {
            status: 'critical',
            title: `Site Returned HTTP ${pageRes?.status ?? 'Timeout'} to Automated AI & Search Crawlers`,
            detail: `Our live crawler could not fetch ${parsedUrl.hostname} cleanly (HTTP ${pageRes?.status ?? 'timeout'}). If security plugins or slow servers block bots, GPTBot, PerplexityBot, and Googlebot can fail to index your pages accurately.`,
            fix: 'Migrate to clean 100/100 Core Web Vitals Next.js hosting with explicit AI crawler permissions in robots.txt.',
          },
          {
            status: 'warning',
            title: 'Missing Verifiable AI Discovery & 24/7 Call Capture Confirmation',
            detail:
              'Without accessible HTML, structured LocalBusiness/FAQPage JSON-LD, and llms.txt, Answer Engines struggle to cite your business in ChatGPT and Google AI Overviews.',
            fix: 'Book a free 15-minute live walkthrough with our Atlantic Highlands or Delray Beach engineers.',
          },
        ],
      })
    }

    const html = (await pageRes.text()).slice(0, 450_000)
    const robotsTxt = robotsRes && robotsRes.ok ? (await robotsRes.text()).slice(0, 20_000) : ''
    const hasLlmsTxt = Boolean(
      llmsRes &&
        llmsRes.ok &&
        (llmsRes.headers.get('content-type') || '').toLowerCase().includes('text/plain'),
    )
    const hasSitemap = Boolean(
      sitemapRes &&
        sitemapRes.ok &&
        (await sitemapRes.text().catch(() => '')).includes('<loc>'),
    )

    const stats = extractTextAndStats(html)
    const isHttps = pageRes.url.startsWith('https://')
    const blocksGptBot = /user-agent:\s*gptbot[\s\S]{0,120}disallow:\s*\//i.test(robotsTxt)

    // Score calculation grounded in REAL observed signals
    let aeoScore = 30
    if (hasLlmsTxt) aeoScore += 22
    if (!blocksGptBot) aeoScore += 12
    if (stats.schemaTypes.includes('FAQPage')) aeoScore += 18
    if (stats.wordCount >= 800) aeoScore += 10
    if (stats.textHtmlRatio >= 10) aeoScore += 8
    aeoScore = Math.min(98, aeoScore)

    let schemaScore = 20
    if (isHttps) schemaScore += 12
    if (stats.title.length >= 25 && stats.title.length <= 65) schemaScore += 12
    if (stats.metaDescription.length >= 70 && stats.metaDescription.length <= 165) schemaScore += 12
    if (stats.canonical) schemaScore += 10
    if (hasSitemap) schemaScore += 10
    if (stats.h1Count === 1) schemaScore += 8
    if (
      stats.schemaTypes.some((t) =>
        ['LocalBusiness', 'AdvertisingAgency', 'Organization', 'ProfessionalService', 'Service'].includes(t),
      )
    ) {
      schemaScore += 16
    }
    schemaScore = Math.min(98, schemaScore)

    let voiceScore = 34
    if (stats.hasTelLink) voiceScore += 18
    if (stats.hasViewport) voiceScore += 10
    if (responseTimeMs < 1200) voiceScore += 10
    voiceScore = Math.min(72, voiceScore) // Live 24/7 AI answering & <60s SMS rescue still requires live phone test

    const findings: LiveFinding[] = []

    if (!hasLlmsTxt || !stats.schemaTypes.includes('FAQPage')) {
      findings.push({
        status: 'critical',
        title: `Answer Engine (AEO / GEO) Citation Gaps Detected on ${parsedUrl.hostname}`,
        detail: `Live crawl found: llms.txt = ${hasLlmsTxt ? 'Present' : 'MISSING'}, FAQPage JSON-LD = ${stats.schemaTypes.includes('FAQPage') ? 'Present' : 'MISSING'}, Detected Schema = ${stats.schemaTypes.length ? stats.schemaTypes.slice(0, 5).join(', ') : 'NONE'}.`,
        fix: 'Deploy Lion Heart Automated AEO/GEO Entity Graph, FAQPage Schema, and machine-readable llms.txt indexing.',
      })
    } else {
      findings.push({
        status: 'pass',
        title: 'Strong AI Discovery Signals Detected (llms.txt & FAQPage Present)',
        detail: `Live crawl confirmed llms.txt and structured FAQPage data (${stats.schemaTypes.slice(0, 5).join(', ')}).`,
        fix: 'Expand hyper-local town circumference pages and earned Digital PR to compound ChatGPT & Perplexity citations.',
      })
    }

    if (stats.textHtmlRatio < 10 || stats.wordCount < 600 || !hasSitemap || !stats.canonical) {
      findings.push({
        status: 'warning',
        title: `Technical SEO & Text-to-HTML Bottleneck (${stats.textHtmlRatio}% Ratio / ${stats.wordCount} Words)`,
        detail: `Measured live: ${stats.wordCount} visible words, ${stats.textHtmlRatio}% raw Text-to-HTML ratio, Title=${stats.title.length} chars, Meta Desc=${stats.metaDescription.length} chars, Canonical=${stats.canonical ? 'Yes' : 'Missing'}, Sitemap=${hasSitemap ? 'Yes' : 'Missing'}. Semrush & Bing flag ratios under 10% and thin copy.`,
        fix: 'Upgrade to clean Next.js architecture (100/100 Core Web Vitals target) with human-written long-form local pages.',
      })
    } else {
      findings.push({
        status: 'pass',
        title: `Healthy Crawl Structure (${stats.textHtmlRatio}% Text/HTML • ${stats.wordCount} Words • ${responseTimeMs}ms)`,
        detail: `Canonical tag, sitemap.xml, and strong content density verified on ${parsedUrl.hostname}.`,
        fix: 'Focus budget on high-leverage local link building, Google Map Pack velocity, and 24/7 conversion capture.',
      })
    }

    findings.push({
      status: stats.hasTelLink ? 'warning' : 'critical',
      title: stats.hasTelLink
        ? 'Click-to-Call Found — After-Hours AI Voice & 60s SMS Rescue Unverified'
        : 'No Click-to-Call Phone Link Detected on Homepage',
      detail: stats.hasTelLink
        ? 'Your site includes a clickable phone number, but 62% of local calls occur after 5:00 PM or on busy lines. Without a 24/7 AI Voice Receptionist and <60s missed-call text-back, leads dial your next competitor.'
        : 'Mobile searchers in Monmouth County and South Florida expect instant tap-to-call buttons plus 24/7 live call answering.',
      fix: 'Activate Lion Heart’s $499/mo 24/7 Bilingual AI Voice Receptionist & <60s Missed-Call Text-Back Rescue.',
    })

    return NextResponse.json({
      mode: 'live',
      domain: parsedUrl.hostname,
      regionLabel,
      estimatedAnnualSavings,
      aeoScore,
      schemaScore,
      voiceScore,
      telemetry: {
        httpStatus: pageRes.status,
        responseTimeMs,
        https: isHttps,
        hasLlmsTxt,
        hasSitemap,
        blocksGptBot,
        wordCount: stats.wordCount,
        textHtmlRatio: stats.textHtmlRatio,
        titleLength: stats.title.length,
        descLength: stats.metaDescription.length,
        h1Count: stats.h1Count,
        schemaTypes: stats.schemaTypes,
      },
      findings,
    })
  } catch {
    return NextResponse.json(
      { error: 'Unable to run live scan right now. Please try again or call (732) 757-4841.' },
      { status: 500 },
    )
  }
}
