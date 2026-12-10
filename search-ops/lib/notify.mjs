/**
 * Optional alerting helper for scheduled Search Ops runs (Webhook or Resend email).
 */
import { getRuntimeConfig } from './env.mjs'

export async function sendOpsNotification({ title, summaryMarkdown, severity = 'info' }) {
  const cfg = getRuntimeConfig()
  const deliveries = []

  // 1. Generic Webhook (Slack / Discord / Zapier / n8n compatible)
  if (cfg.webhookUrl) {
    try {
      const text = `[${severity.toUpperCase()}] ${title}\n\n${summaryMarkdown.slice(0, 3500)}`
      const res = await fetch(cfg.webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, content: text, title, severity }),
      })
      deliveries.push({ channel: 'webhook', ok: res.ok, status: res.status })
    } catch (err) {
      deliveries.push({ channel: 'webhook', ok: false, error: err.message })
    }
  }

  // 2. Resend Email (if RESEND_API_KEY + SEARCH_OPS_ALERT_EMAIL set)
  if (cfg.resendApiKey && cfg.alertEmail) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${cfg.resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Lion Heart Search Ops <alerts@lionheartadvertising.com>',
          to: [cfg.alertEmail],
          subject: `[Search Ops • ${severity.toUpperCase()}] ${title}`,
          text: summaryMarkdown,
        }),
      })
      deliveries.push({ channel: 'resend', ok: res.ok, status: res.status })
    } catch (err) {
      deliveries.push({ channel: 'resend', ok: false, error: err.message })
    }
  }

  return deliveries
}
