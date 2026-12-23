import { NextResponse } from 'next/server'
import { buildLeadEmail } from '@/lib/lead-email-template'
import { syncLeadToGhl, type AuditTelemetryPayload } from '@/lib/ghl'

export const runtime = 'nodejs'

interface ContactPayload {
  name?: string
  email?: string
  phone?: string
  town?: string
  website?: string
  industry?: string
  bottleneck?: string
  plan?: string
  callWindow?: string
  message?: string
  smsConsent?: boolean
  source?: string
  auditTelemetry?: AuditTelemetryPayload
  companyFax?: string // Honeypot field (should stay empty)
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as ContactPayload

    // Silent honeypot trap for bots
    if (body.companyFax && body.companyFax.trim().length > 0) {
      return NextResponse.json({ ok: true, delivered: 'filtered' })
    }

    const name = String(body.name || '').trim().slice(0, 120)
    const email = String(body.email || '').trim().slice(0, 160)
    const phone = String(body.phone || '').trim().slice(0, 40)
    const town = String(body.town || '').trim().slice(0, 120)
    const website = String(body.website || '').trim().slice(0, 200)
    const industry = String(body.industry || '').trim().slice(0, 120)
    const bottleneck = String(body.bottleneck || '').trim().slice(0, 200)
    const plan = String(body.plan || '').trim().slice(0, 120)
    const callWindow = String(body.callWindow || '').trim().slice(0, 120)
    const messageRaw = String(body.message || '').trim().slice(0, 3000)
    const smsConsent = Boolean(body.smsConsent)
    const source = String(body.source || 'contact-page').trim().slice(0, 60)

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: 'Please provide your name and a valid email address.' },
        { status: 400 },
      )
    }

    const message =
      messageRaw ||
      `Requested ${plan || 'Free Strategy Audit'} for ${website || town || 'local business'} (${source}).`

    const leadRecord = {
      timestamp: new Date().toISOString(),
      source,
      name,
      email,
      phone: phone || 'Not provided',
      town: town || 'Not provided',
      website: website || 'Not provided',
      plan: plan || 'General Strategy Call',
      callWindow: callWindow || 'Flexible',
      smsConsent,
      message,
    }

    const formattedEmail = buildLeadEmail(leadRecord)

    // Structured runtime log (always visible in Vercel Function Logs)
    console.info('[LIONHEART_LEAD]', JSON.stringify(leadRecord))

    const deliveryChannels: string[] = []

    const resendKey = process.env.RESEND_API_KEY
    const toEmail = process.env.CONTACT_TO_EMAIL || 'lionheartadvertisingcompany@gmail.com'
    const fromEmail = process.env.RESEND_FROM_EMAIL || 'Lion Heart Leads <onboarding@resend.dev>'
    const webhookUrl = process.env.LEAD_WEBHOOK_URL

    let resendError: string | undefined

    const resendTask = async () => {
      if (!resendKey) return
      const emailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: formattedEmail.subject,
          html: formattedEmail.html,
          text: formattedEmail.text,
        }),
      }).catch((err) => {
        resendError = String(err)
        return null
      })

      if (emailRes && emailRes.ok) {
        deliveryChannels.push('resend-email')
      } else if (emailRes) {
        const errBody = await emailRes.text().catch(() => '')
        resendError = `HTTP ${emailRes.status}: ${errBody.slice(0, 200)}`
        console.error('[LIONHEART_RESEND_ERROR]', resendError)
      }
    }

    const ghlTask = async () => {
      const result = await syncLeadToGhl({
        ...leadRecord,
        sourceLabel: formattedEmail.sourceLabel,
        industry: industry || undefined,
        bottleneck: bottleneck || undefined,
        auditTelemetry: body.auditTelemetry,
      })
      if (result.ok) {
        deliveryChannels.push('ghl-crm')
      } else if (result.configured && result.error) {
        console.error('[LIONHEART_GHL_ERROR]', result.error)
      }
      return result
    }

    const webhookTask = async () => {
      if (!webhookUrl) return
      const hookRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...leadRecord,
          industry: industry || undefined,
          bottleneck: bottleneck || undefined,
          auditTelemetry: body.auditTelemetry,
          formattedTimeEst: formattedEmail.formattedTime,
          sourceLabel: formattedEmail.sourceLabel,
          websiteHref: formattedEmail.websiteHref,
          phoneDigits: formattedEmail.phoneDigits,
          emailSubject: formattedEmail.subject,
        }),
      }).catch(() => null)

      if (hookRes && hookRes.ok) {
        deliveryChannels.push('webhook')
      }
    }

    const [, ghlResult] = await Promise.all([resendTask(), ghlTask(), webhookTask()])

    return NextResponse.json({
      ok: true,
      delivered: deliveryChannels.length > 0 ? deliveryChannels : ['logged'],
      resendConfigured: Boolean(resendKey),
      resendStatus: deliveryChannels.includes('resend-email')
        ? 'sent'
        : resendError || (resendKey ? 'failed' : 'missing_key'),
      ghlConfigured: ghlResult.configured,
      ghlStatus: ghlResult.ok
        ? 'synced'
        : ghlResult.configured
          ? ghlResult.error || 'failed'
          : 'missing_token',
      message:
        'Thank you — your audit and consultation request has been received. Our Atlantic Highlands / Delray Beach team will respond within one business day.',
    })
  } catch {
    return NextResponse.json(
      { error: 'Something went wrong submitting your request. Please call (732) 757-4841 directly.' },
      { status: 500 },
    )
  }
}
