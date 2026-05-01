import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import { Hero }         from '@/components/sections/Hero'
import { TrustBar }     from '@/components/sections/TrustBar'
import { ServiceCards } from '@/components/sections/ServiceCards'
import { WhoWeHelp }    from '@/components/sections/WhoWeHelp'
import { ProcessSteps } from '@/components/sections/ProcessSteps'
import { CTABanner }    from '@/components/sections/CTABanner'
import { FAQSchema }    from '@/components/seo/FAQSchema'
import { HOME_FAQS }    from '@/lib/faqs'
import { BUSINESS }     from '@/lib/business'

const Testimonials  = dynamic(() => import('@/components/sections/Testimonials').then(m => ({ default: m.Testimonials })))
const FAQSection    = dynamic(() => import('@/components/sections/FAQSection').then(m => ({ default: m.FAQSection })))
const LocationsGrid = dynamic(() => import('@/components/sections/LocationsGrid').then(m => ({ default: m.LocationsGrid })))

export const metadata: Metadata = {
  title: 'Roofvue | Independent Roof Surveys & Condition Reports UK',
  description: 'Independent roof survey specialists for home buyers, landlords and property investors across the UK. Unbiased written reports within 48 hours. Book online or call 0333 567 5656.',
  alternates: { canonical: BUSINESS.url },
  openGraph: {
    title: 'Roofvue | Independent Roof Surveys UK',
    description: 'Independent roof surveys for home buyers, landlords and property investors. Written reports within 48 hours. Nationwide UK coverage.',
    url: BUSINESS.url,
  },
}

export default function HomePage() {
  return (
    <>
      <FAQSchema items={HOME_FAQS} />
      <Hero />
      <TrustBar />
      <ServiceCards />
      <WhoWeHelp />
      <ProcessSteps dark />
      <Testimonials />
      <FAQSection
        items={HOME_FAQS}
        heading="Common Questions About Roof Surveys"
        subheading="Everything you need to know before booking — answered plainly."
      />
      <LocationsGrid />
      <CTABanner />
    </>
  )
}
