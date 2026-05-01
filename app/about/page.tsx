import type { Metadata } from 'next'
import Link from 'next/link'
import { Shield, FileText, MapPin, Users, CheckCircle2, Phone } from 'lucide-react'
import { CTABanner } from '@/components/sections/CTABanner'
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema'
import { BUSINESS } from '@/lib/business'

export const metadata: Metadata = {
  title: 'About Roofvue | Independent Roof Survey Specialists',
  description: 'Roofvue is a UK-wide independent roof survey company. We have no contractor ties and no repair business — just honest, professional roof assessments for buyers, landlords and homeowners.',
  alternates: { canonical: `${BUSINESS.url}/about` },
}

const STATS = [
  { value: '48hr',    label: 'Average report turnaround' },
  { value: '1,000+', label: 'Surveys completed' },
  { value: '100%',   label: 'Independent — no contractor links' },
  { value: 'UK-wide', label: 'Nationwide coverage' },
]

const VALUES = [
  {
    icon: Shield,
    title: 'True Independence',
    desc: 'We do not carry out roofing repairs. We have no commercial relationship with any roofing contractor. This is the only way to guarantee that our assessments are completely unbiased.',
  },
  {
    icon: FileText,
    title: 'Clarity Over Jargon',
    desc: 'Our reports are written for property owners and buyers, not for other surveyors. You should understand every word — and if you have questions, we are always available to talk it through.',
  },
  {
    icon: MapPin,
    title: 'Nationwide Reach',
    desc: 'With surveyors across the UK, we cover all major cities and their surrounding areas. A consistent standard of reporting wherever you are.',
  },
  {
    icon: Users,
    title: 'Client-First Approach',
    desc: 'Our job is to help you make a better-informed decision — whether that means buying with confidence, renegotiating a purchase price, or understanding your maintenance obligations as a landlord.',
  },
]

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema crumbs={[{ name: 'Home', href: '/' }, { name: 'About', href: '/about' }]} />

      {/* Hero */}
      <section className="bg-hero-gradient py-16 md:py-24 border-b border-brand-border">
        <div className="container-xl max-w-3xl">
          <span className="section-label mb-5">About Roofvue</span>
          <h1 className="font-display text-4xl md:text-5xl font-extrabold text-brand-navy-dark mt-4 mb-5 text-balance">
            Independent Roof Surveys. No Agenda. No Contractor Ties.
          </h1>
          <p className="text-brand-text2 text-lg leading-relaxed">
            Roofvue exists because of a straightforward problem: when a roofer tells you your roof needs work, you have no way of knowing whether you can trust them. We are not roofers. We survey, we report, and we leave — with no interest in what happens next other than your satisfaction with the information we have provided.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-brand-navy-dark py-12">
        <div className="container-xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map(s => (
              <div key={s.label} className="text-center">
                <p className="font-display font-extrabold text-3xl text-brand-amber mb-1">{s.value}</p>
                <p className="text-sm text-white/60">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our story */}
      <section className="section-pad bg-white">
        <div className="container-xl max-w-3xl">
          <span className="section-label mb-5">Our Story</span>
          <h2 className="font-display text-3xl font-extrabold text-brand-navy-dark mt-4 mb-6">
            Why Roofvue Exists
          </h2>
          <div className="prose-roofvue space-y-5 text-brand-text2 leading-relaxed">
            <p>
              The idea behind Roofvue is simple: independent roof surveys should be as accessible as any other professional property service. For too long, buyers and landlords have had to rely on assessments that come with a commercial bias — from roofers who also want to carry out the repairs, or from general surveyors who cannot give a roof the specialist attention it deserves.
            </p>
            <p>
              We set out to change that. Roofvue focuses exclusively on roof surveying. Our surveyors have the specific knowledge and equipment to assess every type of roof — pitched and flat, tiled, slated, felted or GRP — and to report on what they find in plain language.
            </p>
            <p>
              Our clients include first-time buyers who want peace of mind before they commit, experienced property investors who need accurate maintenance budgets, and landlords who understand that documented, independent inspections protect them as much as their tenants.
            </p>
            <p>
              We cover the full UK. Our standard is consistent. Our independence is absolute.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-pad bg-brand-surface">
        <div className="container-xl">
          <div className="text-center mb-12">
            <span className="section-label mb-4">What We Stand For</span>
            <h2 className="font-display text-3xl font-extrabold text-brand-navy-dark mt-4">
              Our Principles
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card">
                <div className="w-11 h-11 rounded-xl bg-brand-navy/8 flex items-center justify-center mb-5">
                  <Icon size={20} className="text-brand-navy" />
                </div>
                <h3 className="font-display font-bold text-brand-navy-dark mb-2">{title}</h3>
                <p className="text-sm text-brand-text2 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage areas */}
      <section className="section-pad bg-white">
        <div className="container-xl max-w-3xl text-center">
          <h2 className="font-display text-2xl font-extrabold text-brand-navy-dark mb-4">
            Nationwide UK Coverage
          </h2>
          <p className="text-brand-text2 mb-8">
            We cover all major UK cities and their surrounding areas. If you are not sure whether we cover your location, call us — we almost certainly do.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {BUSINESS.areaServed.map(area => (
              <span key={area} className="rounded-full bg-brand-surface border border-brand-border px-4 py-1.5 text-sm text-brand-navy font-medium">
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Contact prompt */}
      <section className="py-12 bg-brand-surface border-y border-brand-border">
        <div className="container-xl max-w-2xl text-center">
          <p className="text-brand-text2 mb-4 font-medium">Have a question before you book?</p>
          <a href={`tel:${BUSINESS.phone}`} className="btn-primary gap-2 mx-auto">
            <Phone size={16} /> Call {BUSINESS.phoneDisplay}
          </a>
        </div>
      </section>

      <CTABanner heading="Ready for an Independent Roof Survey?" />
    </>
  )
}
