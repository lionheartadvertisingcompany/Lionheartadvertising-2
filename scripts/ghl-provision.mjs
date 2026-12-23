#!/usr/bin/env node
/**
 * Lion Heart Advertising — GoHighLevel API v2 Idempotent Provisioner
 * ------------------------------------------------------------------
 * Provisions Lion Heart HQ (Sub-Account LCnK6nRioAH7WRfZmcas) cleanly via
 * GoHighLevel API v2 Private Integration Token:
 *   1. Contact Custom Fields (10 Lion Heart fields; preserves existing `Your website`)
 *   2. Location Custom Values (populates existing 3 blanks + creates 10 HQ values)
 *   3. Routing & Lifecycle Tags (18 tags)
 *   4. 15-Minute Strategy & AI Visibility Audit Calendar
 *   5. Resolves Inbound Pipeline + Stage IDs & prints ready-to-paste Vercel env vars
 *
 * Usage:
 *   node scripts/ghl-provision.mjs --dry-run
 *   node scripts/ghl-provision.mjs
 */

import fs from 'node:fs'
import path from 'node:path'

const BASE_URL = 'https://services.leadconnectorhq.com'
const API_VERSION = '2021-07-28'
const DRY_RUN = process.argv.includes('--dry-run')

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), '.env.local')
  if (!fs.existsSync(envPath)) return
  const raw = fs.readFileSync(envPath, 'utf8')
  for (const line of raw.split(/\r?\n/)) {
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

loadEnvLocal()

const TOKEN = (process.env.GHL_API_TOKEN || '').trim()
const LOCATION_ID = (process.env.GHL_LOCATION_ID || 'LCnK6nRioAH7WRfZmcas').trim()

if (!TOKEN && !DRY_RUN) {
  console.error('\n[ERROR] Missing GHL_API_TOKEN in environment or .env.local.')
  console.error('Steps:')
  console.error('  1. In GoHighLevel -> Settings -> Private Integrations -> Create New Integration')
  console.error('  2. Copy `.env.example` to `.env.local` and paste GHL_API_TOKEN=<your_token>')
  console.error('  3. Run: node scripts/ghl-provision.mjs\n')
  process.exit(1)
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function api(method, endpoint, body, attempt = 0, versionOverride = null) {
  if (DRY_RUN && method !== 'GET') {
    console.log(`  [DRY-RUN] ${method} ${endpoint}`, body ? JSON.stringify(body) : '')
    return { ok: true, status: 200, data: { dryRun: true } }
  }
  await sleep(280)
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method,
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      Version: versionOverride || API_VERSION,
      Accept: 'application/json',
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  })
  if (res.status === 429 && attempt < 4) {
    const backoff = 1500 * (attempt + 1)
    console.log(`   [RATE-LIMIT 429] Retrying ${method} ${endpoint} in ${backoff}ms...`)
    await sleep(backoff)
    return api(method, endpoint, body, attempt + 1, versionOverride)
  }
  const text = await res.text()
  let data = {}
  try {
    data = text ? JSON.parse(text) : {}
  } catch {
    data = { raw: text }
  }
  return { ok: res.ok, status: res.status, data }
}

const CONTACT_CUSTOM_FIELDS = [
  { name: 'Target Town', dataType: 'TEXT', placeholder: 'e.g., Atlantic Highlands, NJ or Delray Beach, FL' },
  { name: 'Industry Vertical', dataType: 'TEXT', placeholder: 'e.g., Roofing, HVAC, Plumbing, Dental, Legal' },
  { name: 'Selected Plan', dataType: 'TEXT', placeholder: 'e.g., AI Voice & Map Pack Rescue ($499/mo)' },
  { name: 'Call Window', dataType: 'TEXT', placeholder: 'e.g., Morning (9 AM - 12 PM EST)' },
  { name: 'Top Bottleneck', dataType: 'TEXT', placeholder: 'e.g., Missed calls & voicemail' },
  { name: 'Lead Source Page', dataType: 'TEXT', placeholder: 'e.g., Contact Us Page (2-Step Form)' },
  { name: 'SMS Consent', dataType: 'TEXT', placeholder: 'Yes or No' },
  { name: 'AEO Score', dataType: 'NUMERICAL', placeholder: '0-100' },
  { name: 'Schema Score', dataType: 'NUMERICAL', placeholder: '0-100' },
  { name: 'Voice Score', dataType: 'NUMERICAL', placeholder: '0-100' },
]

const CUSTOM_VALUES = [
  { name: 'Agency Brand Name', value: 'Lion Heart Advertising' },
  { name: 'Agency Phone', value: '(732) 757-4841' },
  { name: 'NJ HQ Address', value: '66 West Washington Ave, Atlantic Highlands, NJ 07716' },
  { name: 'FL Hub Address', value: '2235 Spring Harbor Drive, Delray Beach, FL 33445' },
  { name: 'Founder Name', value: 'Peter DiMaira' },
  { name: 'GBP Review Link', value: 'https://www.google.com/maps?cid=16598263531711260387' },
  { name: 'Live AI Voice Demo Hub URL', value: 'https://lionheartadvertising.com/demos/ai-voice' },
  { name: 'Offer Price - AI Voice Rescue', value: '$499/mo (month-to-month)' },
  { name: 'Offer Price - Full AEO GEO Engine', value: '$995/mo (month-to-month)' },
  { name: 'Offer Price - 14-Day Launch Sprint', value: '$1,995 one-time' },
  // Also populate the 3 pre-installed default GHL snapshot values observed in LCnK6nRioAH7WRfZmcas:
  { name: 'Promotion Name', value: 'Free Live Site, Map Pack & AI Visibility Audit' },
  { name: 'Marketing - New Booking Thank You Page URL', value: 'https://lionheartadvertising.com/demos/ai-voice' },
]

const ROUTING_TAGS = [
  'channel:website',
  'plan:ai-voice-499',
  'plan:growth-995',
  'plan:sprint-1995',
  'plan:enterprise',
  'plan:free-audit',
  'region:nj',
  'region:fl',
  'region:national',
  'source:contact-form',
  'source:live-scanner',
  'source:inline-widget',
  'source:ai-voice-call',
  'sms:opted-in',
  'sms:email-only',
  'status:active-client',
  'trigger:request-review',
  'outreach:digital-pr',
]

function normalizeKey(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '')
}

async function main() {
  console.log(`\n=== Lion Heart Advertising — GHL Provisioner (${DRY_RUN ? 'DRY RUN' : 'LIVE'}) ===`)
  console.log(`Location ID: ${LOCATION_ID}\n`)

  if (DRY_RUN && !TOKEN) {
    console.log('[DRY-RUN] No GHL_API_TOKEN set; printing planned resources only.\n')
    console.log(`Planned Contact Custom Fields (${CONTACT_CUSTOM_FIELDS.length}):`, CONTACT_CUSTOM_FIELDS.map((f) => f.name).join(', '))
    console.log(`Planned Custom Values (${CUSTOM_VALUES.length}):`, CUSTOM_VALUES.map((v) => v.name).join(', '))
    console.log(`Planned Tags (${ROUTING_TAGS.length}):`, ROUTING_TAGS.join(', '))
    console.log('Planned Calendar: 15-Min Live Site & AI Visibility Strategy Audit (Mon-Fri 9:00-17:00 EST, 15m slot + 15m buffer)')
    console.log('\nAdd GHL_API_TOKEN to .env.local and run `node scripts/ghl-provision.mjs` to execute live.\n')
    return
  }

  // 1. Custom Fields
  console.log('1) Syncing Contact Custom Fields...')
  const cfListRes = await api('GET', `/locations/${LOCATION_ID}/customFields?model=contact`)
  if (!cfListRes.ok) {
    console.error(`   Failed to read customFields (HTTP ${cfListRes.status}):`, JSON.stringify(cfListRes.data))
    process.exit(1)
  }
  const existingFields = new Map()
  for (const f of cfListRes.data.customFields || []) {
    existingFields.set(normalizeKey(f.name), f)
    if (f.fieldKey) existingFields.set(normalizeKey(f.fieldKey.replace(/^contact\./i, '')), f)
  }

  for (const def of CONTACT_CUSTOM_FIELDS) {
    const key = normalizeKey(def.name)
    if (existingFields.has(key)) {
      console.log(`   [SKIP] Field already exists: ${def.name} (${existingFields.get(key).id})`)
      continue
    }
    const created = await api('POST', `/locations/${LOCATION_ID}/customFields`, {
      name: def.name,
      dataType: def.dataType,
      placeholder: def.placeholder,
      model: 'contact',
    })
    if (created.ok) {
      console.log(`   [CREATED] Field: ${def.name} (${created.data.customField?.id || 'ok'})`)
    } else {
      console.warn(`   [WARN] Could not create field "${def.name}" (HTTP ${created.status}):`, JSON.stringify(created.data))
    }
  }

  // 2. Custom Values
  console.log('\n2) Syncing Location Custom Values...')
  const cvListRes = await api('GET', `/locations/${LOCATION_ID}/customValues`)
  const existingValues = new Map()
  if (cvListRes.ok) {
    for (const v of cvListRes.data.customValues || []) {
      existingValues.set(String(v.name || '').trim().toLowerCase(), v)
    }
  }

  for (const def of CUSTOM_VALUES) {
    const existing = existingValues.get(def.name.toLowerCase())
    if (existing) {
      if (String(existing.value || '').trim() === def.value) {
        console.log(`   [SKIP] Custom Value already synced: ${def.name}`)
        continue
      }
      const upd = await api('PUT', `/locations/${LOCATION_ID}/customValues/${existing.id}`, {
        name: def.name,
        value: def.value,
      })
      console.log(`   [${upd.ok ? 'UPDATED' : 'WARN'}] Custom Value: ${def.name}`)
    } else {
      const cr = await api('POST', `/locations/${LOCATION_ID}/customValues`, {
        name: def.name,
        value: def.value,
      })
      console.log(`   [${cr.ok ? 'CREATED' : 'WARN'}] Custom Value: ${def.name}`)
    }
  }

  // 3. Tags
  console.log('\n3) Syncing Routing & Lifecycle Tags...')
  const tagListRes = await api('GET', `/locations/${LOCATION_ID}/tags`)
  const existingTags = new Set(
    (tagListRes.data.tags || []).map((t) => String(t.name || '').trim().toLowerCase()),
  )
  for (const tag of ROUTING_TAGS) {
    if (existingTags.has(tag.toLowerCase())) {
      console.log(`   [SKIP] Tag exists: ${tag}`)
      continue
    }
    const cr = await api('POST', `/locations/${LOCATION_ID}/tags`, { name: tag })
    console.log(`   [${cr.ok ? 'CREATED' : 'WARN'}] Tag: ${tag}`)
  }

  // 4. Calendar (15-Min Strategy & AEO Audit)
  console.log('\n4) Syncing 15-Min Strategy & AI Visibility Audit Calendar...')
  const calListRes = await api('GET', `/calendars/?locationId=${LOCATION_ID}`, null, 0, '2021-04-15')
  const calendars = calListRes.data.calendars || []
  let strategyCal = calendars.find((c) => /strategy|audit|lion heart/i.test(c.name || ''))

  if (strategyCal) {
    console.log(`   [SKIP] Calendar exists: ${strategyCal.name} (id=${strategyCal.id})`)
  } else {
    const usersRes = await api('GET', `/users/?locationId=${LOCATION_ID}`)
    const primaryUser = (usersRes.data.users || [])[0]
    const calPayload = {
      locationId: LOCATION_ID,
      name: '15-Min Live Site & AI Visibility Strategy Audit',
      description:
        'Live 15-minute teardown of your Google Map Pack rankings, ChatGPT/AI Overview visibility, and 24/7 missed-call capture with Lion Heart Advertising (Atlantic Highlands, NJ & Delray Beach, FL).',
      slug: 'lion-heart-15-min-strategy-audit',
      calendarType: primaryUser?.id ? 'round_robin' : 'event',
      ...(primaryUser?.id
        ? {
            teamMembers: [
              {
                userId: primaryUser.id,
                priority: 0.5,
                isPrimary: true,
              },
            ],
          }
        : {}),
      slotDuration: 15,
      slotDurationUnit: 'mins',
      slotInterval: 15,
      slotIntervalUnit: 'mins',
      slotBuffer: 15,
      slotBufferUnit: 'mins',
      appoinmentPerSlot: 1,
      allowBookingAfter: 2,
      allowBookingAfterUnit: 'hours',
      allowBookingFor: 14,
      allowBookingForUnit: 'days',
      allowReschedule: true,
      allowCancellation: true,
      autoConfirm: true,
      eventTitle: 'Lion Heart 15-Min Strategy Audit: {{contact.name}}',
      eventColor: '#0504aa',
      openHours: [1, 2, 3, 4, 5].map((day) => ({
        daysOfTheWeek: [day],
        hours: [{ openHour: 9, openMinute: 0, closeHour: 17, closeMinute: 0 }],
      })),
    }

    const calRes = await api('POST', '/calendars/', calPayload, 0, '2021-04-15')

    if (calRes.ok) {
      strategyCal = calRes.data.calendar || calRes.data
      console.log(`   [CREATED] Calendar: ${strategyCal.name || '15-Min Strategy Audit'} (id=${strategyCal.id || 'dryRun'})`)
    } else {
      console.warn(`   [WARN] Calendar API create returned HTTP ${calRes.status}:`, JSON.stringify(calRes.data))
    }
  }

  const bookingUrl = strategyCal?.id
    ? `https://api.leadconnectorhq.com/widget/booking/${strategyCal.id}`
    : ''

  if (bookingUrl) {
    const webBookCv = existingValues.get('marketing - website booking page url')
    if (webBookCv) {
      await api('PUT', `/locations/${LOCATION_ID}/customValues/${webBookCv.id}`, {
        name: webBookCv.name,
        value: bookingUrl,
      })
      console.log(`   [UPDATED] Custom Value "Marketing - Website Booking Page URL" -> ${bookingUrl}`)
    }
  }

  // 5. Pipelines Discovery
  console.log('\n5) Discovering Pipelines...')
  const pipeRes = await api('GET', `/opportunities/pipelines?locationId=${LOCATION_ID}`)
  const pipelines = pipeRes.data.pipelines || []
  for (const p of pipelines) {
    console.log(`   - ${p.name} (id=${p.id}, stages=${(p.stages || []).length})`)
  }
  const inbound =
    pipelines.find((p) => /lion heart inbound/i.test(p.name)) ||
    pipelines.find((p) => /marketing pipeline/i.test(p.name)) ||
    pipelines[0]
  const firstStage = [...(inbound?.stages || [])].sort((a, b) => (a.position ?? 0) - (b.position ?? 0))[0]

  console.log('\n======================================================================')
  console.log('COPY-PASTE READY ENVIRONMENT VARIABLES (.env.local & Vercel Production)')
  console.log('======================================================================')
  console.log(`GHL_LOCATION_ID=${LOCATION_ID}`)
  if (inbound?.id) console.log(`GHL_PIPELINE_ID=${inbound.id}`)
  if (firstStage?.id) console.log(`GHL_STAGE_NEW_LEAD_ID=${firstStage.id}`)
  if (bookingUrl) console.log(`NEXT_PUBLIC_GHL_BOOKING_URL=${bookingUrl}`)
  console.log('======================================================================\n')
}

main().catch((err) => {
  console.error('[FATAL]', err)
  process.exit(1)
})
