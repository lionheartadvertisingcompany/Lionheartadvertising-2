/**
 * Live sitemap.xml fetcher, recursive parser, and state-diff tracker.
 */
import fs from 'node:fs'
import path from 'node:path'
import { STATE_DIR } from '../config.mjs'
import { getRuntimeConfig } from './env.mjs'

const MANIFEST_PATH = path.join(STATE_DIR, 'url-manifest.json')

function decodeXmlEntities(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
}

function extractTag(block, tagName) {
  const re = new RegExp(`<${tagName}[^>]*>([\\s\\S]*?)<\\/${tagName}>`, 'i')
  const match = block.match(re)
  return match ? decodeXmlEntities(match[1].trim()) : ''
}

async function fetchXml(url, timeoutMs = 15000) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'LionHeartSearchOps/1.0 (+https://lionheartadvertising.com)',
        Accept: 'application/xml,text/xml,*/*;q=0.8',
      },
    })
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} fetching ${url}`)
    }
    return await res.text()
  } finally {
    clearTimeout(timer)
  }
}

export async function fetchSitemapUrls(sitemapUrl) {
  const cfg = getRuntimeConfig()
  const target = sitemapUrl || cfg.sitemapUrl
  const visited = new Set()
  const entries = []

  async function walk(url) {
    if (visited.has(url)) return
    visited.add(url)
    const xml = await fetchXml(url)

    // Check if sitemap index
    const nestedSitemaps = [...xml.matchAll(/<sitemap\b[^>]*>([\s\S]*?)<\/sitemap>/gi)]
    if (nestedSitemaps.length > 0) {
      for (const m of nestedSitemaps) {
        const loc = extractTag(m[1], 'loc')
        if (loc) await walk(loc)
      }
      return
    }

    // Standard urlset
    const urlBlocks = [...xml.matchAll(/<url\b[^>]*>([\s\S]*?)<\/url>/gi)]
    for (const m of urlBlocks) {
      const loc = extractTag(m[1], 'loc')
      if (!loc) continue
      entries.push({
        url: loc,
        lastmod: extractTag(m[1], 'lastmod') || null,
        changefreq: extractTag(m[1], 'changefreq') || null,
        priority: extractTag(m[1], 'priority') || null,
      })
    }
  }

  await walk(target)

  // Deduplicate by URL preserving order
  const seen = new Set()
  const unique = []
  for (const item of entries) {
    if (!seen.has(item.url)) {
      seen.add(item.url)
      unique.push(item)
    }
  }
  return unique
}

export function readUrlManifest() {
  if (!fs.existsSync(MANIFEST_PATH)) {
    return { lastUpdated: null, urls: {} }
  }
  try {
    return JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'))
  } catch {
    return { lastUpdated: null, urls: {} }
  }
}

export function writeUrlManifest(entries, extraMeta = {}) {
  fs.mkdirSync(STATE_DIR, { recursive: true })
  const prev = readUrlManifest()
  const nextUrls = {}
  const nowIso = new Date().toISOString()

  for (const entry of entries) {
    const existing = prev.urls?.[entry.url] || {}
    nextUrls[entry.url] = {
      lastmod: entry.lastmod || existing.lastmod || null,
      firstSeen: existing.firstSeen || nowIso,
      lastSubmittedIndexNow: extraMeta.indexNowSubmitted
        ? nowIso
        : existing.lastSubmittedIndexNow || null,
      lastSubmittedBing: extraMeta.bingSubmitted
        ? nowIso
        : existing.lastSubmittedBing || null,
      contentHash: entry.contentHash || existing.contentHash || null,
    }
  }

  const payload = {
    lastUpdated: nowIso,
    totalUrls: entries.length,
    urls: nextUrls,
  }
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(payload, null, 2), 'utf8')
  return payload
}

export function diffSitemapAgainstManifest(entries) {
  const manifest = readUrlManifest()
  const prevMap = manifest.urls || {}
  const currentSet = new Set(entries.map((e) => e.url))

  const added = []
  const modified = []
  const unchanged = []
  const removed = []

  for (const entry of entries) {
    const prev = prevMap[entry.url]
    if (!prev) {
      added.push(entry)
    } else if (
      entry.lastmod &&
      prev.lastmod &&
      entry.lastmod.slice(0, 10) !== prev.lastmod.slice(0, 10)
    ) {
      modified.push(entry)
    } else if (!prev.lastSubmittedIndexNow) {
      added.push(entry)
    } else {
      unchanged.push(entry)
    }
  }

  for (const prevUrl of Object.keys(prevMap)) {
    if (!currentSet.has(prevUrl)) {
      removed.push(prevUrl)
    }
  }

  return { added, modified, unchanged, removed, manifest }
}
