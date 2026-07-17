'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface FAQItem {
  question: string;
  answer: string;
}

interface FaqProps {
  faqs: FAQItem[]
}

export function ServiceFaq({ faqs }: FaqProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index)
  }

  return (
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
  )
}
