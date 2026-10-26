import { ArrowUpRight, Phone } from 'lucide-react'
import Link from 'next/link'

export function CTA() {
  return (
    <section id="contact" className="border-b border-[#0504aa]/15 bg-[#f4f4f4]">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-32">
        <div className="relative overflow-hidden rounded-3xl border-2 border-[#8c742b]/40 bg-gradient-to-br from-[#0b3655] via-[#0504aa] to-[#1c66a0] px-6 py-16 text-center text-white shadow-2xl sm:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-32 mx-auto h-64 w-64 rounded-full bg-[#ec7834]/30 blur-3xl"
          />
          <div className="relative">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#dd9933]">
              100% GUARANTEED ROI • ZERO LOCK-IN CONTRACTS
            </p>
            <h2 className="mx-auto mt-5 max-w-2xl text-balance text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              Stop renting busywork. Own an AI foundation that pays you back.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-lg leading-relaxed text-white/85">
              Book a strategy call with our Atlantic Highlands, NJ or Delray
              Beach, FL team and we&apos;ll show you exactly what AI can automate,
              what you&apos;re overpaying for, and how to dominate your market.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ec7834] px-7 py-4 text-base font-bold text-white shadow-lg transition-all hover:scale-[1.02] hover:bg-[#d4621f]"
              >
                Book a Strategy Call
                <ArrowUpRight className="size-4" />
              </Link>
              <a
                href="tel:7327574841"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-4 text-base font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
              >
                <Phone className="size-4 text-[#dd9933]" />
                Call (732) 757-4841
              </a>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#dd9933]/50 bg-[#0b3655]/60 px-6 py-4 text-base font-medium text-[#dd9933] transition-colors hover:bg-[#0b3655]"
              >
                Explore All Services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
