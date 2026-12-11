import Link from 'next/link'

export function CTA() {
  return (
    <section id="contact" className="lh-section-navy">
      <div className="lh-wrap">
        <div className="max-w-3xl">
          <p className="lh-eyebrow-gold">
            MONTH-TO-MONTH · ZERO LOCK-IN · 100% CLIENT OWNERSHIP
          </p>
          <h2 className="lh-h2-light">
            Stop renting busywork. Own a search and phone engine that pays you back.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            Speak with our Atlantic Highlands, NJ or Delray Beach, FL team for 15 minutes. We&apos;ll walk through your live audit, show what you can fix yourself, and map what we can automate for you.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <Link href="/contact?plan=free-audit" className="lh-btn-primary w-full sm:w-auto">
              Book My Free 15-Min Strategy Call{'\u00A0'}→
            </Link>
            <a
              href="tel:7327574841"
              className="lh-text-link-light justify-center sm:justify-start"
            >
              Or call (732) 757-4841
            </a>
          </div>
          <p className="mt-3 font-mono text-xs text-white/78">
            Zero hard-sell pitches · Live in 5 business days · Keep 100% of your code &amp; domain
          </p>
        </div>
      </div>
    </section>
  )
}
