'use client'

import { useState } from 'react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { Phone, MapPin, Clock } from 'lucide-react'

export default function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate submission
    setSubmitted(true)
  }

  return (
    <>
      <SiteHeader />
      <main className="bg-background text-foreground min-h-screen pt-16 lg:pt-24 pb-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-[#8c742b]/30 bg-gradient-to-br from-[#0b132b] via-[#0b3655] to-[#0504aa] py-16 text-white lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto">
              <span className="font-mono text-xs uppercase tracking-widest text-[#dd9933] font-bold">
                100% Guaranteed ROI • Zero Lock-In Contracts
              </span>
              <h1 className="mt-4 text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl text-white">
                Start Your Campaign
              </h1>
              <p className="mt-6 text-pretty text-lg leading-relaxed text-white/85">
                Claim your custom AI &amp; AEO fix blueprint or speak directly with our Atlantic Highlands, NJ and Delray Beach, FL strategists.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Form & Details Section */}
        <section className="py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-12 lg:grid-cols-12 items-start">
              {/* Info Column */}
              <div className="lg:col-span-6 space-y-8">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-primary font-bold">
                    Direct Channels
                  </span>
                  <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                    How to Reach Us
                  </h2>
                  <p className="mt-4 text-muted-foreground leading-relaxed">
                    Our team is available Monday through Friday to discuss your search optimization, lead generation, and design needs. We typically respond to email inquiries within 24 hours.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary flex-shrink-0">
                      <Phone className="size-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-foreground">Phone Number</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        Direct: <a href="tel:7327574841" className="text-primary hover:underline">(732) 757-4841</a>
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary flex-shrink-0">
                      <MapPin className="size-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-foreground">New Jersey Headquarters</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        66 West Washington Ave,<br />Atlantic Highlands, N.J. 07716
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary flex-shrink-0">
                      <MapPin className="size-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-foreground">Florida Hub</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        2235 Spring Harbor Drive,<br />Delray Beach, FL 33445
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary flex-shrink-0">
                      <Clock className="size-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-foreground">Operating Hours</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        9:00 AM - 5:00 PM (Monday - Friday)
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form Column */}
              <div className="lg:col-span-6 rounded-2xl border border-border bg-card p-8 shadow-sm">
                <h3 className="text-2xl font-semibold tracking-tight text-foreground mb-6">
                  Request a Consultation
                </h3>
                {submitted ? (
                  <div className="rounded-xl bg-primary/10 border border-primary/20 p-6 text-center text-foreground">
                    <h4 className="text-lg font-bold">Thank You!</h4>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Your message has been sent successfully. We will get back to you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="formName" className="block text-sm font-medium text-foreground mb-1.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="formName"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        placeholder="John Doe"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="formEmail" className="block text-sm font-medium text-foreground mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="formEmail"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        placeholder="john@example.com"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="formPhone" className="block text-sm font-medium text-foreground mb-1.5">
                        Phone Number (Optional)
                      </label>
                      <input
                        type="tel"
                        id="formPhone"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        placeholder="(555) 555-5555"
                      />
                    </div>

                    <div>
                      <label htmlFor="formMessage" className="block text-sm font-medium text-foreground mb-1.5">
                        Project Details
                      </label>
                      <textarea
                        id="formMessage"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        rows={4}
                        className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none resize-none"
                        placeholder="Tell us about your business goals and marketing needs..."
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-lg bg-primary py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 mt-4"
                    >
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
