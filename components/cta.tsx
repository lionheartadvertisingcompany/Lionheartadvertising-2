import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

export function CTA() {
  return (
    <section id="contact" className="border-b border-border/60">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-32">
        <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-card px-6 py-16 text-center sm:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-32 mx-auto h-64 w-64 rounded-full bg-primary/20 blur-3xl"
          />
          <div className="relative">
            <p className="font-mono text-xs uppercase tracking-widest text-secondary font-bold">
              Ready when you are
            </p>
            <h2 className="mx-auto mt-5 max-w-2xl text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Stop renting busywork. Own a foundation that pays you back.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Book a strategy call and we’ll show you exactly what AI can
              automate, what you’re overpaying for, and where to reinvest.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-base font-semibold text-accent-foreground shadow-lg transition-transform hover:scale-[1.02] hover:opacity-95"
              >
                Book a Strategy Call
                <ArrowUpRight className="size-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-7 py-3.5 text-base font-medium text-foreground transition-colors hover:bg-muted"
              >
                Explore our services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
