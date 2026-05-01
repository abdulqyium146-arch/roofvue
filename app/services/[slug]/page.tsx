import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { CheckCircle2, Clock, Phone, ArrowRight } from 'lucide-react'
import { getServiceBySlug, generateStaticParams, SERVICES } from '@/lib/services'
import { CTABanner }         from '@/components/sections/CTABanner'
import { FAQSection }        from '@/components/sections/FAQSection'
import { ProcessSteps }      from '@/components/sections/ProcessSteps'
import { ServiceSchema }     from '@/components/seo/ServiceSchema'
import { FAQSchema }         from '@/components/seo/FAQSchema'
import { BreadcrumbSchema }  from '@/components/seo/BreadcrumbSchema'
import { BUSINESS }          from '@/lib/business'

export { generateStaticParams }

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const service = getServiceBySlug(params.slug)
  if (!service) return {}
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `${BUSINESS.url}/services/${service.slug}` },
    openGraph: { title: service.metaTitle, description: service.metaDescription },
  }
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = getServiceBySlug(params.slug)
  if (!service) notFound()

  const related = SERVICES.filter(s => s.slug !== service.slug).slice(0, 3)

  return (
    <>
      <ServiceSchema service={service} />
      <FAQSchema items={service.faqs} />
      <BreadcrumbSchema crumbs={[
        { name: 'Home', href: '/' },
        { name: 'Services', href: '/services' },
        { name: service.name, href: `/services/${service.slug}` },
      ]} />

      {/* Hero */}
      <section className="bg-hero-gradient py-16 md:py-20 border-b border-brand-border">
        <div className="container-xl">
          <div className="max-w-3xl">
            <div className="flex flex-wrap gap-2 mb-5">
              <span className="section-label">Roofvue</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-success/10 px-3 py-1 text-xs font-semibold text-brand-success">
                <Clock size={11} /> {service.duration}
              </span>
              <span className="inline-flex items-center rounded-full bg-brand-amber/10 px-3 py-1 text-xs font-semibold text-brand-amber">
                {service.price}
              </span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-extrabold text-brand-navy-dark mb-5 text-balance">
              {service.h1}
            </h1>
            <p className="text-brand-text2 text-lg leading-relaxed mb-8">{service.intro}</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="btn-primary gap-2 !text-base !px-8 !py-4">
                Book This Survey <ArrowRight size={18} />
              </Link>
              <a href={`tel:${BUSINESS.phone}`} className="btn-outline gap-2 !text-base !px-8 !py-4">
                <Phone size={18} /> {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-pad bg-white">
        <div className="container-xl">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-extrabold text-brand-navy-dark mb-6">
                What&#39;s Included
              </h2>
              <ul className="space-y-4">
                {service.benefits.map(b => (
                  <li key={b} className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-brand-success shrink-0 mt-0.5" />
                    <span className="text-brand-text2 text-sm leading-relaxed">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-extrabold text-brand-navy-dark mb-6">
                What We Check
              </h2>
              <ul className="space-y-3">
                {service.whatWeCheck.map(item => (
                  <li key={item} className="flex items-start gap-3 rounded-xl border border-brand-border bg-brand-surface p-3.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-amber shrink-0 mt-1.5" />
                    <span className="text-sm text-brand-text2">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Target audience */}
      <section className="py-10 bg-brand-surface border-y border-brand-border">
        <div className="container-xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-semibold text-brand-text2 mr-2">Suitable for:</span>
            {service.targetAudience.map(a => (
              <span key={a} className="rounded-full bg-white border border-brand-border px-4 py-1.5 text-sm font-medium text-brand-navy">
                {a}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <ProcessSteps steps={service.process} heading={`How the ${service.name} Works`} />

      {/* FAQs */}
      <FAQSection items={service.faqs} heading={`${service.name} — Common Questions`} />

      {/* Related services */}
      {related.length > 0 && (
        <section className="section-pad bg-brand-surface">
          <div className="container-xl">
            <h2 className="font-display text-2xl font-extrabold text-brand-navy-dark mb-8">
              Other Services
            </h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {related.map(s => (
                <Link key={s.slug} href={`/services/${s.slug}`} className="card-hover flex flex-col gap-2">
                  <h3 className="font-display font-bold text-brand-navy-dark group-hover:text-brand-amber">{s.name}</h3>
                  <p className="text-sm text-brand-text2 line-clamp-2">{s.shortDesc}</p>
                  <span className="text-xs font-semibold text-brand-amber mt-2">Learn more →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABanner />
    </>
  )
}
