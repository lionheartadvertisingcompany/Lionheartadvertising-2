'use client'

import { useState } from 'react'
import Link from 'next/link'

export function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [town, setTown] = useState('')
  const [website, setWebsite] = useState('')
  const [plan, setPlan] = useState('AI Voice & Local Map Pack Rescue ($499/mo)')
  const [callWindow, setCallWindow] = useState('Next Business Day • Morning (9 AM – 12 PM EST)')
  const [message, setMessage] = useState('')
  const [smsConsent, setSmsConsent] = useState(false)
  const [companyFax, setCompanyFax] = useState('') // Honeypot
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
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
          plan,
          callWindow,
          message,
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
    <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
      <h3 className="mb-2 text-2xl font-bold tracking-tight text-[#0504aa]">
        Request a Straight-Talking Strategy Call
      </h3>
      <p className="mb-6 text-sm text-muted-foreground">
        No high-pressure closer scripts. Tell us your website, target town, and biggest lead bottleneck and we will come prepared with live data.
      </p>

      {submitted ? (
        <div className="rounded-xl border border-primary/20 bg-primary/10 p-6 text-center text-foreground">
          <h4 className="text-lg font-bold text-[#0504aa]">Thank You — Inquiry Received</h4>
          <p className="mt-2 text-sm text-muted-foreground">
            We will review your current Google Maps, AI search, and call capture footprint and respond within one business day. Need faster help? Call{' '}
            <a href="tel:7327574841" className="font-bold text-[#0504aa] underline">
              (732) 757-4841
            </a>
            .
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Anti-spam honeypot */}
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
              <label htmlFor="formName" className="mb-1.5 block text-sm font-semibold text-foreground">
                Full Name
              </label>
              <input
                type="text"
                id="formName"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                placeholder="Jane Smith"
                required
              />
            </div>

            <div>
              <label htmlFor="formEmail" className="mb-1.5 block text-sm font-semibold text-foreground">
                Email Address
              </label>
              <input
                type="email"
                id="formEmail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                placeholder="jane@yourcompany.com"
                required
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="formPhone" className="mb-1.5 block text-sm font-semibold text-foreground">
                Phone Number
              </label>
              <input
                type="tel"
                id="formPhone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                placeholder="(732) 555-0199"
              />
            </div>

            <div>
              <label htmlFor="formWebsite" className="mb-1.5 block text-sm font-semibold text-foreground">
                Website URL (Optional)
              </label>
              <input
                type="text"
                id="formWebsite"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                placeholder="https://yourbusiness.com"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="formTown" className="mb-1.5 block text-sm font-semibold text-foreground">
                Primary Town / Territory
              </label>
              <input
                type="text"
                id="formTown"
                value={town}
                onChange={(e) => setTown(e.target.value)}
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                placeholder="Atlantic Highlands, NJ 07716"
              />
            </div>

            <div>
              <label htmlFor="formPlan" className="mb-1.5 block text-sm font-semibold text-foreground">
                Primary Interest
              </label>
              <select
                id="formPlan"
                value={plan}
                onChange={(e) => setPlan(e.target.value)}
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
              >
                <option value="AI Voice & Local Map Pack Rescue ($499/mo)">
                  AI Voice &amp; Local Map Pack Rescue ($499/mo)
                </option>
                <option value="Autonomous SEO + AEO + GEO Engine ($995/mo)">
                  Autonomous SEO + AEO + GEO Engine ($995/mo)
                </option>
                <option value="14-Day Next.js + AEO Launch Sprint ($1,995 One-Time)">
                  14-Day Next.js + AEO Launch Sprint ($1,995 One-Time)
                </option>
                <option value="Enterprise Territory Dominance (Custom)">
                  Enterprise Territory Dominance (Custom)
                </option>
                <option value="Free 15-Minute SEO/AEO Strategy Audit">
                  Free 15-Minute SEO/AEO Strategy Audit
                </option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="formCallWindow" className="mb-1.5 block text-sm font-semibold text-foreground">
              Preferred 15-Minute Call Window (EST)
            </label>
            <select
              id="formCallWindow"
              value={callWindow}
              onChange={(e) => setCallWindow(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
            >
              <option value="Next Business Day • Morning (9 AM – 12 PM EST)">
                Next Business Day • Morning (9:00 AM – 12:00 PM EST)
              </option>
              <option value="Next Business Day • Midday (12 PM – 2:30 PM EST)">
                Next Business Day • Midday (12:00 PM – 2:30 PM EST)
              </option>
              <option value="Next Business Day • Afternoon (2:30 PM – 5 PM EST)">
                Next Business Day • Afternoon (2:30 PM – 5:00 PM EST)
              </option>
              <option value="This Week • Flexible (Text Me First)">
                This Week • Flexible (Text Me First to Confirm)
              </option>
              <option value="Email Written Audit Only (No Call Yet)">
                Email My Written Audit First (No Phone Call Yet)
              </option>
            </select>
          </div>

          <div>
            <label htmlFor="formMessage" className="mb-1.5 block text-sm font-semibold text-foreground">
              Project Details &amp; Goals
            </label>
            <textarea
              id="formMessage"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              className="w-full resize-none rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
              placeholder="Tell us what you want to fix first (Google Maps, ChatGPT visibility, missed calls, slow website, or replacing a $5k+/mo agency retainer)..."
              required
            />
          </div>

          <label className="flex items-start gap-2.5 text-xs leading-relaxed text-muted-foreground">
            <input
              type="checkbox"
              checked={smsConsent}
              onChange={(e) => setSmsConsent(e.target.checked)}
              className="mt-0.5 size-4 rounded border-border"
            />
            <span>
              I agree to receive conversational SMS follow-ups and appointment reminders from Lion Heart Advertising regarding my inquiry. Msg &amp; data rates may apply. Reply STOP to opt out. See our{' '}
              <Link href="/privacy-policy" className="text-[#0504aa] underline">
                Privacy Policy
              </Link>{' '}
              and{' '}
              <Link href="/terms" className="text-[#0504aa] underline">
                Terms
              </Link>
              .
            </span>
          </label>

          {errorMsg && (
            <p className="rounded-lg border border-red-300 bg-red-50 p-3 text-xs font-semibold text-red-700">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 w-full rounded-full bg-[#ec7834] py-3.5 text-sm font-bold text-white shadow transition-colors hover:bg-[#d4621f] disabled:opacity-60"
          >
            {submitting ? 'Sending Your Audit Request...' : 'Request My Free Local Audit & Blueprint ↗'}
          </button>
        </form>
      )}
    </div>
  )
}
