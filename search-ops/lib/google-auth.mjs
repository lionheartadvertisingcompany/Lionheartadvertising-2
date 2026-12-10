/**
 * Pure Node.js (zero external deps) Google Service Account OAuth2 JWT signer.
 * Supports Google Search Console API (webmasters + urlInspection) and Indexing API.
 */
import crypto from 'node:crypto'
import fs from 'node:fs'
import { getRuntimeConfig } from './env.mjs'

const TOKEN_URI_DEFAULT = 'https://oauth2.googleapis.com/token'
const tokenCache = new Map()

function base64UrlEncode(input) {
  const buf = Buffer.isBuffer(input) ? input : Buffer.from(String(input), 'utf8')
  return buf.toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_')
}

export function loadServiceAccountCredentials() {
  const cfg = getRuntimeConfig()

  let rawText = ''
  let sourceLabel = ''

  if (cfg.gscJsonRaw) {
    const trimmed = cfg.gscJsonRaw.trim()
    if (trimmed.startsWith('{')) {
      rawText = trimmed
    } else {
      // Allow base64-encoded JSON in CI secrets
      rawText = Buffer.from(trimmed, 'base64').toString('utf8')
    }
    sourceLabel = 'GSC_SERVICE_ACCOUNT_JSON'
  } else if (cfg.gscKeyPath) {
    rawText = fs.readFileSync(cfg.gscKeyPath, 'utf8')
    sourceLabel = cfg.gscKeyPath
  } else {
    throw new Error(
      'Google Service Account credentials not found. Place your JSON key at search-ops/credentials/gsc-service-account.json or set GSC_SERVICE_ACCOUNT_KEY_PATH / GSC_SERVICE_ACCOUNT_JSON in search-ops/.env.',
    )
  }

  let parsed
  try {
    parsed = JSON.parse(rawText)
  } catch (err) {
    throw new Error(`Invalid Google Service Account JSON (${sourceLabel}): ${err.message}`)
  }

  if (!parsed.client_email || !parsed.private_key) {
    throw new Error(
      `Google Service Account JSON (${sourceLabel}) is missing client_email or private_key.`,
    )
  }

  return {
    clientEmail: parsed.client_email,
    privateKey: parsed.private_key,
    tokenUri: parsed.token_uri || TOKEN_URI_DEFAULT,
    projectId: parsed.project_id || '',
    sourceLabel,
  }
}

export async function getGoogleAccessToken(
  scopes = ['https://www.googleapis.com/auth/webmasters'],
) {
  const scopeStr = Array.isArray(scopes) ? scopes.join(' ') : String(scopes)
  const cached = tokenCache.get(scopeStr)
  const nowSec = Math.floor(Date.now() / 1000)

  if (cached && cached.expiresAt > nowSec + 60) {
    return cached.accessToken
  }

  const creds = loadServiceAccountCredentials()
  const header = { alg: 'RS256', typ: 'JWT' }
  const payload = {
    iss: creds.clientEmail,
    scope: scopeStr,
    aud: creds.tokenUri,
    iat: nowSec,
    exp: nowSec + 3600,
  }

  const signingInput = `${base64UrlEncode(JSON.stringify(header))}.${base64UrlEncode(
    JSON.stringify(payload),
  )}`

  const signer = crypto.createSign('RSA-SHA256')
  signer.update(signingInput)
  signer.end()
  const signature = signer.sign(creds.privateKey)
  const jwt = `${signingInput}.${base64UrlEncode(signature)}`

  const res = await fetch(creds.tokenUri, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwt,
    }),
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok || !data.access_token) {
    throw new Error(
      `Google OAuth2 token exchange failed (${res.status}): ${
        data.error_description || data.error || JSON.stringify(data)
      }`,
    )
  }

  const expiresAt = nowSec + Number(data.expires_in || 3600)
  tokenCache.set(scopeStr, { accessToken: data.access_token, expiresAt })
  return data.access_token
}
