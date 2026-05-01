'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { FAQItem } from '@/lib/faqs'

interface Props {
  items: FAQItem[]
  heading?: string
  subheading?: string
}

export function FAQSection({
  items,
  heading = 'Frequently Asked Questions',
  subheading = 'Honest answers to the questions we hear most often.',
}: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="section-pad bg-white" aria-labelledby="faq-heading">
      <div className="container-xl">
        <div className="text-center mb-12">
          <span className="section-label mb-4">FAQs</span>
          <h2 id="faq-heading" className="font-display text-3xl md:text-4xl font-extrabold text-brand-navy-dark mt-4 mb-4">
            {heading}
          </h2>
          <p className="text-brand-text2 text-lg max-w-2xl mx-auto">{subheading}</p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {items.map((item, i) => {
            const isOpen = openIndex === i
            return (
              <div
                key={i}
                className={cn(
                  'rounded-2xl border transition-all duration-200',
                  isOpen ? 'border-brand-navy bg-brand-surface shadow-card-md' : 'border-brand-border bg-white'
                )}
              >
                <button
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span className={cn(
                    'font-display font-semibold text-base leading-snug',
                    isOpen ? 'text-brand-navy' : 'text-brand-text1'
                  )}>
                    {item.question}
                  </span>
                  <span className={cn(
                    'shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors',
                    isOpen ? 'bg-brand-navy text-white' : 'bg-brand-surface2 text-brand-text2'
                  )}>
                    {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6">
                    <p className="text-brand-text2 text-sm leading-relaxed">{item.answer}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
