'use client'

import { useState } from 'react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'How long does it take to see results from search engine optimization (SEO)?',
    answer: 'SEO is a long-term strategy. Generally, you can expect to see initial shifts in keyword indexings and localized map appearances within 3 to 6 months. Substantial authority increases, competitive keyword rankings, and high organic lead volumes typically require 6 to 12 months of consistent optimization and content creation.',
  },
  {
    question: 'What is the difference between SEO and SEM?',
    answer: 'SEO (Search Engine Optimization) focuses on earning organic, unpaid rankings on search engines through technical fixes, content, and building authority. SEM (Search Engine Marketing) is a paid strategy where you bid on keywords to show advertisements at the top of search result pages (e.g. Google Ads). SEO takes time but builds long-term equity; SEM delivers traffic instantly but stops when your ad budget runs out.',
  },
  {
    question: 'What is "Content-Based Lead Generation"?',
    answer: 'Instead of aggressively pitching your services to cold audiences, we create high-value, educational content (like guides, eBooks, whitepapers, or calculators) relevant to your target market\'s pain points. Visitors exchange their contact details (name, email, phone) to access this content, creating highly qualified leads who already view your business as an industry authority.',
  },
  {
    question: 'Why is custom web design critical for campaign ROI?',
    answer: 'You can run the best advertising campaigns in the world, but if they direct traffic to a slow, confusing, or unoptimized website, visitors will leave without converting. Custom web design allows us to audit user pathways, eliminate speed bottlenecks, and build tailored calls-to-action that maximize the percentage of visitors who become paying customers.',
  },
  {
    question: 'Do you manage campaigns for local service businesses?',
    answer: 'Yes, local service marketing is one of our primary specialties. We have built successful lead-generation campaigns for local roofing companies, restaurants, independent real estate agents, retail shopping centers, and medical practitioners across New Jersey and Florida.',
  },
  {
    question: 'How do you track the success of marketing campaigns?',
    answer: 'We believe in absolute transparency. We set up detailed analytics dashboards to track key metrics: keyword positioning, organic traffic volumes, conversion ratios, click-through rates (CTR), Cost per Lead (CPL), and total acquisition values. We evaluate these metrics weekly to adapt budgets and copy for optimal performance.',
  },
]

export default function QaPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index)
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
                FAQ &amp; AI Search Knowledgebase
              </span>
              <h1 className="mt-4 text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl text-white">
                Questions &amp; Answers
              </h1>
              <p className="mt-6 text-pretty text-lg leading-relaxed text-white/85">
                Have questions? We have answers. Learn about our AI-first marketing methodologies and 100% ROI guarantee.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Accordion Section */}
        <section className="py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="space-y-4">
              {faqs.map((faq, index) => {
                const isOpen = activeIndex === index
                return (
                  <div
                    key={index}
                    className="rounded-xl border border-border bg-card overflow-hidden transition-colors"
                  >
                    <button
                      onClick={() => toggleFaq(index)}
                      className="flex w-full items-center justify-between p-6 text-left font-medium text-foreground hover:bg-muted/30 focus:outline-none transition-colors"
                    >
                      <span className="text-lg leading-snug">{faq.question}</span>
                      <ChevronDown
                        className={`size-5 text-muted-foreground transition-transform duration-300 ${isOpen ? 'rotate-180 text-primary' : ''}`}
                      />
                    </button>
                    <div
                      className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[300px] border-t border-border/40' : 'max-h-0'}`}
                      style={{ overflow: 'hidden' }}
                    >
                      <p className="p-6 text-sm leading-relaxed text-muted-foreground bg-muted/10">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
