import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { MapPin, Phone, ArrowRight } from 'lucide-react'
import { getLocationBySlug, generateStaticParams, LOCATIONS } from '@/lib/locations'
import { CTABanner }        from '@/components/sections/CTABanner'
import { FAQSection }       from '@/components/sections/FAQSection'
import { ServiceCards }     from '@/components/sections/ServiceCards'
import { FAQSchema }        from '@/components/seo/FAQSchema'
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema'
import { BUSINESS }         from '@/lib/business'

export { generateStaticParams }

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const loc = getLocationBySlug(params.slug)
  if (!loc) return {}
  return {
    title: loc.metaTitle,
    description: loc.metaDescription,
    alternates: { canonical: `${BUSINESS.url}/locations/${loc.slug}` },
  }
}

export default function LocationPage({ params }: { params: { slug: string } }) {
  const loc = getLocationBySlug(params.slug)
  if (!loc) notFound()

  const otherLocations = LOCATIONS.filter(l => l.slug !== loc.slug).slice(0, 8)

  return (
    <>
      <FAQSchema items={loc.faqs} />
      <BreadcrumbSchema crumbs={[
        { name: 'Home', href: '/' },
        { name: loc.name, href: `/locations/${loc.slug}` },
      ]} />

      {/* Hero */}
      <section className="bg-hero-gradient py-16 md:py-20 border-b border-brand-border">
        <div className="container-xl max-w-3xl">
          <div className="flex items-center gap-2 mb-5">
            <span className="section-label">
              <MapPin size={12} /> {loc.county}
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-extrabold text-brand-navy-dark mb-5 text-balance">
            {loc.h1}
          </h1>
          <p className="text-brand-text2 text-lg leading-relaxed mb-8">{loc.intro}</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact" className="btn-primary gap-2 !text-base !px-8 !py-4">
              Book a Survey in {loc.name} <ArrowRight size={18} />
            </Link>
            <a href={`tel:${BUSINESS.phone}`} className="btn-outline gap-2 !text-base !px-8 !py-4">
              <Phone size={18} /> {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* Why local section */}
      <section className="section-pad bg-white">
        <div className="container-xl max-w-3xl">
          <h2 className="font-display text-2xl md:text-3xl font-extrabold text-brand-navy-dark mb-5">
            Roof Surveys in {loc.name}
          </h2>
          <p className="text-brand-text2 text-lg leading-relaxed">{loc.whySection}</p>
        </div>
      </section>

      {/* Services */}
      <ServiceCards />

      {/* Nearby areas */}
      {loc.nearbyAreas.length > 0 && (
        <section className="py-10 bg-brand-surface border-y border-brand-border">
          <div className="container-xl">
            <p className="text-sm font-semibold text-brand-text2 mb-4">
              We also cover areas near {loc.name}:
            </p>
            <div className="flex flex-wrap gap-2">
              {loc.nearbyAreas.map(area => (
                <span key={area} className="rounded-full bg-white border border-brand-border px-4 py-1.5 text-sm text-brand-navy">
                  {area}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      <FAQSection items={loc.faqs} heading={`Roof Surveys in ${loc.name} — FAQs`} />

      {/* Other locations */}
      <section className="section-pad bg-white">
        <div className="container-xl">
          <h2 className="font-display text-xl font-bold text-brand-navy-dark mb-6">
            Other Areas We Cover
          </h2>
          <div className="flex flex-wrap gap-3">
            {otherLocations.map(l => (
              <Link
                key={l.slug}
                href={`/locations/${l.slug}`}
                className="flex items-center gap-2 rounded-xl border border-brand-border bg-brand-surface px-4 py-2.5 text-sm font-medium text-brand-navy hover:border-brand-navy hover:bg-brand-navy hover:text-white transition-all"
              >
                <MapPin size={12} /> {l.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
