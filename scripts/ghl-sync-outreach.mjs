#!/usr/bin/env node
/**
 * Lion Heart Advertising — Digital PR & Editorial Outreach -> GHL Sync
 * --------------------------------------------------------------------
 * Imports verified direct-email contacts from `outreach-engine/03-prospect-list.csv`
 * into GoHighLevel Sub-Account `LCnK6nRioAH7WRfZmcas` (tagged `outreach:digital-pr`)
 * and opens Opportunities in `Digital PR & Prospect Outreach`.
 *
 * Defaults to DRY RUN for safety. Pass `--execute` to write live.
 *
 * Usage:
 *   node scripts/ghl-sync-outreach.mjs
 *   node scripts/ghl-sync-outreach.mjs --execute
 */

import fs from 'node:fs'
import path from 'node:path'

const BASE_URL = 'https://services.leadconnectorhq.com'
const API_VERSION = '2021-07-28'
const EXECUTE = process.argv.includes('--execute')

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), '.env.local')
  if (!fs.existsSync(envPath)) return
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eq = trimmed.indexOf('=')
    if (eq === -1) continue
    const key = trimmed.slice(0, eq).trim()
    let val = trimmed.slice(eq + 1).trim()
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1)
    }
    if (!process.env[key]) process.env[key] = val
  }
}

function parseCsvLine(line) {
  const out = []
  let cur = ''
  let inQuotes = false
  for (let i = 0; i < line.length; i++) {
    const ch = line[i]
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"'
        i++
      } else {
        inQuotes = !inQuotes
      }
    } else if (ch === ',' && !inQuotes) {
      out.push(cur)
      cur = ''
    } else {
      cur += ch
    }
  }
  out.push(cur)
  return out
}

loadEnvLocal()

const TOKEN = (process.env.GHL_API_TOKEN || '').trim()
const LOCATION_ID = (process.env.GHL_LOCATION_ID || 'LCnK6nRioAH7WRfZmcas').trim()
const CSV_PATH = path.resolve(process.cwd(), 'outreach-engine/03-prospect-list.csv')

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function api(method, endpoint, body, attempt = 0) {
  await sleep(280)
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method,
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      Version: API_VERSION,
      Accept: 'application/json',
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  })
  if (res.status === 429 && attempt < 4) {
    await sleep(1500 * (attempt + 1))
    return api(method, endpoint, body, attempt + 1)
  }
  const data = await res.json().catch(() => ({}))
  return { ok: res.ok, status: res.status, data }
}

async function main() {
  if (!fs.existsSync(CSV_PATH)) {
    console.error(`CSV not found: ${CSV_PATH}`)
    process.exit(1)
  }

  const lines = fs.readFileSync(CSV_PATH, 'utf8').split(/\r?\n/).filter(Boolean)
  const headers = parseCsvLine(lines[0])
  const rows = lines.slice(1).map((line) => {
    const vals = parseCsvLine(line)
    const obj = {}
    headers.forEach((h, i) => {
      obj[h.trim()] = (vals[i] || '').trim()
    })
    return obj
  })

  const withEmail = rows.filter((r) => r.verified_email && r.verified_email.includes('@'))
  console.log(`\n=== Outreach -> GHL Sync (${EXECUTE ? 'LIVE EXECUTE' : 'DRY RUN'}) ===`)
  console.log(`Total CSV rows: ${rows.length} | Verified direct emails ready for CRM sync: ${withEmail.length}\n`)

  if (!EXECUTE) {
    for (const r of withEmail) {
      console.log(`  [DRY] ${r.prospect_id} | ${r.publication_name} | ${r.contact_name} <${r.verified_email}> | ${r.outreach_angle}`)
    }
    console.log('\nRun with `--execute` once GHL_API_TOKEN is configured in .env.local to sync live.\n')
    return
  }

  if (!TOKEN) {
    console.error('[ERROR] Missing GHL_API_TOKEN in .env.local')
    process.exit(1)
  }

  const pipeRes = await api('GET', `/opportunities/pipelines?locationId=${LOCATION_ID}`)
  const pipelines = pipeRes.data.pipelines || []
  const outreachPipe = pipelines.find((p) => /outreach|digital pr/i.test(p.name || ''))
  const stage = [...(outreachPipe?.stages || [])].sort((a, b) => (a.position ?? 0) - (b.position ?? 0))[0]

  for (const r of withEmail) {
    const parts = r.contact_name.split(/\s+/)
    const firstName = parts[0] || r.publication_name
    const lastName = parts.slice(1).join(' ')
    const tierTag = `pr-tier:${r.vertical_tier.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`

    const upsert = await api('POST', '/contacts/upsert', {
      locationId: LOCATION_ID,
      firstName,
      ...(lastName ? { lastName } : {}),
      email: r.verified_email,
      companyName: r.publication_name,
      website: `https://${r.domain}`,
      source: `Digital PR Outreach (${r.prospect_id})`,
      tags: ['outreach:digital-pr', tierTag, 'sms:email-only'],
    })

    const contactId = upsert.data.contact?.id || upsert.data.id
    if (!upsert.ok || !contactId) {
      console.warn(`  [FAIL] ${r.prospect_id} (${r.verified_email}): HTTP ${upsert.status}`)
      continue
    }

    await api('POST', `/contacts/${contactId}/notes`, {
      body: [
        `Prospect ID: ${r.prospect_id} | ${r.publication_name} (${r.contact_editor_role})`,
        `Angle: ${r.outreach_angle}`,
        `Recent Article: ${r.recent_article_title} (${r.target_url})`,
        `Personalization Hook: ${r.specific_personalization_hook}`,
        `Pitched Asset: ${r.pitched_lion_heart_asset} (${r.pitched_asset_url})`,
      ].join('\n'),
    })

    if (outreachPipe?.id && stage?.id) {
      await api('POST', '/opportunities/', {
        pipelineId: outreachPipe.id,
        locationId: LOCATION_ID,
        pipelineStageId: stage.id,
        status: 'open',
        contactId,
        name: `${r.publication_name} — ${r.outreach_angle}`.slice(0, 140),
        source: 'Digital PR Outreach CSV',
      })
    }

    console.log(`  [SYNCED] ${r.prospect_id} -> ${r.publication_name} (${contactId})`)
  }
  console.log('\nOutreach sync finished.\n')
}

main().catch((err) => {
  console.error('[FATAL]', err)
  process.exit(1)
})
