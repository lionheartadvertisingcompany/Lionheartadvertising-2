'use client'

import { useState } from 'react'
import Link from 'next/link'
import { CALENDAR_BOOKING_URL } from '@/lib/booking'
import { trackLeadConversion } from '@/lib/analytics'

interface InlineAuditCaptureProps {
  contextLabel: string
  defaultTown?: string
  defaultIndustry?: string
  defaultPlan?: string
  sourceTag: string
  heading?: string
  subcopy?: string
  ctaLabel?: string
  riskReversal?: string
  secondaryLink?: { label: string; href: string; external?: boolean }
}

const LEAK_OPTIONS = [
  'Missed calls & voicemail',
  'Google Map Pack & local SEO',
  'ChatGPT & AI Overviews',
  'Slow site or high agency retainer',
]

export function InlineAuditCapture({
  contextLabel,
  defaultTown = '',
  defaultIndustry = '',
  defaultPlan = 'Free 15-Minute Strategy Audit',
  sourceTag,
  heading,
  subcopy,
  ctaLabel,
  riskReversal,
  secondaryLink,
}: InlineAuditCaptureProps) {
  const [step, setStep] = useState<1 | 2>(1)
  const [website, setWebsite] = useState('')
  const [leak, setLeak] = useState(LEAK_OPTIONS[0])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [smsConsent, setSmsConsent] = useState(false)
  const [err, setErr] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [done, setDone] = useState(false)

  const handleStep1 = (e: React.FormEvent) => {
    e.preventDefault()
    if (!website.trim()) {
      setErr('Enter your website URL (or type "no site yet") to continue.')
      return
    }
    setErr(null)
    setStep(2)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErr('Please enter your name and a valid work email address.')
      return
    }
    setErr(null)
    setSaving(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          website,
          town: defaultTown,
          industry: defaultIndustry,
          bottleneck: leak,
          smsConsent,
          plan: defaultIndustry ? `${defaultPlan} | ${defaultIndustry}` : defaultPlan,
          message: `Inline 2-Step Audit (${contextLabel}) — Top bottleneck: ${leak}`,
          source: sourceTag,
        }),
      })
      if (!res.ok) {
        setErr('Could not submit request. Call (732) 757-4841 directly.')
      } else {
        trackLeadConversion({ source: sourceTag, plan: defaultPlan, town: defaultTown })
        setDone(true)
      }
    } catch {
      setErr('Network error. Call (732) 757-4841 directly.')
    } finally {
      setSaving(false)
    }
  }

  const fieldCls =
    'h-12 w-full rounded-md border border-[#071a2f]/25 bg-[#faf8f4] px-3.5 text-base text-[#071a2f] placeholder:text-[#4a6075] focus:border-[#0504aa] focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]'

  return (
    <section id="inline-audit" className="lh-section-navy">
      <div className="lh-wrap-narrow">
        <div className="rounded-xl border border-white/15 bg-white p-6 text-[#071a2f] shadow-lg sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#071a2f]/12 pb-4">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#7a631f]">
                {done ? 'AUDIT QUEUED' : `STEP ${step} OF 2 · FREE ${contextLabel.toUpperCase()} AUDIT`}
              </p>
              <h2 className="mt-1 text-xl font-extrabold tracking-tight text-[#071a2f] sm:text-2xl">
                {done
                  ? `We Are Auditing ${website} Now`
                  : heading || `Get Your Free ${contextLabel} Growth & Call-Leak Audit`}
              </h2>
              {!done && subcopy && (
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#33485c]">
                  {subcopy}
                </p>
              )}
            </div>
            {!done && (
              <div className="flex items-center gap-1.5" aria-label={`Step ${step} of 2`}>
                <span className="h-2 w-7 rounded-full bg-[#c24e10]" />
                <span className={'h-2 w-7 rounded-full ' + (step === 2 ? 'bg-[#c24e10]' : 'bg-[#071a2f]/15')} />
              </div>
            )}
          </div>

          {done ? (
            <div role="status" aria-live="polite" className="mt-5 space-y-4">
              <p className="text-sm leading-relaxed text-[#1c3145]">
                Thank you, <strong>{name}</strong>. Our Atlantic Highlands &amp; Delray Beach engineers received your request for <strong>{website}</strong> and will send your written Map Pack, ChatGPT &amp; call-capture teardown to <strong>{email}</strong>.
              </p>
              <div className="flex flex-wrap gap-3">
                {CALENDAR_BOOKING_URL ? (
                  <a
                    href={CALENDAR_BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lh-btn-primary"
                  >
                    Book Exact 15-Min Slot ↗
                  </a>
                ) : (
                  <a href="tel:7327574841" className="lh-btn-primary">
                    Call (732) 757-4841 Now
                  </a>
                )}
              </div>
            </div>
          ) : step === 1 ? (
            <form onSubmit={handleStep1} noValidate className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={`ia-url-${sourceTag}`} className="mb-1.5 block text-sm font-bold text-[#071a2f]">
                    1. Your website URL
                  </label>
                  <input
                    id={`ia-url-${sourceTag}`}
                    type="url"
                    inputMode="url"
                    autoComplete="url"
                    value={website}
                    onChange={(e) => {
                      setWebsite(e.target.value)
                      if (err) setErr(null)
                    }}
                    placeholder="https://yourbusiness.com"
                    className={fieldCls}
                    required
                  />
                </div>
                <div>
                  <label htmlFor={`ia-leak-${sourceTag}`} className="mb-1.5 block text-sm font-bold text-[#071a2f]">
                    2. Biggest bottleneck right now
                  </label>
                  <select
                    id={`ia-leak-${sourceTag}`}
                    value={leak}
                    onChange={(e) => setLeak(e.target.value)}
                    className={fieldCls}
                  >
                    {LEAK_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              {err && <p role="alert" className="text-sm font-semibold text-red-700">{err}</p>}
              <div className="space-y-2">
                <button type="submit" className="lh-btn-primary w-full">
                  {ctaLabel || `Get My Free ${contextLabel} Audit →`}
                </button>
                <p className="text-center font-mono text-xs text-[#33485c]">
                  {riskReversal ||
                    '15-minute actionable breakdown · Month-to-month, zero lock-in · 100% ownership'}
                </p>
                {secondaryLink && (
                  <div className="pt-1 text-center">
                    {secondaryLink.external ? (
                      <a
                        href={secondaryLink.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="lh-text-link justify-center text-sm"
                      >
                        {secondaryLink.label}
                      </a>
                    ) : (
                      <a href={secondaryLink.href} className="lh-text-link justify-center text-sm">
                        {secondaryLink.label}
                      </a>
                    )}
                  </div>
                )}
              </div>
            </form>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              <div className="flex items-center justify-between rounded-md bg-[#faf8f4] px-3 py-2 text-xs">
                <span className="truncate font-semibold text-[#071a2f]">
                  Site: <strong>{website}</strong> · {leak}
                </span>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="ml-2 shrink-0 font-bold text-[#0504aa] underline"
                >
                  Edit
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <input
                  type="text"
                  autoComplete="name"
                  aria-label="Full Name"
                  placeholder="Full name *"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={fieldCls}
                  required
                />
                <input
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  aria-label="Work Email"
                  placeholder="Work email *"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={fieldCls}
                  required
                />
                <input
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  aria-label="Phone Number"
                  placeholder="Phone (optional)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={fieldCls}
                />
              </div>
              <div className="space-y-1">
                <label
                  htmlFor={`ia-sms-${sourceTag}`}
                  className="flex min-h-[44px] cursor-pointer items-start gap-3 rounded-md py-1 text-xs leading-relaxed text-[#33485c]"
                >
                  <input
                    id={`ia-sms-${sourceTag}`}
                    type="checkbox"
                    checked={smsConsent}
                    onChange={(e) => setSmsConsent(e.target.checked)}
                    className="mt-0.5 size-5 shrink-0 cursor-pointer rounded border-[#071a2f]/30 accent-[#0504aa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
                  />
                  <span>
                    Optional: I agree to receive conversational SMS updates about this audit from Lion Heart Advertising. Msg frequency varies. Msg &amp; data rates may apply. Reply STOP to opt out, HELP for help.
                  </span>
                </label>
                <p className="flex flex-wrap items-center gap-x-4 pl-8 text-xs text-[#33485c]">
                  <Link
                    href="/privacy-policy"
                    className="inline-flex min-h-[44px] items-center font-semibold text-[#0504aa] underline"
                  >
                    Privacy Policy →
                  </Link>
                  <Link
                    href="/terms#sms-terms"
                    className="inline-flex min-h-[44px] items-center font-semibold text-[#0504aa] underline"
                  >
                    SMS Terms →
                  </Link>
                </p>
              </div>
              {err && <p role="alert" className="text-sm font-semibold text-red-700">{err}</p>}
              <button type="submit" disabled={saving} className="lh-btn-primary w-full disabled:opacity-60">
                {saving ? 'Sending Audit Request...' : 'Send My Free Growth Blueprint\u00A0↗'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
