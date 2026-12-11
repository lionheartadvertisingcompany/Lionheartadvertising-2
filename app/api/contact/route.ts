import { NextResponse } from 'next/server'

export const runtime = 'nodejs'

interface ContactPayload {
  name?: string
  email?: string
  phone?: string
  town?: string
  website?: string
  plan?: string
  callWindow?: string
  message?: string
  smsConsent?: boolean
  source?: string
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
    const plan = String(body.plan || '').trim().slice(0, 100)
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

    // Structured runtime log (always visible in Vercel Function Logs)
    console.info('[LIONHEART_LEAD]', JSON.stringify(leadRecord))

    const deliveryChannels: string[] = []

    // 1. Optional Resend Email Delivery (set RESEND_API_KEY in Vercel env vars)
    const resendKey = process.env.RESEND_API_KEY
    const toEmail = process.env.CONTACT_TO_EMAIL || 'lionheartadvertisingcompany@gmail.com'
    const fromEmail = process.env.RESEND_FROM_EMAIL || 'Lion Heart Leads <onboarding@resend.dev>'

    let resendError: string | undefined

    if (resendKey) {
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
          subject: `[Lion Heart Lead] ${name} — ${town || website || plan || 'Strategy Call'}`,
          text: [
            `New Lead Received (${leadRecord.timestamp})`,
            `Source: ${leadRecord.source}`,
            `Name: ${leadRecord.name}`,
            `Email: ${leadRecord.email}`,
            `Phone: ${leadRecord.phone}`,
            `Town / Territory: ${leadRecord.town}`,
            `Website: ${leadRecord.website}`,
            `Selected Plan: ${leadRecord.plan}`,
            `Preferred Call Window: ${leadRecord.callWindow}`,
            `SMS Consent: ${leadRecord.smsConsent ? 'Yes' : 'No'}`,
            '',
            'Details:',
            leadRecord.message,
          ].join('\n'),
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

    // 2. Optional CRM / Zapier / Slack Webhook (set LEAD_WEBHOOK_URL in Vercel env vars)
    const webhookUrl = process.env.LEAD_WEBHOOK_URL
    if (webhookUrl) {
      const hookRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadRecord),
      }).catch(() => null)

      if (hookRes && hookRes.ok) {
        deliveryChannels.push('webhook')
      }
    }

    return NextResponse.json({
      ok: true,
      delivered: deliveryChannels.length > 0 ? deliveryChannels : ['logged'],
      resendConfigured: Boolean(resendKey),
      resendStatus: deliveryChannels.includes('resend-email')
        ? 'sent'
        : resendError || (resendKey ? 'failed' : 'missing_key'),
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
