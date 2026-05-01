import Link from 'next/link'
import { Phone, Mail, Facebook, Instagram } from 'lucide-react'
import { BUSINESS } from '@/lib/business'

const SERVICES_LINKS = [
  { label: 'Roof Survey',           href: '/services/roof-survey' },
  { label: 'Roof Condition Report', href: '/services/roof-condition-report' },
  { label: 'Pre-Purchase Survey',   href: '/services/pre-purchase-roof-survey' },
  { label: 'Landlord Inspection',   href: '/services/landlord-roof-inspection' },
  { label: 'All Services',          href: '/services' },
]

const COMPANY_LINKS = [
  { label: 'About Roofvue', href: '/about' },
  { label: 'FAQ',           href: '/faq' },
  { label: 'Blog',          href: '/blog' },
  { label: 'Contact',       href: '/contact' },
]

const LOCATION_LINKS = [
  { label: 'London',       href: '/locations/london' },
  { label: 'Manchester',   href: '/locations/manchester' },
  { label: 'Birmingham',   href: '/locations/birmingham' },
  { label: 'Leeds',        href: '/locations/leeds' },
  { label: 'Liverpool',    href: '/locations/liverpool' },
  { label: 'Bristol',      href: '/locations/bristol' },
  { label: 'Edinburgh',    href: '/locations/edinburgh' },
  { label: 'Cardiff',      href: '/locations/cardiff' },
]

export function Footer() {
  return (
    <footer className="bg-brand-navy-dark text-white">
      <div className="container-xl py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand column */}
          <div className="space-y-5">
            <Link href="/" className="flex items-center gap-2.5" aria-label="Roofvue Home">
              <div className="w-9 h-9 rounded-xl bg-brand-amber flex items-center justify-center">
                <RoofIcon />
              </div>
              <span className="font-display font-bold text-xl tracking-tight">
                Roof<span className="text-brand-amber">vue</span>
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Independent roof survey specialists for home buyers, landlords and property investors across the UK.
            </p>
            <div className="space-y-2">
              <a href={`tel:${BUSINESS.phone}`} className="flex items-center gap-2.5 text-sm text-white/80 hover:text-brand-amber-light transition-colors">
                <Phone size={14} className="text-brand-amber shrink-0" />
                {BUSINESS.phoneDisplay}
              </a>
              <a href={`mailto:${BUSINESS.email}`} className="flex items-center gap-2.5 text-sm text-white/80 hover:text-brand-amber-light transition-colors">
                <Mail size={14} className="text-brand-amber shrink-0" />
                {BUSINESS.email}
              </a>
            </div>
            <div className="flex items-center gap-3 pt-1">
              <a href={BUSINESS.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Roofvue on Facebook"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-amber transition-colors">
                <Facebook size={16} />
              </a>
              <a href={BUSINESS.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Roofvue on Instagram"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-amber transition-colors">
                <Instagram size={16} />
              </a>
              <a href={BUSINESS.social.tiktok} target="_blank" rel="noopener noreferrer" aria-label="Roofvue on TikTok"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-amber transition-colors text-xs font-bold">
                TT
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-semibold text-sm uppercase tracking-widest text-white/40 mb-5">Our Services</h3>
            <ul className="space-y-3">
              {SERVICES_LINKS.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/70 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h3 className="font-display font-semibold text-sm uppercase tracking-widest text-white/40 mb-5">Areas We Cover</h3>
            <ul className="space-y-3">
              {LOCATION_LINKS.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/70 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company + CTA */}
          <div>
            <h3 className="font-display font-semibold text-sm uppercase tracking-widest text-white/40 mb-5">Company</h3>
            <ul className="space-y-3 mb-8">
              {COMPANY_LINKS.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/70 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-5 space-y-3">
              <p className="text-sm font-semibold text-white">Ready to book a survey?</p>
              <p className="text-xs text-white/60">Call us Mon–Fri 8am–6pm, Sat 9am–4pm</p>
              <Link href="/contact" className="btn-amber w-full justify-center !text-xs">
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-xl py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>© {new Date().getFullYear()} {BUSINESS.legalName}. All rights reserved.</p>
          <p>Independent roof surveys across the UK — no contractor ties.</p>
        </div>
      </div>
    </footer>
  )
}

function RoofIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M2 9L10 3L18 9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M4 8V16H16V8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}
