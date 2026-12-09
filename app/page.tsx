import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { TrustBar } from '@/components/trust-bar'
import { AiAuditScanner } from '@/components/ai-audit-scanner'
import { CompetitorIntel } from '@/components/competitor-intel'
import { Shift } from '@/components/shift'
import { Engine } from '@/components/engine'
import { Economics } from '@/components/economics'
import { Process } from '@/components/process'
import { HumanTouch } from '@/components/human-touch'
import { MonmouthEditorial } from '@/components/monmouth-editorial'
import { CTA } from '@/components/cta'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  alternates: { canonical: 'https://lionheartadvertising.com' },
}

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <TrustBar />
        <AiAuditScanner />
        <CompetitorIntel />
        <Shift />
        <Engine />
        <Economics />
        <Process />
        <HumanTouch />
        <MonmouthEditorial />
        <CTA />
      </main>
      <SiteFooter />
    </>
  )
}
