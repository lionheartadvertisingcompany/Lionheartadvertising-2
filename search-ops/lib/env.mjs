/**
 * Zero-dependency .env loader & credential status helper for Search Ops.
 * Checks (in priority order, without overwriting existing process.env vars):
 *   1. search-ops/.env
 *   2. .env.local (repo root)
 *   3. .env (repo root)
 */
import fs from 'node:fs'
import path from 'node:path'
import { REPO_ROOT, SEARCH_OPS_DIR, SITE_CONFIG } from '../config.mjs'

let loaded = false

function parseEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return {}
  const content = fs.readFileSync(filePath, 'utf8')
  const result = {}
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim()
    if (!line || line.startsWith('#')) continue
    const eqIdx = line.indexOf('=')
    if (eqIdx === -1) continue
    const key = line.slice(0, eqIdx).trim()
    let val = line.slice(eqIdx + 1).trim()
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1)
    }
    val = val.replace(/\\n/g, '\n')
    result[key] = val
  }
  return result
}

export function loadSearchOpsEnv() {
  if (loaded) return
  const candidates = [
    path.join(SEARCH_OPS_DIR, '.env'),
    path.join(REPO_ROOT, '.env.local'),
    path.join(REPO_ROOT, '.env'),
  ]
  for (const candidate of candidates) {
    const parsed = parseEnvFile(candidate)
    for (const [k, v] of Object.entries(parsed)) {
      if (process.env[k] === undefined || process.env[k] === '') {
        process.env[k] = v
      }
    }
  }
  loaded = true
}

export function resolveRepoPath(maybeRelative) {
  if (!maybeRelative) return null
  return path.isAbsolute(maybeRelative)
    ? maybeRelative
    : path.resolve(REPO_ROOT, maybeRelative)
}

export function maskSecret(value) {
  if (!value) return '(not set)'
  if (value.length <= 8) return '***'
  return `${value.slice(0, 4)}...${value.slice(-4)}`
}

export function getRuntimeConfig() {
  loadSearchOpsEnv()

  const siteUrl = (process.env.SEARCH_OPS_SITE_URL || SITE_CONFIG.siteUrl).replace(/\/+$/, '')
  const host = new URL(siteUrl).hostname

  // Resolve Google Service Account key path or JSON
  const keyPathCandidates = [
    process.env.GSC_SERVICE_ACCOUNT_KEY_PATH,
    process.env.GOOGLE_APPLICATION_CREDENTIALS,
    'search-ops/credentials/gsc-service-account.json',
  ].filter(Boolean)

  let gscKeyPath = null
  for (const p of keyPathCandidates) {
    const abs = resolveRepoPath(p)
    if (abs && fs.existsSync(abs)) {
      gscKeyPath = abs
      break
    }
  }

  // Fallback: auto-discover any *.json inside search-ops/credentials/
  if (!gscKeyPath) {
    const credDir = path.join(SEARCH_OPS_DIR, 'credentials')
    if (fs.existsSync(credDir)) {
      const jsonFiles = fs
        .readdirSync(credDir)
        .filter((f) => f.toLowerCase().endsWith('.json'))
        .sort()
      if (jsonFiles.length > 0) {
        gscKeyPath = path.join(credDir, jsonFiles[0])
      }
    }
  }

  return {
    siteUrl,
    host,
    sitemapUrl: `${siteUrl}/sitemap.xml`,
    robotsUrl: `${siteUrl}/robots.txt`,
    llmsUrl: `${siteUrl}/llms.txt`,
    llmsFullUrl: `${siteUrl}/llms-full.txt`,
    gscKeyPath,
    gscJsonRaw: process.env.GSC_SERVICE_ACCOUNT_JSON || '',
    gscSiteUrl: process.env.GSC_SITE_URL || '',
    bingApiKey: process.env.BING_WEBMASTER_API_KEY || '',
    bingSiteUrl: process.env.BING_SITE_URL || `${siteUrl}/`,
    indexNowKey: process.env.INDEXNOW_KEY || SITE_CONFIG.defaultIndexNowKey,
    psiApiKey: process.env.PSI_API_KEY || '',
    webhookUrl: process.env.SEARCH_OPS_WEBHOOK_URL || '',
    resendApiKey: process.env.RESEND_API_KEY || '',
    alertEmail: process.env.SEARCH_OPS_ALERT_EMAIL || '',
  }
}

export function getCredentialStatus() {
  const cfg = getRuntimeConfig()
  const hasGsc = Boolean(cfg.gscKeyPath || cfg.gscJsonRaw)
  const hasBing = Boolean(cfg.bingApiKey)
  const hasIndexNow = Boolean(cfg.indexNowKey)
  const hasPsi = Boolean(cfg.psiApiKey)
  return {
    gsc: {
      configured: hasGsc,
      source: cfg.gscKeyPath
        ? path.relative(REPO_ROOT, cfg.gscKeyPath)
        : cfg.gscJsonRaw
          ? 'GSC_SERVICE_ACCOUNT_JSON env'
          : 'missing',
      siteUrl: cfg.gscSiteUrl || '(auto-detect)',
    },
    bing: {
      configured: hasBing,
      keyPreview: maskSecret(cfg.bingApiKey),
      siteUrl: cfg.bingSiteUrl,
    },
    indexNow: {
      configured: hasIndexNow,
      keyPreview: maskSecret(cfg.indexNowKey),
      keyLocation: `${cfg.siteUrl}/${cfg.indexNowKey}.txt`,
    },
    pageSpeed: {
      configured: hasPsi,
      note: hasPsi ? 'API key set' : 'Using unauthenticated public quota',
    },
  }
}
