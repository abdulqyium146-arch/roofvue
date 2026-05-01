import Link from 'next/link'
import { MapPin, ArrowRight } from 'lucide-react'
import { LOCATIONS } from '@/lib/locations'

export function LocationsGrid() {
  return (
    <section className="section-pad bg-brand-surface" aria-labelledby="locations-heading">
      <div className="container-xl">
        <div className="text-center mb-12">
          <span className="section-label mb-4">
            <MapPin size={12} />
            UK Nationwide Coverage
          </span>
          <h2 id="locations-heading" className="font-display text-3xl md:text-4xl font-extrabold text-brand-navy-dark mt-4 mb-4">
            We Survey Roofs Across the UK
          </h2>
          <p className="text-brand-text2 text-lg max-w-2xl mx-auto">
            From London to Edinburgh — our surveyors cover all major UK cities and surrounding areas. Not sure if we cover your area? Call us.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {LOCATIONS.map(loc => (
            <Link
              key={loc.slug}
              href={`/locations/${loc.slug}`}
              className="group flex items-center justify-between gap-2 rounded-xl border border-brand-border bg-white px-4 py-3.5
                         hover:border-brand-navy hover:bg-brand-navy hover:text-white transition-all duration-150"
            >
              <div className="flex items-center gap-2">
                <MapPin size={13} className="text-brand-amber group-hover:text-brand-amber-light shrink-0" />
                <span className="text-sm font-semibold text-brand-text1 group-hover:text-white transition-colors">{loc.name}</span>
              </div>
              <ArrowRight size={13} className="text-brand-text3 group-hover:text-white transition-colors shrink-0 opacity-0 group-hover:opacity-100" />
            </Link>
          ))}

          {/* CTA tile */}
          <Link
            href="/contact"
            className="flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-brand-amber/40 bg-brand-amber/5 px-4 py-3.5
                       hover:border-brand-amber hover:bg-brand-amber hover:text-white transition-all duration-150 col-span-2 sm:col-span-1"
          >
            <span className="text-sm font-semibold text-brand-amber hover:text-white transition-colors">+ Your area</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
