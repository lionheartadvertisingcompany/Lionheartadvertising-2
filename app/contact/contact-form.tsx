'use client'

import { useState } from 'react'

export function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [town, setTown] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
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

          <div className="grid gap-4 sm:grid-cols-2">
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
          </div>

          <div>
            <label htmlFor="formTown" className="mb-1.5 block text-sm font-semibold text-foreground">
              Primary Town / Territory (e.g., Atlantic Highlands, Red Bank, Middletown, Delray Beach)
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
            <label htmlFor="formMessage" className="mb-1.5 block text-sm font-semibold text-foreground">
              Website URL &amp; Goals
            </label>
            <textarea
              id="formMessage"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              className="w-full resize-none rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
              placeholder="Share your website URL and what you want to fix first (Google Maps, ChatGPT visibility, missed calls, slow site, or cutting a bloated agency retainer)..."
              required
            />
          </div>

          <button
            type="submit"
            className="mt-4 w-full rounded-full bg-[#ec7834] py-3.5 text-sm font-bold text-white shadow transition-colors hover:bg-[#d4621f]"
          >
            Request My Free Local Audit &amp; Blueprint
          </button>
        </form>
      )}
    </div>
  )
}
