import type { Metadata } from 'next'
import { FAQSection }       from '@/components/sections/FAQSection'
import { CTABanner }        from '@/components/sections/CTABanner'
import { FAQSchema }        from '@/components/seo/FAQSchema'
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema'
import { GLOBAL_FAQS }      from '@/lib/faqs'
import { BUSINESS }         from '@/lib/business'

export const metadata: Metadata = {
  title: 'Roof Survey FAQ | Common Questions Answered | Roofvue',
  description: 'Answers to common questions about roof surveys, costs, what we check, and how Roofvue works. Find out everything you need to know before booking.',
  alternates: { canonical: `${BUSINESS.url}/faq` },
}

export default function FAQPage() {
  return (
    <>
      <FAQSchema items={GLOBAL_FAQS} />
      <BreadcrumbSchema crumbs={[{ name: 'Home', href: '/' }, { name: 'FAQ', href: '/faq' }]} />

      <section className="bg-hero-gradient py-16 border-b border-brand-border">
        <div className="container-xl max-w-2xl">
          <span className="section-label mb-5">FAQs</span>
          <h1 className="font-display text-4xl md:text-5xl font-extrabold text-brand-navy-dark mt-4 mb-4 text-balance">
            Roof Survey Questions — Answered
          </h1>
          <p className="text-brand-text2 text-lg">
            Everything you need to know about our independent roof surveys, how we work and what to expect from your report.
          </p>
        </div>
      </section>

      <FAQSection
        items={GLOBAL_FAQS}
        heading="All Your Questions"
        subheading="If your question is not answered here, call us — we are happy to help."
      />

      <CTABanner variant="light" heading="Still Have a Question?" body="Call us on 0333 567 5656 or use our contact form. We are happy to talk through your situation before you book." />
    </>
  )
}
