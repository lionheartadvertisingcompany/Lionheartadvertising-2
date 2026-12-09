import type { Metadata } from 'next'
import Link from 'next/link'
import { buildPageMetadata, SITE_URL } from '@/lib/seo'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = buildPageMetadata({
  path: '/privacy-policy',
  title: 'Privacy Policy & SMS Disclosures | Lion Heart Advertising',
  description:
    'Read Lion Heart Advertising’s Privacy Policy covering website analytics, contact forms, A2P 10DLC SMS opt-in/STOP rules, and client data security.',
})

export default function PrivacyPolicyPage() {
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: `${SITE_URL}/privacy-policy` },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <SiteHeader />
      <main className="min-h-screen bg-background pt-16 pb-20 text-foreground lg:pt-24">
        <section className="border-b border-[#8c742b]/30 bg-gradient-to-br from-[#0b132b] via-[#0b3655] to-[#0504aa] py-16 text-white">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#dd9933]">
              TRUST &amp; DATA PROTECTION
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Privacy Policy &amp; SMS Disclosures
            </h1>
            <p className="mt-4 text-base text-white/85">
              Effective Date: December 9, 2026 • Lion Heart Advertising (Atlantic Highlands, NJ &amp; Delray Beach, FL)
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <article className="lh-prose">
              <h2>1. Who We Are &amp; What This Policy Covers</h2>
              <p>
                Lion Heart Advertising (&ldquo;Lion Heart,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;), headquartered at 66 West Washington Ave, Atlantic Highlands, NJ 07716 with offices in Delray Beach, FL (2235 Spring Harbor Drive) and Newark, NJ (86 Bloomfield Ave), respects your privacy and handles personal and business data with strict transparency. This Privacy Policy explains how we collect, use, protect, and store information when you visit <strong>lionheartadvertising.com</strong>, submit a consultation request, run our AI Visibility Scanner, or communicate with us by phone or SMS.
              </p>

              <h2>2. Information We Collect</h2>
              <p>We only collect information necessary to respond to your inquiry, audit your digital visibility, and deliver contracted marketing services:</p>
              <ul>
                <li>
                  <strong>Contact &amp; Consultation Details:</strong> Your name, business name, email address, phone number, website URL, target town or zip code, and project goals submitted voluntarily through our forms or phone calls.
                </li>
                <li>
                  <strong>Technical &amp; Analytics Data:</strong> Standard, aggregated website performance telemetry (such as page views, device type, browser family, and referring URL) used strictly to keep our site fast, secure, and helpful.
                </li>
                <li>
                  <strong>Inbound Call &amp; Missed-Call SMS Logs:</strong> When you call (732) 757-4841 or interact with our after-hours AI Voice Receptionist or missed-call SMS text-back, we record call timestamps, caller inquiry notes, and scheduling preferences solely to fulfill your request.
                </li>
              </ul>

              <h2>3. How We Use Your Information (Zero Data Selling)</h2>
              <p>
                We never sell, rent, or trade your personal contact details, phone numbers, or business leads to third-party lead brokers or marketing lists. Information collected through our website or phone systems is used exclusively to:
              </p>
              <ul>
                <li>Prepare and deliver requested SEO, AEO, GEO, AIO, and Google Business Profile audits.</li>
                <li>Schedule strategy consultations and communicate regarding active client projects.</li>
                <li>Send requested missed-call follow-ups, appointment confirmations, or service updates via SMS or email.</li>
                <li>Maintain website security, prevent spam abuse, and satisfy legal obligations.</li>
              </ul>

              <h2>4. SMS / Text Messaging &amp; A2P 10DLC Compliance</h2>
              <p>
                If you provide your phone number via our website forms or call a Lion Heart Advertising phone line and request follow-up or missed-call rescue text assistance, you may receive conversational SMS messages related directly to your inquiry or scheduled appointment. Message frequency varies based on your conversation. Message and data rates may apply.
              </p>
              <p>
                <strong>Opt-Out &amp; Help Rights:</strong> You may opt out of SMS messages at any time by replying <strong>STOP</strong>. For help, reply <strong>HELP</strong> or call <a href="tel:7327574841">(732) 757-4841</a>. Mobile opt-in data and SMS consent will <strong>never</strong> be shared with third parties or affiliates for marketing or promotional purposes.
              </p>

              <h2>5. Cookies, Security &amp; Data Retention</h2>
              <p>
                Our website is served exclusively over HTTPS with strict transport security headers. We retain inquiry records only as long as needed to support active business relationships or comply with applicable New Jersey, Florida, and federal record-keeping laws. You may request access to, correction of, or deletion of your contact information at any time by reaching out through our <Link href="/contact">Contact page</Link> or calling <a href="tel:7327574841">(732) 757-4841</a>.
              </p>

              <h2>6. New Jersey &amp; Florida Consumer Privacy Rights</h2>
              <p>
                Residents of New Jersey (including the New Jersey Data Privacy Act) and Florida may request a summary of the personal contact data we maintain about their inquiry, ask us to correct inaccurate contact details, or request permanent deletion of their inquiry record from our communications inbox and scheduling logs. We verify identity via the phone number or business email address originally used to contact us and honor verified requests promptly at no cost.
              </p>

              <h2>7. Third-Party Services &amp; External Links</h2>
              <p>
                Our DIY Outsourcing Guides and blog articles occasionally reference external tools or independent freelance marketplaces (such as Google Search Console, Bing Webmaster Tools, Twilio, FreeCallerRegistry, or Legiit). Those external sites operate under their own independent privacy policies, and we encourage business owners to review their terms before sharing credentials or billing information.
              </p>

              <h2>8. Contact Our Privacy Officer</h2>
              <p>
                Questions about this Privacy Policy or how your information is handled? Contact Lion Heart Advertising directly at <strong>66 West Washington Ave, Atlantic Highlands, NJ 07716</strong> or call <a href="tel:7327574841">(732) 757-4841</a>. You may also review our <Link href="/terms">Terms of Service</Link>.
              </p>
            </article>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
