export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-5L1NJPZ0V0'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

export function trackGaEvent(
  eventName: string,
  params?: Record<string, string | number | boolean | undefined>,
): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return
  }
  const cleanParams: Record<string, string | number | boolean> = {}
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      if (v !== undefined && v !== '') {
        cleanParams[k] = v
      }
    }
  }
  window.gtag('event', eventName, cleanParams)
}

export function trackLeadConversion(opts: {
  source: string
  plan?: string
  town?: string
}): void {
  trackGaEvent('generate_lead', {
    currency: 'USD',
    value: opts.plan?.includes('995') ? 995 : opts.plan?.includes('1,995') ? 1995 : 499,
    lead_source: opts.source,
    selected_plan: opts.plan,
    market_town: opts.town,
  })
}

export function trackAiAuditScan(opts: {
  domain: string
  region: string
  aeoScore: number
  schemaScore: number
}): void {
  trackGaEvent('ai_audit_scan', {
    scanned_domain: opts.domain,
    market_region: opts.region,
    aeo_score: opts.aeoScore,
    schema_score: opts.schemaScore,
  })
}

export function trackPhoneCallClick(opts: {
  phone: string
  linkText?: string
  pagePath?: string
}): void {
  trackGaEvent('phone_call_click', {
    phone_number: opts.phone,
    link_text: opts.linkText,
    page_path: opts.pagePath,
  })
}
