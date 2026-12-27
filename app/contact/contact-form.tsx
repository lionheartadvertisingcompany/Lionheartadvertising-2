'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { CALENDAR_BOOKING_URL } from '@/lib/booking'
import { trackLeadConversion } from '@/lib/analytics'

interface FieldErrors {
  name?: string
  email?: string
  website?: string
}

const PLAN_OPTIONS = [
  {
    key: 'ai-voice-499',
    shortLabel: 'AI Voice & Map Pack ($499/mo)',
    value: 'AI Voice & Map Pack Rescue ($499/mo)',
  },
  {
    key: 'growth-engine-995',
    shortLabel: 'Full SEO + AEO + GEO ($995/mo)',
    value: 'Autonomous SEO + AEO + GEO ($995/mo)',
  },
  {
    key: 'sprint-1995',
    shortLabel: '14-Day Next.js Sprint ($1,995)',
    value: '14-Day Next.js + AEO Sprint ($1,995)',
  },
  {
    key: 'enterprise',
    shortLabel: 'Enterprise / Custom',
    value: 'Enterprise Territory Dominance',
  },
  {
    key: 'free-audit',
    shortLabel: 'Free 15-Min Strategy Audit',
    value: 'Free 15-Minute Strategy Audit',
  },
]

export function ContactForm() {
  const searchParams = useSearchParams()
  const [step, setStep] = useState<1 | 2>(1)

  const [plan, setPlan] = useState(PLAN_OPTIONS[0].value)
  const [website, setWebsite] = useState('')
  const [industry, setIndustry] = useState('Home Trades (Roofing, HVAC, Plumbing, Electrical)')
  const [town, setTown] = useState('')

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [callWindow, setCallWindow] = useState('Next Business Day • Morning (9 AM – 12 PM EST)')
  const [message, setMessage] = useState('')
  const [smsConsent, setSmsConsent] = useState(false)
  const [companyFax, setCompanyFax] = useState('')

  const [submitting, setSubmitting] = useState(false)
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const planParam = searchParams.get('plan')
    const townParam = searchParams.get('town')
    const indParam = searchParams.get('industry')
    if (planParam) {
      const match = PLAN_OPTIONS.find(
        (p) => p.key === planParam.toLowerCase() || p.value.toLowerCase().includes(planParam.toLowerCase()),
      )
      if (match) setPlan(match.value)
    }
    if (townParam) setTown(townParam)
    if (indParam) setIndustry(indParam)
  }, [searchParams])

  const handleNextStep = () => {
    setFieldErrors({})
    setErrorMsg(null)
    setStep(2)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs: FieldErrors = {}
    if (!name.trim()) errs.name = 'Please enter your full name.'
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = 'Please enter a valid work email address.'
    }

    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs)
      setErrorMsg('Please complete the highlighted required fields below.')
      return
    }

    setFieldErrors({})
    setSubmitting(true)
    setErrorMsg(null)

    try {
      const finalMessage = message.trim()
        ? `${message.trim()}\n\nPreferred Call Window: ${callWindow}`
        : `Requested ${plan} (${industry}). Preferred Call Window: ${callWindow}`

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          town,
          website,
          industry,
          plan: `${plan} | ${industry}`,
          callWindow,
          message: finalMessage,
          smsConsent,
          companyFax,
          source: 'contact-2step',
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not send your request. Please call (732) 757-4841.')
      } else {
        trackLeadConversion({ source: 'contact-2step', plan, town })
        setSubmitted(true)
      }
    } catch {
      setErrorMsg('Network error submitting form. Please call (732) 757-4841 directly.')
    } finally {
      setSubmitting(false)
    }
  }

  const inputClass =
    'h-12 w-full rounded-lg border border-[#071a2f]/25 bg-white px-3.5 text-base text-[#071a2f] placeholder:text-[#4a6075] focus:border-[#0504aa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]'

  return (
    <div id="audit-request" className="rounded-2xl border border-[#071a2f]/14 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#071a2f]/12 pb-4">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#7a631f]">
            {submitted ? 'AUDIT REQUEST CONFIRMED' : `STEP ${step} OF 2 · 30-SECOND INTAKE`}
          </p>
          <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-[#071a2f]">
            {submitted
              ? 'Your Strategy Audit Is Queued'
              : step === 1
                ? 'Tell Us What You Want to Fix First'
                : 'Where Should We Send Your Live Audit?'}
          </h3>
        </div>
        {!submitted && (
          <div className="flex items-center gap-1.5" aria-label={`Step ${step} of 2`}>
            <span className="h-2 w-8 rounded-full bg-[#c24e10]" />
            <span
              className={
                'h-2 w-8 rounded-full transition-colors ' +
                (step === 2 ? 'bg-[#c24e10]' : 'bg-[#071a2f]/15')
              }
            />
          </div>
        )}
      </div>

      {submitted ? (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 space-y-5 rounded-xl border border-emerald-300 bg-emerald-50 p-6 text-[#071a2f]"
        >
          <div>
            <h4 className="text-lg font-extrabold text-emerald-950">
              ✓ Received — We Are Reviewing {website || 'Your Footprint'} Now
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-emerald-950/85">
              Our Atlantic Highlands / Delray Beach desk reviews live audit requests immediately during business hours (Mon–Fri 9–5 EST) and follows up at <strong>{email}</strong> for your preferred window (<strong>{callWindow}</strong>).
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {CALENDAR_BOOKING_URL ? (
              <a
                href={CALENDAR_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="lh-btn-primary w-full sm:w-auto"
              >
                Lock Your Exact 15-Min Slot Now ↗
              </a>
            ) : (
              <a href="tel:7327574841" className="lh-btn-primary w-full sm:w-auto">
                Call (732) 757-4841 to Jump the Line
              </a>
            )}
            <Link href="/demos/ai-voice" className="lh-btn-outline w-full sm:w-auto">
              Test Live AI Voice Demos While You Wait →
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-5">
          <div className="hidden" aria-hidden="true">
            <label htmlFor="companyFax">Fax</label>
            <input
              id="companyFax"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={companyFax}
              onChange={(e) => setCompanyFax(e.target.value)}
            />
          </div>

          {step === 1 ? (
            <>
              <fieldset>
                <legend className="mb-2 block text-sm font-bold text-[#071a2f]">
                  1. Pick your primary focus
                </legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {PLAN_OPTIONS.map((opt, idx) => {
                    const active = plan === opt.value
                    const isLastOdd =
                      idx === PLAN_OPTIONS.length - 1 && PLAN_OPTIONS.length % 2 === 1
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => setPlan(opt.value)}
                        aria-pressed={active}
                        className={
                          'min-h-[46px] rounded-lg border px-3.5 py-2.5 text-left text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa] ' +
                          (isLastOdd ? 'sm:col-span-2 ' : '') +
                          (active
                            ? 'border-[#071a2f] bg-[#071a2f] text-white'
                            : 'border-[#071a2f]/20 bg-[#faf8f4] text-[#071a2f] hover:border-[#0504aa]')
                        }
                      >
                        {opt.shortLabel}
                      </button>
                    )
                  })}
                </div>
              </fieldset>

              <div>
                <label htmlFor="formWebsite" className="mb-1.5 block text-sm font-bold text-[#071a2f]">
                  2. Website URL (Optional — lets us run live telemetry before calling)
                </label>
                <input
                  type="url"
                  inputMode="url"
                  autoComplete="url"
                  id="formWebsite"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className={inputClass}
                  placeholder="https://yourbusiness.com"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="formIndustry" className="mb-1.5 block text-sm font-bold text-[#071a2f]">
                    3. Service Industry
                  </label>
                  <select
                    id="formIndustry"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className={inputClass}
                  >
                    <option value="Home Trades (Roofing, HVAC, Plumbing, Electrical)">Home Trades &amp; Restoration</option>
                    <option value="Remodeling, Impact Windows & Pools">Remodeling, Impact Glass &amp; Pools</option>
                    <option value="Dental, Med-Spa, Medical & Vet">Dental, Med-Spa, Medical &amp; Vet</option>
                    <option value="Senior Care & Home Healthcare">Senior Care &amp; Home Healthcare</option>
                    <option value="Law Firm, CPA & Insurance">Law Firm, CPA &amp; Insurance</option>
                    <option value="Marine, Auto, Commercial & Hospitality">Marine, Auto, Commercial &amp; Venues</option>
                    <option value="Other Service Business">Other Service Business</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="formTown" className="mb-1.5 block text-sm font-bold text-[#071a2f]">
                    4. Target Town / Zip (Optional)
                  </label>
                  <input
                    type="text"
                    autoComplete="address-level2"
                    id="formTown"
                    value={town}
                    onChange={(e) => setTown(e.target.value)}
                    className={inputClass}
                    placeholder="Red Bank, NJ or Delray Beach, FL"
                  />
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="lh-btn-primary w-full"
                >
                  Continue to Step 2 →
                </button>
                <p className="text-center font-mono text-xs text-[#33485c]">
                  Zero hard-sell pitches · Month-to-month, zero lock-in · 100% asset ownership
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#071a2f]/12 bg-[#faf8f4] px-3.5 py-2.5 text-xs">
                <span className="font-semibold text-[#071a2f]">
                  Focus: <strong className="text-[#0504aa]">{plan}</strong>
                  {website ? ` · ${website}` : ''}
                </span>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="min-h-[36px] font-bold text-[#0504aa] underline hover:text-[#c24e10] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
                >
                  Edit Step 1
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="formName" className="mb-1.5 block text-sm font-bold text-[#071a2f]">
                    Full Name <span className="text-red-700" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="text"
                    autoComplete="name"
                    id="formName"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value)
                      if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: undefined }))
                    }}
                    aria-invalid={Boolean(fieldErrors.name)}
                    className={inputClass}
                    placeholder="Jane Smith"
                    required
                  />
                  {fieldErrors.name && <p className="mt-1 text-xs font-semibold text-red-700">{fieldErrors.name}</p>}
                </div>

                <div>
                  <label htmlFor="formEmail" className="mb-1.5 block text-sm font-bold text-[#071a2f]">
                    Work Email <span className="text-red-700" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    id="formEmail"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: undefined }))
                    }}
                    aria-invalid={Boolean(fieldErrors.email)}
                    className={inputClass}
                    placeholder="jane@yourcompany.com"
                    required
                  />
                  {fieldErrors.email && <p className="mt-1 text-xs font-semibold text-red-700">{fieldErrors.email}</p>}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="formPhone" className="mb-1.5 block text-sm font-bold text-[#071a2f]">
                    Phone Number (For 15-Min Walkthrough)
                  </label>
                  <input
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    id="formPhone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={inputClass}
                    placeholder="(732) 555-0199"
                  />
                </div>

                <div>
                  <label htmlFor="formCallWindow" className="mb-1.5 block text-sm font-bold text-[#071a2f]">
                    Preferred Call Window (EST)
                  </label>
                  <select
                    id="formCallWindow"
                    value={callWindow}
                    onChange={(e) => setCallWindow(e.target.value)}
                    className={inputClass}
                  >
                    <option value="Next Business Day • Morning (9 AM – 12 PM EST)">Morning (9 AM – 12 PM EST)</option>
                    <option value="Next Business Day • Midday (12 PM – 2:30 PM EST)">Midday (12 PM – 2:30 PM EST)</option>
                    <option value="Next Business Day • Afternoon (2:30 PM – 5 PM EST)">Afternoon (2:30 PM – 5 PM EST)</option>
                    <option value="This Week • Text Me First">Flexible (Text Me First)</option>
                    <option value="Email Written Audit Only">Email Written Audit Only</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="formMessage" className="mb-1.5 block text-sm font-bold text-[#071a2f]">
                  Optional Notes (Leave blank if you just want the live audit)
                </label>
                <textarea
                  id="formMessage"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={2}
                  className="w-full resize-none rounded-lg border border-[#071a2f]/25 bg-white px-3.5 py-2.5 text-base text-[#071a2f] placeholder:text-[#4a6075] focus:border-[#0504aa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
                  placeholder="Optional: current agency spend, missed calls, or target towns"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="smsConsent"
                  className="flex min-h-[44px] cursor-pointer items-start gap-3 rounded-lg py-1 text-xs leading-relaxed text-[#33485c]"
                >
                  <input
                    id="smsConsent"
                    type="checkbox"
                    checked={smsConsent}
                    onChange={(e) => setSmsConsent(e.target.checked)}
                    className="mt-0.5 size-5 shrink-0 cursor-pointer rounded border-[#071a2f]/30 accent-[#0504aa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
                  />
                  <span>
                    I consent to receive conversational SMS updates and appointment reminders regarding my audit request from Lion Heart Advertising. Msg frequency varies. Msg &amp; data rates may apply. Reply STOP to opt out or HELP for help.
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

              {errorMsg && (
                <p
                  role="alert"
                  aria-live="polite"
                  className="rounded-lg border border-red-300 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-800"
                >
                  {errorMsg}
                </p>
              )}

              <div className="space-y-2.5">
                <button
                  type="submit"
                  disabled={submitting}
                  className="lh-btn-primary w-full disabled:opacity-60"
                >
                  {submitting ? 'Sending Audit Request...' : 'Get My Free Audit & Blueprint\u00A0↗'}
                </button>
                <p className="text-center font-mono text-xs text-[#33485c]">
                  15-minute actionable breakdown · No credit card · Zero long-term contracts
                </p>
              </div>
            </>
          )}
        </form>
      )}
    </div>
  )
}
