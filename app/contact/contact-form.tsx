'use client'

import { useState } from 'react'
import Link from 'next/link'

interface FieldErrors {
  name?: string
  email?: string
  message?: string
}

export function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [town, setTown] = useState('')
  const [website, setWebsite] = useState('')
  const [industry, setIndustry] = useState('Home Trades (Roofing, HVAC, Plumbing, Electrical)')
  const [plan, setPlan] = useState('AI Voice & Map Pack Rescue ($499/mo)')
  const [callWindow, setCallWindow] = useState('Next Business Day • Morning (9 AM – 12 PM EST)')
  const [message, setMessage] = useState('')
  const [smsConsent, setSmsConsent] = useState(false)
  const [companyFax, setCompanyFax] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs: FieldErrors = {}
    if (!name.trim()) errs.name = 'Please enter your full name.'
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = 'Please enter a valid work email address.'
    }
    if (!message.trim()) errs.message = 'Please share a brief note about your main goal or bottleneck.'

    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs)
      setErrorMsg('Please complete the highlighted required fields below.')
      return
    }

    setFieldErrors({})
    setSubmitting(true)
    setErrorMsg(null)

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          town,
          website,
          plan: `${plan} | ${industry}`,
          message: `${message}\n\nPreferred Call Window: ${callWindow}`,
          smsConsent,
          companyFax,
          source: 'contact-page',
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not send your message. Please call (732) 757-4841.')
      } else {
        setSubmitted(true)
      }
    } catch {
      setErrorMsg('Network error submitting form. Please call (732) 757-4841 directly.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="rounded-2xl border border-[#071a2f]/12 bg-white p-6 shadow-sm sm:p-8">
      <h3 className="mb-2 text-2xl font-extrabold tracking-tight text-[#071a2f]">
        Request a Straight-Talking Strategy Call
      </h3>
      <p className="mb-6 text-sm text-[#3f5368]">
        No high-pressure closer scripts. Share your website, target town, and main lead bottleneck so we show up prepared with live data. Fields marked <span className="font-bold text-red-600">*</span> are required.
      </p>

      {submitted ? (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl border border-emerald-300 bg-emerald-50 p-6 text-center text-[#071a2f]"
        >
          <h4 className="text-lg font-bold text-emerald-900">Thank You. Your Inquiry Is Received.</h4>
          <p className="mt-2 text-sm text-emerald-900/85">
            We will review your Google Maps, AI search, and call capture footprint and respond within one business day. Need immediate help? Call{' '}
            <a href="tel:7327574841" className="font-bold text-[#0504aa] underline">
              (732) 757-4841
            </a>
            .
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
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

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="formName" className="mb-1.5 block text-sm font-semibold text-[#071a2f]">
                Full Name <span className="text-red-600" aria-hidden="true">*</span>
              </label>
              <input
                type="text"
                id="formName"
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                  if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: undefined }))
                }}
                aria-invalid={Boolean(fieldErrors.name)}
                className="h-11 w-full rounded-lg border border-[#071a2f]/20 bg-white px-3.5 text-sm text-[#071a2f] focus:border-[#0504aa] focus:outline-none"
                placeholder="Jane Smith"
                required
              />
              {fieldErrors.name && <p className="mt-1 text-xs font-semibold text-red-600">{fieldErrors.name}</p>}
            </div>

            <div>
              <label htmlFor="formEmail" className="mb-1.5 block text-sm font-semibold text-[#071a2f]">
                Email Address <span className="text-red-600" aria-hidden="true">*</span>
              </label>
              <input
                type="email"
                id="formEmail"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: undefined }))
                }}
                aria-invalid={Boolean(fieldErrors.email)}
                className="h-11 w-full rounded-lg border border-[#071a2f]/20 bg-white px-3.5 text-sm text-[#071a2f] focus:border-[#0504aa] focus:outline-none"
                placeholder="jane@yourcompany.com"
                required
              />
              {fieldErrors.email && <p className="mt-1 text-xs font-semibold text-red-600">{fieldErrors.email}</p>}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="formPhone" className="mb-1.5 block text-sm font-semibold text-[#071a2f]">
                Phone Number (Optional)
              </label>
              <input
                type="tel"
                id="formPhone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="h-11 w-full rounded-lg border border-[#071a2f]/20 bg-white px-3.5 text-sm text-[#071a2f] focus:border-[#0504aa] focus:outline-none"
                placeholder="(732) 555-0199"
              />
            </div>

            <div>
              <label htmlFor="formWebsite" className="mb-1.5 block text-sm font-semibold text-[#071a2f]">
                Website URL (Optional)
              </label>
              <input
                type="text"
                id="formWebsite"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="h-11 w-full rounded-lg border border-[#071a2f]/20 bg-white px-3.5 text-sm text-[#071a2f] focus:border-[#0504aa] focus:outline-none"
                placeholder="https://yourbusiness.com"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="formTown" className="mb-1.5 block text-sm font-semibold text-[#071a2f]">
                Primary Town / Zip (Optional)
              </label>
              <input
                type="text"
                id="formTown"
                value={town}
                onChange={(e) => setTown(e.target.value)}
                className="h-11 w-full rounded-lg border border-[#071a2f]/20 bg-white px-3.5 text-sm text-[#071a2f] focus:border-[#0504aa] focus:outline-none"
                placeholder="Delray Beach, FL or Red Bank, NJ"
              />
            </div>

            <div>
              <label htmlFor="formPlan" className="mb-1.5 block text-sm font-semibold text-[#071a2f]">
                Primary Interest
              </label>
              <select
                id="formPlan"
                value={plan}
                onChange={(e) => setPlan(e.target.value)}
                className="h-11 w-full rounded-lg border border-[#071a2f]/20 bg-white px-3 text-sm text-[#071a2f] focus:border-[#0504aa] focus:outline-none"
              >
                <option value="AI Voice & Map Pack Rescue ($499/mo)">AI Voice &amp; Map Pack ($499/mo)</option>
                <option value="Autonomous SEO + AEO + GEO ($995/mo)">Autonomous SEO/AEO/GEO ($995/mo)</option>
                <option value="14-Day Next.js + AEO Sprint ($1,995)">14-Day Next.js Launch ($1,995)</option>
                <option value="Enterprise Territory Dominance">Enterprise Territory (Custom)</option>
                <option value="Free 15-Minute Strategy Audit">Free 15-Minute Strategy Audit</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="formIndustry" className="mb-1.5 block text-sm font-semibold text-[#071a2f]">
                Service Industry
              </label>
              <select
                id="formIndustry"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="h-11 w-full rounded-lg border border-[#071a2f]/20 bg-white px-3 text-sm text-[#071a2f] focus:border-[#0504aa] focus:outline-none"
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
              <label htmlFor="formCallWindow" className="mb-1.5 block text-sm font-semibold text-[#071a2f]">
                Preferred Call Window (EST)
              </label>
              <select
                id="formCallWindow"
                value={callWindow}
                onChange={(e) => setCallWindow(e.target.value)}
                className="h-11 w-full rounded-lg border border-[#071a2f]/20 bg-white px-3 text-sm text-[#071a2f] focus:border-[#0504aa] focus:outline-none"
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
            <label htmlFor="formMessage" className="mb-1.5 block text-sm font-semibold text-[#071a2f]">
              Project Details &amp; Goals <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <textarea
              id="formMessage"
              value={message}
              onChange={(e) => {
                setMessage(e.target.value)
                if (fieldErrors.message) setFieldErrors((p) => ({ ...p, message: undefined }))
              }}
              aria-invalid={Boolean(fieldErrors.message)}
              rows={4}
              className="w-full resize-none rounded-lg border border-[#071a2f]/20 bg-white px-3.5 py-2.5 text-sm text-[#071a2f] focus:border-[#0504aa] focus:outline-none"
              placeholder="What do you want to fix first? (Google Maps, missed calls, ChatGPT visibility, or slow site)"
              required
            />
            {fieldErrors.message && <p className="mt-1 text-xs font-semibold text-red-600">{fieldErrors.message}</p>}
          </div>

          <label
            htmlFor="smsConsent"
            className="flex min-h-[44px] cursor-pointer items-start gap-3 rounded-lg py-1 text-xs leading-relaxed text-[#3f5368]"
          >
            <input
              id="smsConsent"
              type="checkbox"
              checked={smsConsent}
              onChange={(e) => setSmsConsent(e.target.checked)}
              className="mt-0.5 size-5 shrink-0 cursor-pointer rounded border-[#071a2f]/30 accent-[#0504aa]"
            />
            <span>
              I consent to receive follow-up SMS updates regarding my audit request from Lion Heart Advertising. Reply STOP to opt out. See our{' '}
              <Link href="/privacy-policy" className="font-semibold text-[#0504aa] underline">
                Privacy Policy
              </Link>
              .
            </span>
          </label>

          {errorMsg && (
            <p
              role="alert"
              aria-live="polite"
              className="rounded-lg border border-red-300 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700"
            >
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="lh-btn-primary w-full disabled:opacity-60"
          >
            {submitting ? 'Sending Request...' : 'Request Free Audit & Blueprint\u00A0↗'}
          </button>
        </form>
      )}
    </div>
  )
}
