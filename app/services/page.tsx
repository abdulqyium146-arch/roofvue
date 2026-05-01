import type { Metadata } from 'next'
import Link from 'next/link'
import { ClipboardList, FileText, Home, Building2, ArrowRight, CheckCircle2 } from 'lucide-react'
import { SERVICES } from '@/lib/services'
import { CTABanner } from '@/components/sections/CTABanner'
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema'
import { BUSINESS } from '@/lib/business'

export const metadata: Metadata = {
  title: 'Our Services | Independent Roof Survey Specialists',
  description: 'Independent roof surveys, condition reports, pre-purchase inspections and landlord assessments across the UK. Find the right survey for your situation.',
  alternates: { canonical: `${BUSINESS.url}/services` },
}

const ICON_MAP: Record<string, React.ElementType> = {
  ClipboardList, FileText, Home, Building2,
}

const WHY_POINTS = [
  'No contractor ties — our findings are never influenced by repair work',
  'Professionally written reports accepted by insurers and solicitors',
  'Fixed-price quotes with no hidden charges',
  'Report emailed within 48 hours of inspection',
  'Available across all major UK cities and regions',
  'Experienced surveyors — all residential and commercial roof types',
]

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbSchema crumbs={[{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }]} />

      {/* Hero */}
      <section className="bg-hero-gradient py-16 md:py-20 border-b border-brand-border">
        <div className="container-xl">
          <span className="section-label mb-4">Our Services</span>
          <h1 className="font-display text-4xl md:text-5xl font-extrabold text-brand-navy-dark mt-4 mb-4 max-w-2xl text-balance">
            Independent Roof Surveys for Every Situation
          </h1>
          <p className="text-brand-text2 text-lg max-w-2xl">
            Whether you are buying a property, managing a rental or need a formal condition report for insurance or legal purposes — Roofvue has an independent survey to suit.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="section-pad bg-white">
        <div className="container-xl">
          <div className="grid sm:grid-cols-2 gap-8">
            {SERVICES.map(service => {
              const Icon = ICON_MAP[service.icon] ?? ClipboardList
              return (
                <div key={service.slug} className="card-hover flex flex-col">
                  <div className="flex items-start gap-5 mb-5">
                    <div className="w-14 h-14 rounded-2xl bg-brand-navy/8 flex items-center justify-center shrink-0">
                      <Icon size={26} className="text-brand-navy" />
                    </div>
                    <div>
                      <h2 className="font-display font-bold text-xl text-brand-navy-dark mb-1">{service.name}</h2>
                      <p className="text-sm text-brand-text3">{service.price} · {service.duration}</p>
                    </div>
                  </div>
                  <p className="text-brand-text2 text-sm leading-relaxed mb-5">{service.longDesc}</p>
                  <ul className="space-y-2 mb-6 flex-1">
                    {service.benefits.slice(0, 3).map(b => (
                      <li key={b} className="flex items-start gap-2 text-sm text-brand-text2">
                        <CheckCircle2 size={14} className="text-brand-success shrink-0 mt-0.5" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/services/${service.slug}`} className="btn-primary w-full justify-center gap-2">
                    Full Details <ArrowRight size={16} />
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why independent section */}
      <section className="section-pad bg-brand-surface">
        <div className="container-xl max-w-4xl">
          <div className="text-center mb-10">
            <span className="section-label mb-4">Why Roofvue</span>
            <h2 className="font-display text-3xl font-extrabold text-brand-navy-dark mt-4 mb-4">
              Why Independent Matters
            </h2>
            <p className="text-brand-text2 text-lg">
              When a roofing contractor assesses your roof, they have a commercial interest in finding work. Our surveyors have no such interest — we assess, we report, and we leave. That difference in incentive is the reason our clients trust what we tell them.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {WHY_POINTS.map(point => (
              <div key={point} className="flex items-start gap-3 rounded-xl bg-white border border-brand-border p-4">
                <CheckCircle2 size={16} className="text-brand-success shrink-0 mt-0.5" />
                <p className="text-sm text-brand-text2">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
