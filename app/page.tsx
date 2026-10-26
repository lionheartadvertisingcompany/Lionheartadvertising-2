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
import { CTA } from '@/components/cta'
import { SiteFooter } from '@/components/site-footer'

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
        <CTA />
      </main>
      <SiteFooter />
    </>
  )
}
