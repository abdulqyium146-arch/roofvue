import Link from 'next/link'
import { ClipboardList, FileText, Home, Building2, ArrowRight } from 'lucide-react'
import { SERVICES } from '@/lib/services'

const ICON_MAP: Record<string, React.ElementType> = {
  ClipboardList: ClipboardList,
  FileText:      FileText,
  Home:          Home,
  Building2:     Building2,
}

export function ServiceCards() {
  return (
    <section className="section-pad bg-brand-surface" aria-labelledby="services-heading">
      <div className="container-xl">
        <div className="text-center mb-12">
          <span className="section-label mb-4">Our Services</span>
          <h2 id="services-heading" className="font-display text-3xl md:text-4xl font-extrabold text-brand-navy-dark mt-4 mb-4">
            Independent Surveys for Every Situation
          </h2>
          <p className="text-brand-text2 text-lg max-w-2xl mx-auto">
            Whether you&#39;re buying a property, managing a rental or simply need a professional second opinion — we have a survey to suit.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map(service => {
            const Icon = ICON_MAP[service.icon] ?? ClipboardList
            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group card-hover flex flex-col"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-navy/8 flex items-center justify-center mb-5 group-hover:bg-brand-navy group-hover:text-white transition-colors">
                  <Icon size={22} className="text-brand-navy group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-display font-bold text-lg text-brand-navy-dark mb-2 group-hover:text-brand-amber transition-colors">
                  {service.name}
                </h3>
                <p className="text-sm text-brand-text2 leading-relaxed flex-1 mb-4">
                  {service.shortDesc}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-brand-border">
                  <span className="text-sm font-semibold text-brand-navy">{service.price}</span>
                  <span className="flex items-center gap-1 text-xs font-semibold text-brand-amber group-hover:gap-2 transition-all">
                    Learn more <ArrowRight size={13} />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
