import { normalizeWebsiteUrl } from '@/lib/lead-email-template'

const GHL_BASE_URL = 'https://services.leadconnectorhq.com'
const GHL_API_VERSION = '2021-07-28'
const DEFAULT_LOCATION_ID = 'LCnK6nRioAH7WRfZmcas'
const CACHE_TTL_MS = 10 * 60 * 1000

export interface AuditTelemetryPayload {
  mode?: string
  aeoScore?: number
  schemaScore?: number
  voiceScore?: number
  estimatedAnnualSavings?: string
  hasLlmsTxt?: boolean
  hasSitemap?: boolean
  textHtmlRatio?: number
}

export interface GhlLeadInput {
  timestamp: string
  source: string
  sourceLabel: string
  name: string
  email: string
  phone: string
  town: string
  website: string
  industry?: string
  bottleneck?: string
  plan: string
  callWindow: string
  smsConsent: boolean
  message: string
  auditTelemetry?: AuditTelemetryPayload
}

export interface GhlSyncResult {
  configured: boolean
  ok: boolean
  contactId?: string
  opportunityId?: string
  pipelineName?: string
  tagsApplied?: string[]
  error?: string
}

interface GhlCustomFieldDef {
  id: string
  name?: string
  fieldKey?: string
}

interface GhlPipelineStage {
  id: string
  name: string
  position?: number
}

interface GhlPipelineDef {
  id: string
  name: string
  stages?: GhlPipelineStage[]
}

let customFieldCache: {
  locationId: string
  expiresAt: number
  byKey: Map<string, string>
} | null = null

let pipelineCache: {
  locationId: string
  expiresAt: number
  pipelines: GhlPipelineDef[]
} | null = null

async function ghlFetch(
  path: string,
  token: string,
  init: RequestInit = {},
  timeoutMs = 6500,
): Promise<Response> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    return await fetch(`${GHL_BASE_URL}${path}`, {
      ...init,
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${token}`,
        Version: GHL_API_VERSION,
        Accept: 'application/json',
        ...(init.body ? { 'Content-Type': 'application/json' } : {}),
        ...(init.headers || {}),
      },
    })
  } finally {
    clearTimeout(timer)
  }
}

function splitName(fullName: string): { firstName: string; lastName: string } {
  const cleaned = fullName.replace(/\s+/g, ' ').trim()
  if (!cleaned) return { firstName: 'Website', lastName: 'Lead' }
  const parts = cleaned.split(' ')
  if (parts.length === 1) return { firstName: parts[0], lastName: '' }
  return {
    firstName: parts[0],
    lastName: parts.slice(1).join(' '),
  }
}

export function normalizeUsPhoneE164(raw: string): string | null {
  const trimmed = raw.trim()
  if (!trimmed || /^not provided$/i.test(trimmed)) return null
  const digits = trimmed.replace(/\D/g, '')
  if (digits.length === 10) return `+1${digits}`
  if (digits.length === 11 && digits.startsWith('1')) return `+${digits}`
  if (digits.length >= 10 && digits.length <= 15) return `+${digits}`
  return null
}

function sanitizeTagSegment(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40)
}

export function detectRegionTag(town: string, source: string, message: string): string {
  const hay = `${town} ${source} ${message}`.toLowerCase()
  if (
    /\b(fl|florida|delray|boca|boynton|palm beach|deerfield|west palm|coral springs|fort lauderdale|broward|lake worth|jupiter|wellington|pompano)\b/.test(
      hay,
    ) ||
    /\b33[0-4]\d{2}\b/.test(hay)
  ) {
    return 'region:fl'
  }
  if (
    /\b(nj|new jersey|atlantic highlands|monmouth|middletown|red bank|rumson|holmdel|fair haven|little silver|shrewsbury|oceanport|long branch|asbury|freehold|marlboro|manalapan|matawan|hazlet|keyport|highlands|toms river|brick|newark|staten island|middlesex|ocean county|jersey shore)\b/.test(
      hay,
    ) ||
    /\b0[78]\d{3}\b/.test(hay)
  ) {
    return 'region:nj'
  }
  return 'region:national'
}

export function detectPlanTag(plan: string): string {
  const p = plan.toLowerCase()
  if (p.includes('995') || p.includes('autonomous') || p.includes('growth')) return 'plan:growth-995'
  if (p.includes('1,995') || p.includes('1995') || p.includes('sprint')) return 'plan:sprint-1995'
  if (p.includes('enterprise')) return 'plan:enterprise'
  if (p.includes('499') || p.includes('voice') || p.includes('map pack')) return 'plan:ai-voice-499'
  return 'plan:free-audit'
}

export function estimateOfferValue(plan: string): number {
  const p = plan.toLowerCase()
  if (p.includes('enterprise')) return 2500
  if (p.includes('1,995') || p.includes('1995') || p.includes('sprint')) return 1995
  if (p.includes('995') || p.includes('autonomous') || p.includes('growth')) return 995
  return 499
}

export function deriveLionHeartTags(lead: GhlLeadInput): string[] {
  const tags = new Set<string>([
    'channel:website',
    detectPlanTag(lead.plan),
    detectRegionTag(lead.town, lead.source, lead.message),
    lead.smsConsent ? 'sms:opted-in' : 'sms:email-only',
  ])

  const src = lead.source.toLowerCase()
  if (src.includes('scanner') || src.includes('ai-audit')) {
    tags.add('source:live-scanner')
  } else if (src.includes('contact')) {
    tags.add('source:contact-form')
  } else {
    tags.add('source:inline-widget')
    const cleanSource = sanitizeTagSegment(lead.source)
    if (cleanSource) tags.add(`page:${cleanSource}`)
  }

  if (lead.industry) {
    const cleanIndustry = sanitizeTagSegment(lead.industry.split('(')[0] || lead.industry)
    if (cleanIndustry) tags.add(`vertical:${cleanIndustry}`)
  }

  return Array.from(tags)
}

async function getContactCustomFieldMap(
  locationId: string,
  token: string,
): Promise<Map<string, string>> {
  const now = Date.now()
  if (
    customFieldCache &&
    customFieldCache.locationId === locationId &&
    customFieldCache.expiresAt > now
  ) {
    return customFieldCache.byKey
  }

  const map = new Map<string, string>()
  const res = await ghlFetch(
    `/locations/${encodeURIComponent(locationId)}/customFields?model=contact`,
    token,
  ).catch(() => null)

  if (res && res.ok) {
    const data = (await res.json().catch(() => ({}))) as {
      customFields?: GhlCustomFieldDef[]
    }
    for (const field of data.customFields || []) {
      if (!field.id) continue
      if (field.fieldKey) {
        const normalizedKey = field.fieldKey.toLowerCase().replace(/^contact\./, '')
        map.set(normalizedKey, field.id)
      }
      if (field.name) {
        const slug = field.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '_')
          .replace(/^_|_$/g, '')
        if (slug && !map.has(slug)) map.set(slug, field.id)
      }
    }
    customFieldCache = {
      locationId,
      expiresAt: now + CACHE_TTL_MS,
      byKey: map,
    }
  }

  return map
}

async function resolveInboundPipeline(
  locationId: string,
  token: string,
): Promise<{ pipelineId: string; stageId: string; pipelineName: string } | null> {
  const envPipelineId = (process.env.GHL_PIPELINE_ID || '').trim()
  const envStageId = (process.env.GHL_STAGE_NEW_LEAD_ID || '').trim()
  if (envPipelineId && envStageId) {
    return {
      pipelineId: envPipelineId,
      stageId: envStageId,
      pipelineName: 'Configured Inbound Pipeline',
    }
  }

  const now = Date.now()
  let pipelines: GhlPipelineDef[] = []

  if (pipelineCache && pipelineCache.locationId === locationId && pipelineCache.expiresAt > now) {
    pipelines = pipelineCache.pipelines
  } else {
    const res = await ghlFetch(
      `/opportunities/pipelines?locationId=${encodeURIComponent(locationId)}`,
      token,
    ).catch(() => null)

    if (res && res.ok) {
      const data = (await res.json().catch(() => ({}))) as {
        pipelines?: GhlPipelineDef[]
      }
      pipelines = data.pipelines || []
      pipelineCache = {
        locationId,
        expiresAt: now + CACHE_TTL_MS,
        pipelines,
      }
    }
  }

  if (pipelines.length === 0) return null

  const preferred =
    (envPipelineId ? pipelines.find((p) => p.id === envPipelineId) : undefined) ||
    pipelines.find((p) => /lion heart inbound/i.test(p.name)) ||
    pipelines.find((p) => /inbound sales/i.test(p.name)) ||
    pipelines.find((p) => /marketing pipeline/i.test(p.name)) ||
    pipelines[0]

  const sortedStages = [...(preferred.stages || [])].sort(
    (a, b) => (a.position ?? 0) - (b.position ?? 0),
  )
  const stage =
    (envStageId ? sortedStages.find((s) => s.id === envStageId) : undefined) ||
    sortedStages[0]

  if (!preferred.id || !stage?.id) return null
  return {
    pipelineId: preferred.id,
    stageId: stage.id,
    pipelineName: preferred.name,
  }
}

function buildAuditNoteBody(lead: GhlLeadInput): string {
  const lines = [
    `Lion Heart Website Lead — ${lead.sourceLabel}`,
    `Submitted: ${lead.timestamp}`,
    `Selected Plan: ${lead.plan}`,
    lead.industry ? `Industry: ${lead.industry}` : null,
    lead.town && !/^not provided$/i.test(lead.town) ? `Target Town / Corridor: ${lead.town}` : null,
    lead.website && !/^not provided$/i.test(lead.website) ? `Website: ${lead.website}` : null,
    lead.bottleneck ? `Primary Bottleneck: ${lead.bottleneck}` : null,
    `Preferred Call Window: ${lead.callWindow}`,
    `A2P SMS Opt-In Consent: ${lead.smsConsent ? 'YES (Explicit Checkbox Checked)' : 'NO (Email / Phone Call Only)'}`,
  ].filter(Boolean) as string[]

  if (lead.auditTelemetry) {
    const t = lead.auditTelemetry
    lines.push(
      '',
      '--- Live AI Scanner Telemetry ---',
      `Mode: ${t.mode || 'live'} | Est. Annual Savings: ${t.estimatedAnnualSavings || 'N/A'}`,
      `AEO Score: ${t.aeoScore ?? 'N/A'}/100 | SEO/Schema Score: ${t.schemaScore ?? 'N/A'}/100 | Voice Score: ${t.voiceScore ?? 'N/A'}/100`,
      `llms.txt: ${t.hasLlmsTxt === undefined ? 'N/A' : t.hasLlmsTxt ? 'FOUND' : 'MISSING'} | sitemap.xml: ${t.hasSitemap === undefined ? 'N/A' : t.hasSitemap ? 'FOUND' : 'MISSING'} | Text/HTML: ${t.textHtmlRatio ?? 'N/A'}%`,
    )
  }

  lines.push('', '--- Submitted Message ---', lead.message)
  return lines.join('\n')
}

export async function syncLeadToGhl(lead: GhlLeadInput): Promise<GhlSyncResult> {
  const token = (
    process.env.GHL_API_TOKEN ||
    process.env.GHL_API ||
    process.env.GHL_API_KEY ||
    ''
  ).trim()
  const locationId = (process.env.GHL_LOCATION_ID || DEFAULT_LOCATION_ID).trim()

  if (!token) {
    return { configured: false, ok: false }
  }

  try {
    const { firstName, lastName } = splitName(lead.name)
    const phoneE164 = normalizeUsPhoneE164(lead.phone)
    const websiteHref = normalizeWebsiteUrl(lead.website)
    const tags = deriveLionHeartTags(lead)
    const cleanTown =
      lead.town && !/^not provided$/i.test(lead.town) ? lead.town.trim() : undefined

    const fieldMap = await getContactCustomFieldMap(locationId, token)
    const customFields: Array<{ id: string; field_value: string | number }> = []

    const pushField = (keys: string[], value: string | number | undefined | null) => {
      if (value === undefined || value === null || value === '') return
      for (const k of keys) {
        const id = fieldMap.get(k)
        if (id) {
          customFields.push({ id, field_value: value })
          return
        }
      }
    }

    pushField(['website_url', 'your_website'], websiteHref || (lead.website !== 'Not provided' ? lead.website : ''))
    pushField(['target_town'], cleanTown)
    pushField(['industry_vertical'], lead.industry)
    pushField(['selected_plan'], lead.plan)
    pushField(['call_window'], lead.callWindow)
    pushField(['top_bottleneck'], lead.bottleneck)
    pushField(['lead_source_page'], lead.sourceLabel)
    pushField(['sms_consent'], lead.smsConsent ? 'Yes' : 'No')
    if (lead.auditTelemetry?.aeoScore !== undefined) {
      pushField(['aeo_score'], lead.auditTelemetry.aeoScore)
    }
    if (lead.auditTelemetry?.schemaScore !== undefined) {
      pushField(['schema_score'], lead.auditTelemetry.schemaScore)
    }
    if (lead.auditTelemetry?.voiceScore !== undefined) {
      pushField(['voice_score'], lead.auditTelemetry.voiceScore)
    }

    const upsertPayload: Record<string, unknown> = {
      locationId,
      firstName,
      ...(lastName ? { lastName } : {}),
      email: lead.email,
      ...(phoneE164 ? { phone: phoneE164 } : {}),
      ...(websiteHref ? { website: websiteHref } : {}),
      ...(cleanTown ? { city: cleanTown } : {}),
      source: lead.sourceLabel,
      tags,
      ...(customFields.length > 0 ? { customFields } : {}),
    }

    const upsertRes = await ghlFetch('/contacts/upsert', token, {
      method: 'POST',
      body: JSON.stringify(upsertPayload),
    })

    if (!upsertRes.ok) {
      const errText = await upsertRes.text().catch(() => '')
      return {
        configured: true,
        ok: false,
        error: `Upsert HTTP ${upsertRes.status}: ${errText.slice(0, 220)}`,
      }
    }

    const upsertData = (await upsertRes.json().catch(() => ({}))) as {
      contact?: { id?: string }
      id?: string
    }
    const contactId = upsertData.contact?.id || upsertData.id

    if (!contactId) {
      return {
        configured: true,
        ok: false,
        error: 'Contact upsert succeeded without returning contact.id',
      }
    }

    const [pipelineTarget] = await Promise.all([
      resolveInboundPipeline(locationId, token),
      ghlFetch(`/contacts/${encodeURIComponent(contactId)}/notes`, token, {
        method: 'POST',
        body: JSON.stringify({ body: buildAuditNoteBody(lead) }),
      }).catch(() => null),
    ])

    let opportunityId: string | undefined
    if (pipelineTarget) {
      const domainLabel = websiteHref
        ? new URL(websiteHref).hostname.replace(/^www\./, '')
        : cleanTown || lead.sourceLabel
      const oppName = `${lead.name} | ${lead.plan.split('|')[0].trim()} (${domainLabel})`.slice(0, 140)

      const oppRes = await ghlFetch('/opportunities/upsert', token, {
        method: 'POST',
        body: JSON.stringify({
          pipelineId: pipelineTarget.pipelineId,
          locationId,
          name: oppName,
          pipelineStageId: pipelineTarget.stageId,
          status: 'open',
          contactId,
          monetaryValue: estimateOfferValue(lead.plan),
          source: lead.sourceLabel,
        }),
      }).catch(() => null)

      if (oppRes && oppRes.ok) {
        const oppData = (await oppRes.json().catch(() => ({}))) as {
          opportunity?: { id?: string }
          id?: string
        }
        opportunityId = oppData.opportunity?.id || oppData.id
      }
    }

    return {
      configured: true,
      ok: true,
      contactId,
      opportunityId,
      pipelineName: pipelineTarget?.pipelineName,
      tagsApplied: tags,
    }
  } catch (err) {
    return {
      configured: true,
      ok: false,
      error: err instanceof Error ? err.message : String(err),
    }
  }
}
