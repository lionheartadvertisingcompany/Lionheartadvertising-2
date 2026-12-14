export interface LeadEmailRecord {
  timestamp: string
  source: string
  name: string
  email: string
  phone: string
  town: string
  website: string
  plan: string
  callWindow: string
  smsConsent: boolean
  message: string
}

const SITE_URL = 'https://lionheartadvertising.com'
const LOGO_PNG_URL = `${SITE_URL}/assets/logo-dark-bg.png`

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export function normalizeWebsiteUrl(raw: string): string | null {
  const trimmed = raw.trim()
  if (!trimmed || /^not provided$/i.test(trimmed) || /^no site yet$/i.test(trimmed)) {
    return null
  }
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
  try {
    const parsed = new URL(candidate)
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null
    if (!parsed.hostname.includes('.')) return null
    return parsed.toString()
  } catch {
    return null
  }
}

export function formatSourceLabel(source: string): string {
  const cleaned = source.trim().toLowerCase()
  if (cleaned === 'contact-page' || cleaned === 'contact-2-step') return 'Contact Us Page (2-Step Form)'
  if (cleaned.includes('ai-audit')) return 'Homepage Live AI Audit Scanner'
  if (cleaned.includes('founder')) return 'Founder Page (Peter DiMaira)'
  if (cleaned.includes('about')) return 'About Us Page'
  if (cleaned.includes('calculator') || cleaned.includes('seo-vs-ppc')) return 'SEO vs. PPC ROI Calculator'
  if (cleaned.includes('case-study')) return `Case Study (${cleaned.replace('case-study-', '')})`
  if (cleaned.includes('industry')) return `Industry Page (${cleaned.replace(/^industry-/, '')})`
  if (cleaned.includes('location')) return `Location Page (${cleaned.replace(/^location-/, '')})`
  if (cleaned.includes('service')) return `Service Page (${cleaned.replace(/^service-/, '')})`
  return source
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

export function formatEasternTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York',
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      timeZoneName: 'short',
    }).format(new Date(iso))
  } catch {
    return iso
  }
}

export function buildLeadEmail(lead: LeadEmailRecord): {
  subject: string
  html: string
  text: string
  formattedTime: string
  sourceLabel: string
  websiteHref: string | null
  phoneDigits: string
} {
  const formattedTime = formatEasternTime(lead.timestamp)
  const sourceLabel = formatSourceLabel(lead.source)
  const websiteHref = normalizeWebsiteUrl(lead.website)
  const phoneDigits = lead.phone.replace(/\D/g, '')
  const hasPhone = phoneDigits.length >= 7 && !/^not provided$/i.test(lead.phone)
  const hasTown = Boolean(lead.town && !/^not provided$/i.test(lead.town))
  const firstName = lead.name.split(/\s+/)[0] || lead.name

  const hostBadge = websiteHref ? new URL(websiteHref).hostname.replace(/^www\./, '') : ''
  const contextTag = hasTown ? lead.town : hostBadge || lead.plan
  const subject = `New Lion Heart Lead: ${lead.name} | ${lead.plan}${contextTag && contextTag !== lead.plan ? ` (${contextTag})` : ''}`

  const replySubject = encodeURIComponent(`Your Lion Heart Advertising Strategy Audit — ${firstName}`)
  const replyHref = `mailto:${encodeURIComponent(lead.email)}?subject=${replySubject}`
  const telHref = hasPhone ? `tel:+${phoneDigits.length === 10 ? `1${phoneDigits}` : phoneDigits}` : null

  const smsBadgeHtml = lead.smsConsent
    ? `<span style="display:inline-block;margin-left:8px;padding:2px 8px;border-radius:999px;background-color:#dcfce7;color:#166534;font-size:11px;font-weight:700;letter-spacing:0.03em;vertical-align:middle;">SMS OPT-IN: YES</span>`
    : `<span style="display:inline-block;margin-left:8px;padding:2px 8px;border-radius:999px;background-color:#f1f5f9;color:#475569;font-size:11px;font-weight:700;letter-spacing:0.03em;vertical-align:middle;">SMS OPT-IN: NO</span>`

  const detailRows: Array<{ label: string; valueHtml: string }> = [
    {
      label: 'Full Name',
      valueHtml: `<strong style="color:#071a2f;">${escapeHtml(lead.name)}</strong>`,
    },
    {
      label: 'Work Email',
      valueHtml: `<a href="${replyHref}" style="color:#0504aa;font-weight:700;text-decoration:underline;">${escapeHtml(lead.email)}</a>`,
    },
    {
      label: 'Phone &amp; SMS',
      valueHtml: telHref
        ? `<a href="${telHref}" style="color:#0504aa;font-weight:700;text-decoration:none;">${escapeHtml(lead.phone)}</a>${smsBadgeHtml}`
        : `<span style="color:#64748b;">Not provided</span>${smsBadgeHtml}`,
    },
    {
      label: 'Website URL',
      valueHtml: websiteHref
        ? `<a href="${escapeHtml(websiteHref)}" target="_blank" rel="noopener noreferrer" style="color:#0504aa;font-weight:700;text-decoration:underline;word-break:break-all;">${escapeHtml(lead.website)}</a>`
        : `<span style="color:#64748b;">${escapeHtml(lead.website)}</span>`,
    },
    {
      label: 'Town / Market',
      valueHtml: hasTown
        ? `<strong style="color:#071a2f;">${escapeHtml(lead.town)}</strong>`
        : `<span style="color:#64748b;">Not provided</span>`,
    },
    {
      label: 'Selected Offer',
      valueHtml: `<span style="display:inline-block;padding:3px 10px;border-radius:4px;background-color:#fef3e7;border:1px solid #f0c9a8;color:#9a3b08;font-weight:700;font-size:13px;">${escapeHtml(lead.plan)}</span>`,
    },
    {
      label: 'Preferred Call',
      valueHtml: `<span style="color:#1c3145;">${escapeHtml(lead.callWindow)}</span>`,
    },
    {
      label: 'Lead Source',
      valueHtml: `<span style="font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;color:#33485c;">${escapeHtml(sourceLabel)}</span>`,
    },
  ]

  const rowsHtml = detailRows
    .map(
      (row, idx) => `
      <tr>
        <td style="padding:11px 14px;width:34%;vertical-align:top;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#6b5719;border-bottom:${idx === detailRows.length - 1 ? '0' : '1px solid #e6e2d8'};background-color:#faf8f4;">
          ${row.label}
        </td>
        <td style="padding:11px 14px;width:66%;vertical-align:top;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:14px;line-height:1.5;color:#071a2f;border-bottom:${idx === detailRows.length - 1 ? '0' : '1px solid #e6e2d8'};background-color:#ffffff;">
          ${row.valueHtml}
        </td>
      </tr>`,
    )
    .join('')

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#eef1f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;">
  <!-- Hidden Inbox Preheader -->
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">
    New inbound inquiry from ${escapeHtml(lead.name)} (${escapeHtml(lead.plan)}) via ${escapeHtml(sourceLabel)} — ${escapeHtml(formattedTime)}
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#eef1f6;padding:24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="620" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:620px;background-color:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #d5dce6;box-shadow:0 8px 24px rgba(7,26,47,0.08);">

          <!-- Top Gold Accent Rule -->
          <tr>
            <td style="height:4px;background-color:#e8b84b;font-size:0;line-height:0;">&nbsp;</td>
          </tr>

          <!-- Navy Brand Header -->
          <tr>
            <td style="background-color:#071a2f;padding:24px 28px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="vertical-align:middle;width:54px;">
                    <img
                      src="${LOGO_PNG_URL}"
                      alt="Lion Heart Advertising"
                      width="42"
                      height="48"
                      style="display:block;width:42px;height:48px;border:0;outline:none;"
                    />
                  </td>
                  <td style="vertical-align:middle;padding-left:12px;">
                    <div style="font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#e8b84b;">
                      NEW INBOUND LEAD ALERT
                    </div>
                    <div style="margin-top:3px;font-size:18px;font-weight:800;letter-spacing:-0.01em;color:#ffffff;">
                      Lion Heart Advertising
                    </div>
                    <div style="margin-top:2px;font-size:12px;color:#cbd5e1;">
                      ${escapeHtml(formattedTime)}
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Executive Prospect Spotlight & 1-Tap Action Buttons -->
          <tr>
            <td style="background-color:#faf8f4;padding:22px 28px;border-bottom:1px solid #e6e2d8;">
              <div style="font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#7a631f;">
                ${escapeHtml(sourceLabel)}
              </div>
              <h1 style="margin:6px 0 4px 0;font-size:24px;line-height:1.25;font-weight:800;color:#071a2f;">
                ${escapeHtml(lead.name)}
              </h1>
              <p style="margin:0 0 18px 0;font-size:14px;line-height:1.5;color:#33485c;">
                Requested <strong style="color:#071a2f;">${escapeHtml(lead.plan)}</strong>${hasTown ? ` in <strong style="color:#071a2f;">${escapeHtml(lead.town)}</strong>` : ''}${hostBadge ? ` for <strong style="color:#071a2f;">${escapeHtml(hostBadge)}</strong>` : ''}.
              </p>

              <!-- 1-Tap Action Buttons (Wraps Cleanly on Mobile Gmail/iOS Mail) -->
              <div style="margin:0;">
                <a
                  href="${replyHref}"
                  style="display:inline-block;margin:0 8px 8px 0;background-color:#c24e10;color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;padding:12px 18px;border-radius:6px;"
                >
                  Reply to ${escapeHtml(firstName)} &rarr;
                </a>${
                  telHref
                    ? `<a
                  href="${telHref}"
                  style="display:inline-block;margin:0 8px 8px 0;background-color:#071a2f;color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;padding:12px 18px;border-radius:6px;"
                >
                  Call ${escapeHtml(lead.phone)}
                </a>`
                    : ''
                }${
                  websiteHref
                    ? `<a
                  href="${escapeHtml(websiteHref)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  style="display:inline-block;margin:0 0 8px 0;background-color:#ffffff;color:#0504aa;border:1px solid #0504aa;font-size:13px;font-weight:700;text-decoration:none;padding:11px 14px;border-radius:6px;"
                >
                  Open Site &#8599;
                </a>`
                    : ''
                }
              </div>
            </td>
          </tr>

          <!-- Structured Lead Details Card -->
          <tr>
            <td style="padding:24px 28px 10px 28px;">
              <div style="font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#7a631f;margin-bottom:10px;">
                LEAD QUALIFICATION SUMMARY
              </div>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #e6e2d8;border-radius:8px;overflow:hidden;border-collapse:separate;border-spacing:0;">
                ${rowsHtml}
              </table>
            </td>
          </tr>

          <!-- Project Notes / Message Brief -->
          <tr>
            <td style="padding:16px 28px 26px 28px;">
              <div style="font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#7a631f;margin-bottom:8px;">
                PROJECT DETAILS &amp; AUDIT CONTEXT
              </div>
              <div style="background-color:#faf8f4;border-left:4px solid #0504aa;border-top:1px solid #e6e2d8;border-right:1px solid #e6e2d8;border-bottom:1px solid #e6e2d8;border-radius:0 8px 8px 0;padding:14px 16px;font-size:14px;line-height:1.65;color:#1c3145;white-space:pre-line;">
                ${escapeHtml(lead.message)}
              </div>

              <!-- Quick Internal Shortcuts -->
              <p style="margin:16px 0 0 0;font-size:12px;line-height:1.6;color:#4a6075;">
                <strong style="color:#071a2f;">Quick Tip:</strong> Hit <em>Reply</em> directly in your email client to respond to <strong>${escapeHtml(lead.name)}</strong> (<a href="${replyHref}" style="color:#0504aa;">${escapeHtml(lead.email)}</a>), or run their domain through your <a href="${SITE_URL}/#ai-audit" style="color:#0504aa;font-weight:700;">Live AI Visibility Scanner</a> before dialing.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#071a2f;padding:18px 28px;text-align:left;">
              <p style="margin:0;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px;line-height:1.6;color:#cbd5e1;">
                <strong style="color:#e8b84b;">LION HEART ADVERTISING</strong> &middot; Automated Lead Delivery Pipeline<br />
                NJ HQ: 66 West Washington Ave, Atlantic Highlands, NJ 07716 &middot; FL Hub: 2235 Spring Harbor Drive, Delray Beach, FL 33445<br />
                Direct Line: (732) 757-4841 &middot; <a href="${SITE_URL}" style="color:#e8b84b;text-decoration:none;">lionheartadvertising.com</a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`

  const text = [
    '====================================================',
    'NEW INBOUND LEAD — LION HEART ADVERTISING',
    '====================================================',
    `Received: ${formattedTime}`,
    `Source:   ${sourceLabel}`,
    '',
    `Name:            ${lead.name}`,
    `Email:           ${lead.email}`,
    `Phone:           ${lead.phone}`,
    `SMS Consent:     ${lead.smsConsent ? 'Yes' : 'No'}`,
    `Website:         ${websiteHref || lead.website}`,
    `Town / Market:   ${lead.town}`,
    `Selected Offer:  ${lead.plan}`,
    `Call Window:     ${lead.callWindow}`,
    '',
    'Project Details / Context:',
    '----------------------------------------------------',
    lead.message,
    '----------------------------------------------------',
    '',
    `Reply directly to this email to respond to ${lead.name} (${lead.email}).`,
    `Lion Heart Advertising · (732) 757-4841 · ${SITE_URL}`,
  ].join('\n')

  return {
    subject,
    html,
    text,
    formattedTime,
    sourceLabel,
    websiteHref,
    phoneDigits,
  }
}
