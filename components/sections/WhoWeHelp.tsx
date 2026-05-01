import { Home, Building2, TrendingUp, User } from 'lucide-react'
import Link from 'next/link'

const AUDIENCES = [
  {
    icon: Home,
    title: 'Home Buyers',
    desc: 'Discover hidden roof defects before you exchange contracts. Negotiate with confidence or walk away knowing the full picture.',
    cta: 'Pre-Purchase Survey',
    href: '/services/pre-purchase-roof-survey',
    color: 'bg-blue-50 text-blue-700',
  },
  {
    icon: Building2,
    title: 'Landlords',
    desc: 'Meet your legal maintenance obligations. Document roof condition with regular independent inspections and avoid costly emergency repairs.',
    cta: 'Landlord Inspection',
    href: '/services/landlord-roof-inspection',
    color: 'bg-amber-50 text-amber-700',
  },
  {
    icon: User,
    title: 'Homeowners',
    desc: 'Concerned about your roof? Get an honest, independent assessment — not a sales pitch from a roofer looking for work.',
    cta: 'Roof Survey',
    href: '/services/roof-survey',
    color: 'bg-green-50 text-green-700',
  },
  {
    icon: TrendingUp,
    title: 'Property Investors',
    desc: 'Make informed acquisition decisions. Understand the true maintenance profile of a portfolio property before committing capital.',
    cta: 'Condition Report',
    href: '/services/roof-condition-report',
    color: 'bg-purple-50 text-purple-700',
  },
]

export function WhoWeHelp() {
  return (
    <section className="section-pad bg-white" aria-labelledby="who-heading">
      <div className="container-xl">
        <div className="text-center mb-12">
          <span className="section-label mb-4">Who We Help</span>
          <h2 id="who-heading" className="font-display text-3xl md:text-4xl font-extrabold text-brand-navy-dark mt-4 mb-4">
            Built for Property Professionals &amp; Buyers
          </h2>
          <p className="text-brand-text2 text-lg max-w-2xl mx-auto">
            We work across the full property lifecycle — from first-time buyers to portfolio investors — providing the independent assessments that protect your interests.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {AUDIENCES.map(({ icon: Icon, title, desc, cta, href, color }) => (
            <div key={title} className="card flex flex-col">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-5 ${color}`}>
                <Icon size={20} />
              </div>
              <h3 className="font-display font-bold text-lg text-brand-navy-dark mb-2">{title}</h3>
              <p className="text-sm text-brand-text2 leading-relaxed flex-1 mb-5">{desc}</p>
              <Link href={href} className="text-sm font-semibold text-brand-navy hover:text-brand-amber transition-colors flex items-center gap-1.5">
                {cta} →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
