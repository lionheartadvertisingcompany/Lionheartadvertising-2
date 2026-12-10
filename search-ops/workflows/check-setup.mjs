#!/usr/bin/env node
/**
 * Search Ops Connectivity & Credential Verifier
 * Usage: npm run ops:check
 */
import { pathToFileURL } from 'node:url'
import { SITE_CONFIG } from '../config.mjs'
import { getCredentialStatus, getRuntimeConfig } from '../lib/env.mjs'
import { loadServiceAccountCredentials } from '../lib/google-auth.mjs'
import {
  getUrlSubmissionQuota,
  resolveBingSiteUrl,
  verifyIndexNowKeyLive,
} from '../webmasters/bing.mjs'
import { resolveSiteProperty } from '../webmasters/gsc.mjs'

export async function runSetupCheck() {
  const cfg = getRuntimeConfig()
  const status = getCredentialStatus()
  const out = {
    siteUrl: cfg.siteUrl,
    indexNow: null,
    gsc: null,
    bing: null,
    pageSpeed: status.pageSpeed,
  }

  console.log(`\n=== Lion Heart Advertising • Search Ops Setup Check ===`)
  console.log(`Target Site: ${cfg.siteUrl}\n`)

  // 1. IndexNow Live Key Check
  try {
    const idx = await verifyIndexNowKeyLive()
    out.indexNow = idx
    console.log(`[IndexNow]  ${idx.ok ? 'READY' : 'FAIL '} — ${idx.reason}`)
  } catch (err) {
    out.indexNow = { ok: false, error: err.message }
    console.log(`[IndexNow]  ERROR — ${err.message}`)
  }

  // 2. Google Search Console API
  if (status.gsc.configured) {
    try {
      const creds = loadServiceAccountCredentials()
      const prop = await resolveSiteProperty()
      out.gsc = { ok: true, clientEmail: creds.clientEmail, ...prop }
      console.log(
        `[Google SC] READY — ${prop.siteUrl} (${prop.permissionLevel}) via ${creds.clientEmail}`,
      )
    } catch (err) {
      out.gsc = { ok: false, error: err.message }
      console.log(`[Google SC] ERROR — ${err.message}`)
    }
  } else {
    out.gsc = { ok: false, unconfigured: true }
    console.log(
      `[Google SC] PENDING — Drop your Google Service Account JSON into search-ops/credentials/gsc-service-account.json`,
    )
  }

  // 3. Bing Webmaster Tools API
  if (status.bing.configured) {
    try {
      const site = await resolveBingSiteUrl()
      const quota = await getUrlSubmissionQuota(site.siteUrl)
      out.bing = { ok: true, siteUrl: site.siteUrl, verified: site.verified, quota }
      console.log(
        `[Bing WMT]  READY — ${site.siteUrl} (Daily Quota: ${quota.DailyQuota}, Monthly: ${quota.MonthlyQuota})`,
      )
    } catch (err) {
      out.bing = { ok: false, error: err.message }
      console.log(`[Bing WMT]  ERROR — ${err.message}`)
    }
  } else {
    out.bing = { ok: false, unconfigured: true }
    console.log(
      `[Bing WMT]  PENDING — Copy search-ops/.env.example to search-ops/.env and set BING_WEBMASTER_API_KEY`,
    )
  }

  // 4. PageSpeed Insights
  console.log(`[PageSpeed] READY — ${status.pageSpeed.note}`)

  // 5. Verification files check
  try {
    const res = await fetch(`${cfg.siteUrl}/${SITE_CONFIG.gscVerificationFile}`)
    console.log(
      `[GSC HTML]  ${res.ok ? 'LIVE ' : 'MISS '} — ${cfg.siteUrl}/${SITE_CONFIG.gscVerificationFile} (HTTP ${res.status})`,
    )
  } catch (err) {
    console.log(`[GSC HTML]  ERROR — ${err.message}`)
  }

  console.log('')
  return out
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runSetupCheck().catch((err) => {
    console.error(`[CHECK ERROR] ${err.message}`)
    process.exit(1)
  })
}
