import { Shield, FileText, MapPin, Clock, Users } from 'lucide-react'

const TRUST_ITEMS = [
  { icon: Shield,   label: 'Fully Independent',    sub: 'Zero contractor ties' },
  { icon: FileText, label: 'Unbiased Reports',      sub: 'Written within 48 hrs' },
  { icon: MapPin,   label: 'UK Nationwide',         sub: 'All major cities' },
  { icon: Clock,    label: 'Fast Turnaround',       sub: '3–5 day booking' },
  { icon: Users,    label: 'Buyer & Landlord Focus', sub: 'Property professionals' },
]

export function TrustBar() {
  return (
    <section className="bg-brand-navy border-b border-brand-navy-light/30" aria-label="Why choose Roofvue">
      <div className="container-xl py-6">
        <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
          {TRUST_ITEMS.map(({ icon: Icon, label, sub }) => (
            <li key={label} className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                <Icon size={16} className="text-brand-amber" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white leading-none mb-0.5">{label}</p>
                <p className="text-xs text-white/50">{sub}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
