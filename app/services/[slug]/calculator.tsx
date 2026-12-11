'use client'

import { useState } from 'react'
import { AdBudgetCalculator } from '@/components/ad-budget-calculator'
import { MissedCallCalculator } from '@/components/missed-call-calculator'

interface CalculatorProps {
  slug: string
}

export function ServiceCalculator({ slug }: CalculatorProps) {
  // 1. digital-marketing: handled by multi-channel AdBudgetCalculator
  // 2. branding-design: Brand Checklist
  const [brandChecks, setBrandChecks] = useState([false, false, false, false, false])
  const brandLabels = [
    'We have a documented brand guideline document (Style Guide).',
    'Our typography rules (font weights, sizes) are uniform across all channels.',
    'Our color codes (HEX/RGB) are strictly enforced in both digital and print.',
    'We use a consistent, high-resolution logo version on all platforms.',
    'Our tone of voice and corporate copywriting guidelines are documented.',
  ]

  // 3. web-development: Speed Impact
  const [traffic, setTraffic] = useState(10000)
  const [targetConv, setTargetConv] = useState(3)
  const [loadTime, setLoadTime] = useState(5)

  // 4. public-relations: PR reach
  const [prLocal, setPrLocal] = useState(3)
  const [prNational, setPrNational] = useState(1)
  const [prPodcasts, setPrPodcasts] = useState(2)

  // 5. strategy-analytics: Funnel Valuation
  const [imps, setImps] = useState(50000)
  const [ctr, setCtr] = useState(2)
  const [conv, setConv] = useState(5)
  const [ltv, setLtv] = useState(1000)

  // 6. custom-app-development: SaaS Estimator
  const [appType, setAppType] = useState('saas')
  const [featAuth, setFeatAuth] = useState(true)
  const [featPay, setFeatPay] = useState(true)
  const [dbScale, setDbScale] = useState('medium')

  // 7. video-production: Video Planner
  const [videoType, setVideoType] = useState('explainer')
  const [videoScale, setVideoScale] = useState('studio')
  const [fmtVertical, setFmtVertical] = useState(false)

  // 8. content-creation: Content Repurposing
  const [assetInput, setAssetInput] = useState('blog')

  // 9. email-sms-retention: Database Reactivation Estimator
  const [dormantContacts, setDormantContacts] = useState(1200)
  const [reactivationJobVal, setReactivationJobVal] = useState(1800)

  // 10. reputation-review-management: Review Velocity Modeler
  const [monthlyCompletedJobs, setMonthlyCompletedJobs] = useState(40)
  const [currentReviews, setCurrentReviews] = useState(12)

  // Render correct calculator
  switch (slug) {
    case 'digital-marketing':
    case 'social-media-marketing':
    case 'bilingual-hispanic-marketing':
    case 'google-lsa-management': {
      return <AdBudgetCalculator />
    }

    case 'branding-design': {
      const checkedCount = brandChecks.filter(Boolean).length
      const score = Math.round((checkedCount / brandChecks.length) * 100)
      let advice = ''
      if (score === 100) {
        advice = 'Excellent! Your brand visual standards are highly structured and ready for scaling.'
      } else if (score >= 60) {
        advice = 'Solid foundation, but visual drift could be weakening your credibility. We recommend structuring style rules.'
      } else {
        advice = 'Your brand visuals are fragmented, which hurts trust. We recommend a core visual rebranding audit.'
      }
      return (
        <div className="rounded-2xl border border-border bg-card p-8 shadow-sm space-y-6">
          <h3 className="text-xl font-semibold tracking-tight text-foreground">Brand Consistency Audit</h3>
          <div className="space-y-3">
            {brandLabels.map((lbl, idx) => (
              <label key={idx} className="flex items-start gap-3 cursor-pointer text-sm text-muted-foreground select-none">
                <input
                  type="checkbox"
                  checked={brandChecks[idx]}
                  onChange={(e) => {
                    const next = [...brandChecks]
                    next[idx] = e.target.checked
                    setBrandChecks(next)
                  }}
                  className="mt-1 rounded border-border text-primary focus:ring-primary size-4"
                />
                <span>{lbl}</span>
              </label>
            ))}
          </div>
          <div className="border-t border-border/60 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <span className="block text-[0.7rem] font-mono uppercase tracking-widest text-muted-foreground">Consistency Score</span>
              <span className="text-3xl font-bold text-primary">{score}%</span>
            </div>
            <p className="text-sm text-muted-foreground text-center sm:text-left flex-1 max-w-md">
              {advice}
            </p>
          </div>
        </div>
      )
    }

    case 'web-development': {
      const excessTime = Math.max(0, loadTime - 1)
      const conversionLossPercent = Math.min(0.70, excessTime * 0.08)
      const targetConversions = traffic * (targetConv / 100)
      const actualConversions = targetConversions * (1 - conversionLossPercent)
      const lostConversionsYear = Math.round((targetConversions - actualConversions) * 12)
      const bounceIncrease = Math.round(excessTime * 15)
      const efficiency = Math.round((1 - conversionLossPercent) * 100)
      return (
        <div className="rounded-2xl border border-border bg-card p-8 shadow-sm space-y-6">
          <h3 className="text-xl font-semibold tracking-tight text-foreground">Site Speed Conversion Impact Calculator</h3>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">Monthly Traffic</label>
              <input
                type="number"
                value={traffic}
                onChange={(e) => setTraffic(Number(e.target.value))}
                className="h-12 w-full rounded-lg border border-border bg-background px-3.5 text-base text-foreground focus:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">Base Conv. Rate (%)</label>
              <input
                type="number"
                value={targetConv}
                onChange={(e) => setTargetConv(Number(e.target.value))}
                className="h-12 w-full rounded-lg border border-border bg-background px-3.5 text-base text-foreground focus:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">Load Time (seconds)</label>
              <input
                type="number"
                step="0.5"
                value={loadTime}
                onChange={(e) => setLoadTime(Number(e.target.value))}
                className="h-12 w-full rounded-lg border border-border bg-background px-3.5 text-base text-foreground focus:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
              />
            </div>
          </div>
          <div className="grid gap-4 grid-cols-3 border-t border-border/60 pt-6">
            <div className="text-center">
              <span className="block text-2xl font-bold text-primary">{lostConversionsYear}</span>
              <span className="text-[0.7rem] font-mono uppercase tracking-widest text-muted-foreground">Lost Conversions / Yr</span>
            </div>
            <div className="text-center">
              <span className="block text-2xl font-bold text-primary">+{bounceIncrease}%</span>
              <span className="text-[0.7rem] font-mono uppercase tracking-widest text-muted-foreground">Bounce Rate Increase</span>
            </div>
            <div className="text-center">
              <span className="block text-2xl font-bold text-primary">{efficiency}%</span>
              <span className="text-[0.7rem] font-mono uppercase tracking-widest text-muted-foreground">Funnel Efficiency</span>
            </div>
          </div>
        </div>
      )
    }

    case 'public-relations': {
      const totalReach = (prLocal * 25000) + (prNational * 500000) + (prPodcasts * 15000)
      let seoVal = 'Low'
      let daIncrease = '+0'
      if (prNational > 0) {
        seoVal = 'Exceptional'
        daIncrease = '+8 to +15'
      } else if (prLocal > 2 || prPodcasts > 1) {
        seoVal = 'High'
        daIncrease = '+4 to +7'
      } else if (prLocal > 0 || prPodcasts > 0) {
        seoVal = 'Moderate'
        daIncrease = '+1 to +3'
      }
      return (
        <div className="rounded-2xl border border-border bg-card p-8 shadow-sm space-y-6">
          <h3 className="text-xl font-semibold tracking-tight text-foreground">PR Exposure & Authority Estimator</h3>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">Local Placements</label>
              <input
                type="number"
                value={prLocal}
                onChange={(e) => setPrLocal(Number(e.target.value))}
                className="h-12 w-full rounded-lg border border-border bg-background px-3.5 text-base text-foreground focus:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">National Syndicates</label>
              <input
                type="number"
                value={prNational}
                onChange={(e) => setPrNational(Number(e.target.value))}
                className="h-12 w-full rounded-lg border border-border bg-background px-3.5 text-base text-foreground focus:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">Podcast Bookings</label>
              <input
                type="number"
                value={prPodcasts}
                onChange={(e) => setPrPodcasts(Number(e.target.value))}
                className="h-12 w-full rounded-lg border border-border bg-background px-3.5 text-base text-foreground focus:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
              />
            </div>
          </div>
          <div className="grid gap-4 grid-cols-3 border-t border-border/60 pt-6">
            <div className="text-center">
              <span className="block text-2xl font-bold text-primary">{totalReach.toLocaleString()}</span>
              <span className="text-[0.7rem] font-mono uppercase tracking-widest text-muted-foreground">Estimated Reach</span>
            </div>
            <div className="text-center">
              <span className="block text-2xl font-bold text-primary">{seoVal}</span>
              <span className="text-[0.7rem] font-mono uppercase tracking-widest text-muted-foreground">SEO Link Value</span>
            </div>
            <div className="text-center">
              <span className="block text-2xl font-bold text-primary">{daIncrease}</span>
              <span className="text-[0.7rem] font-mono uppercase tracking-widest text-muted-foreground">Target Domain Authority</span>
            </div>
          </div>
        </div>
      )
    }

    case 'strategy-analytics': {
      const clicks = Math.round(imps * (ctr / 100))
      const leads = Math.round(clicks * (conv / 100))
      const clients = leads * 0.1
      const monthlyRevenue = Math.round(clients * ltv)
      return (
        <div className="rounded-2xl border border-border bg-card p-8 shadow-sm space-y-6">
          <h3 className="text-xl font-semibold tracking-tight text-foreground">B2B Funnel Value Calculator</h3>
          <div className="grid gap-4 sm:grid-cols-4">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">Impressions</label>
              <input
                type="number"
                value={imps}
                onChange={(e) => setImps(Number(e.target.value))}
                className="h-12 w-full rounded-lg border border-border bg-background px-3.5 text-base text-foreground focus:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">CTR (%)</label>
              <input
                type="number"
                step="0.1"
                value={ctr}
                onChange={(e) => setCtr(Number(e.target.value))}
                className="h-12 w-full rounded-lg border border-border bg-background px-3.5 text-base text-foreground focus:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">Conv. (%)</label>
              <input
                type="number"
                step="0.1"
                value={conv}
                onChange={(e) => setConv(Number(e.target.value))}
                className="h-12 w-full rounded-lg border border-border bg-background px-3.5 text-base text-foreground focus:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">Client LTV ($)</label>
              <input
                type="number"
                value={ltv}
                onChange={(e) => setLtv(Number(e.target.value))}
                className="h-12 w-full rounded-lg border border-border bg-background px-3.5 text-base text-foreground focus:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
              />
            </div>
          </div>
          <div className="grid gap-4 grid-cols-3 border-t border-border/60 pt-6">
            <div className="text-center">
              <span className="block text-2xl font-bold text-primary">{clicks.toLocaleString()}</span>
              <span className="text-[0.7rem] font-mono uppercase tracking-widest text-muted-foreground">Clicks</span>
            </div>
            <div className="text-center">
              <span className="block text-2xl font-bold text-primary">{leads.toLocaleString()}</span>
              <span className="text-[0.7rem] font-mono uppercase tracking-widest text-muted-foreground">Qualified Leads</span>
            </div>
            <div className="text-center">
              <span className="block text-2xl font-bold text-primary">${monthlyRevenue.toLocaleString()}</span>
              <span className="text-[0.7rem] font-mono uppercase tracking-widest text-muted-foreground">Proj. Mo. Revenue</span>
            </div>
          </div>
        </div>
      )
    }

    case 'custom-app-development': {
      let baseWeeks = 0
      let baseBudget = 0
      let tech = 'React / Node'
      if (appType === 'chatbot') {
        baseWeeks = 4
        baseBudget = 5000
        tech = 'Python / NLP / GPT API'
      } else if (appType === 'saas') {
        baseWeeks = 12
        baseBudget = 25000
        tech = 'Next.js / Node / PostgreSQL'
      } else if (appType === 'mobile') {
        baseWeeks = 16
        baseBudget = 35000
        tech = 'React Native / Node / PostgreSQL'
      }
      if (featAuth) {
        baseWeeks += 1
        baseBudget += 1500
      }
      if (featPay) {
        baseWeeks += 2
        baseBudget += 3000
      }
      if (dbScale === 'medium') {
        baseWeeks += 2
        baseBudget += 4000
      } else if (dbScale === 'large') {
        baseWeeks += 4
        baseBudget += 8000
      }
      return (
        <div className="rounded-2xl border border-border bg-card p-8 shadow-sm space-y-6">
          <h3 className="text-xl font-semibold tracking-tight text-foreground">SaaS & Application Estimator</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">Application Type</label>
              <select
                value={appType}
                onChange={(e) => setAppType(e.target.value)}
                className="h-12 w-full rounded-lg border border-border bg-background px-3.5 text-base text-foreground focus:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
              >
                <option value="chatbot">AI Chatbot Integration</option>
                <option value="saas">Custom B2B SaaS Platform</option>
                <option value="mobile">Native iOS & Android App</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">Database Scale</label>
              <select
                value={dbScale}
                onChange={(e) => setDbScale(e.target.value)}
                className="h-12 w-full rounded-lg border border-border bg-background px-3.5 text-base text-foreground focus:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
              >
                <option value="small">Small (&lt;10k users)</option>
                <option value="medium">Medium (&lt;100k users)</option>
                <option value="large">Large (Enterprise scale)</option>
              </select>
            </div>
          </div>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-sm text-muted-foreground select-none cursor-pointer">
              <input
                type="checkbox"
                checked={featAuth}
                onChange={(e) => setFeatAuth(e.target.checked)}
                className="rounded border-border text-primary focus:ring-primary size-4"
              />
              <span>User Auth & Profiles</span>
            </label>
            <label className="flex items-center gap-2 text-sm text-muted-foreground select-none cursor-pointer">
              <input
                type="checkbox"
                checked={featPay}
                onChange={(e) => setFeatPay(e.target.checked)}
                className="rounded border-border text-primary focus:ring-primary size-4"
              />
              <span>Stripe Payment Integration</span>
            </label>
          </div>
          <div className="grid gap-4 grid-cols-3 border-t border-border/60 pt-6">
            <div className="text-center">
              <span className="block text-2xl font-bold text-primary">{baseWeeks} weeks</span>
              <span className="text-[0.7rem] font-mono uppercase tracking-widest text-muted-foreground">Est. Timeline</span>
            </div>
            <div className="text-center">
              <span className="block text-2xl font-bold text-primary">${baseBudget.toLocaleString()}</span>
              <span className="text-[0.7rem] font-mono uppercase tracking-widest text-muted-foreground">Est. Budget</span>
            </div>
            <div className="text-center">
              <span className="block text-[0.95rem] font-bold text-foreground truncate mt-1">{tech}</span>
              <span className="text-[0.7rem] font-mono uppercase tracking-widest text-muted-foreground">Tech Stack</span>
            </div>
          </div>
        </div>
      )
    }

    case 'video-production': {
      let baseWeeks = 0
      let baseCost = 0
      if (videoType === 'ad') {
        baseWeeks = 3
        baseCost = 3000
      } else if (videoType === 'explainer') {
        baseWeeks = 5
        baseCost = 5000
      } else if (videoType === 'corporate') {
        baseWeeks = 6
        baseCost = 8000
      }
      if (videoScale === 'onlocation') {
        baseCost += 2500
        baseWeeks += 1
      }
      return (
        <div className="rounded-2xl border border-border bg-card p-8 shadow-sm space-y-6">
          <h3 className="text-xl font-semibold tracking-tight text-foreground">Video Production Project Planner</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">Video Format Type</label>
              <select
                value={videoType}
                onChange={(e) => setVideoType(e.target.value)}
                className="h-12 w-full rounded-lg border border-border bg-background px-3.5 text-base text-foreground focus:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
              >
                <option value="ad">Short Social Commercial Ad</option>
                <option value="explainer">Animated Explainer Video</option>
                <option value="corporate">Corporate Brand Profile Video</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">Production Scale</label>
              <select
                value={videoScale}
                onChange={(e) => setVideoScale(e.target.value)}
                className="h-12 w-full rounded-lg border border-border bg-background px-3.5 text-base text-foreground focus:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
              >
                <option value="studio">Fully Digitally Produced</option>
                <option value="onlocation">On-Location Shoot Needed</option>
              </select>
            </div>
          </div>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 text-sm text-muted-foreground select-none cursor-pointer">
              <input
                type="checkbox"
                checked={fmtVertical}
                onChange={(e) => setFmtVertical(e.target.checked)}
                className="rounded border-border text-primary focus:ring-primary size-4"
              />
              <span>Generate Additional Vertical Cut (TikTok/Reels/Shorts)</span>
            </label>
          </div>
          <div className="grid gap-4 grid-cols-2 border-t border-border/60 pt-6">
            <div className="text-center">
              <span className="block text-2xl font-bold text-primary">{baseWeeks} weeks</span>
              <span className="text-[0.7rem] font-mono uppercase tracking-widest text-muted-foreground">Production Timeline</span>
            </div>
            <div className="text-center">
              <span className="block text-2xl font-bold text-primary">${baseCost.toLocaleString()}</span>
              <span className="text-[0.7rem] font-mono uppercase tracking-widest text-muted-foreground">Estimated Cost</span>
            </div>
          </div>
        </div>
      )
    }

    case 'content-creation': {
      let social = 0
      let linkedIn = 0
      let emails = 0
      let scripts = 0
      if (assetInput === 'blog') {
        social = 5
        linkedIn = 2
        emails = 1
        scripts = 1
      } else if (assetInput === 'casestudy') {
        social = 4
        linkedIn = 3
        emails = 1
        scripts = 2
      } else if (assetInput === 'ebook') {
        social = 10
        linkedIn = 5
        emails = 3
        scripts = 4
      }
      return (
        <div className="rounded-2xl border border-border bg-card p-8 shadow-sm space-y-6">
          <h3 className="text-xl font-semibold tracking-tight text-foreground">Content Repurposing Output Visualizer</h3>
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">Original Core Asset</label>
            <select
              value={assetInput}
              onChange={(e) => setAssetInput(e.target.value)}
              className="h-12 w-full rounded-lg border border-border bg-background px-3.5 text-base text-foreground focus:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
            >
              <option value="blog">Single Long-Form Blog Post</option>
              <option value="casestudy">Client Case Study Document</option>
              <option value="ebook">Complete Authority Ebook</option>
            </select>
          </div>
          <div className="grid gap-4 grid-cols-4 border-t border-border/60 pt-6">
            <div className="text-center">
              <span className="block text-2xl font-bold text-primary">+{social}</span>
              <span className="text-[0.7rem] font-mono uppercase tracking-widest text-muted-foreground">Social Posts</span>
            </div>
            <div className="text-center">
              <span className="block text-2xl font-bold text-primary">+{linkedIn}</span>
              <span className="text-[0.7rem] font-mono uppercase tracking-widest text-muted-foreground">LinkedIn Articles</span>
            </div>
            <div className="text-center">
              <span className="block text-2xl font-bold text-primary">+{emails}</span>
              <span className="text-[0.7rem] font-mono uppercase tracking-widest text-muted-foreground">Newsletter Emails</span>
            </div>
            <div className="text-center">
              <span className="block text-2xl font-bold text-primary">+{scripts}</span>
              <span className="text-[0.7rem] font-mono uppercase tracking-widest text-muted-foreground">Video Scripts</span>
            </div>
          </div>
        </div>
      )
    }

    case 'email-sms-retention': {
      const revivedReplies = Math.round(dormantContacts * 0.08)
      const bookedJobs = Math.max(1, Math.round(revivedReplies * 0.25))
      const recoveredRev = bookedJobs * reactivationJobVal
      return (
        <div className="rounded-2xl border border-border bg-card p-8 shadow-sm space-y-6">
          <h3 className="text-xl font-semibold tracking-tight text-foreground">
            Dormant Database Reactivation Revenue Estimator
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                Past Quotes / Dormant Contacts in CRM
              </label>
              <input
                type="number"
                min={100}
                value={dormantContacts}
                onChange={(e) => setDormantContacts(Number(e.target.value))}
                className="h-12 w-full rounded-lg border border-border bg-background px-3.5 text-base text-foreground focus:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                Average Repeat / Reactivated Job Value ($)
              </label>
              <input
                type="number"
                min={100}
                value={reactivationJobVal}
                onChange={(e) => setReactivationJobVal(Number(e.target.value))}
                className="h-12 w-full rounded-lg border border-border bg-background px-3.5 text-base text-foreground focus:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
              />
            </div>
          </div>
          <div className="grid gap-4 grid-cols-3 border-t border-border/60 pt-6">
            <div className="text-center">
              <span className="block text-2xl font-bold text-primary">{revivedReplies}</span>
              <span className="text-[0.7rem] font-mono uppercase tracking-widest text-muted-foreground">
                Est. Warm Replies
              </span>
            </div>
            <div className="text-center">
              <span className="block text-2xl font-bold text-primary">{bookedJobs}</span>
              <span className="text-[0.7rem] font-mono uppercase tracking-widest text-muted-foreground">
                Est. Booked Jobs
              </span>
            </div>
            <div className="text-center">
              <span className="block text-2xl font-bold text-primary">
                ${recoveredRev.toLocaleString()}
              </span>
              <span className="text-[0.7rem] font-mono uppercase tracking-widest text-muted-foreground">
                Recovered Pipeline
              </span>
            </div>
          </div>
        </div>
      )
    }

    case 'reputation-review-management': {
      const monthlyNewReviews = Math.max(1, Math.round(monthlyCompletedJobs * 0.28))
      const projectedSixMonth = currentReviews + monthlyNewReviews * 6
      return (
        <div className="rounded-2xl border border-border bg-card p-8 shadow-sm space-y-6">
          <h3 className="text-xl font-semibold tracking-tight text-foreground">
            6-Month Google Review Velocity Modeler
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                Completed Jobs / Patients Per Month
              </label>
              <input
                type="number"
                min={5}
                value={monthlyCompletedJobs}
                onChange={(e) => setMonthlyCompletedJobs(Number(e.target.value))}
                className="h-12 w-full rounded-lg border border-border bg-background px-3.5 text-base text-foreground focus:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                Current Google Review Count
              </label>
              <input
                type="number"
                min={0}
                value={currentReviews}
                onChange={(e) => setCurrentReviews(Number(e.target.value))}
                className="h-12 w-full rounded-lg border border-border bg-background px-3.5 text-base text-foreground focus:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
              />
            </div>
          </div>
          <div className="grid gap-4 grid-cols-3 border-t border-border/60 pt-6">
            <div className="text-center">
              <span className="block text-2xl font-bold text-primary">+{monthlyNewReviews}/mo</span>
              <span className="text-[0.7rem] font-mono uppercase tracking-widest text-muted-foreground">
                Est. New 5★ Reviews
              </span>
            </div>
            <div className="text-center">
              <span className="block text-2xl font-bold text-primary">{projectedSixMonth}</span>
              <span className="text-[0.7rem] font-mono uppercase tracking-widest text-muted-foreground">
                Total in 6 Months
              </span>
            </div>
            <div className="text-center">
              <span className="block text-2xl font-bold text-primary">Top 3</span>
              <span className="text-[0.7rem] font-mono uppercase tracking-widest text-muted-foreground">
                Map Pack Velocity Target
              </span>
            </div>
          </div>
        </div>
      )
    }

    case 'ai-omnichannel-inbox':
    default:
      return <MissedCallCalculator />
  }
}
