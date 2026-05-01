import type { Metadata } from 'next'
import { Phone, Mail, Clock, MapPin, Facebook, Instagram } from 'lucide-react'
import { ContactForm } from './ContactForm'
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema'
import { BUSINESS } from '@/lib/business'

export const metadata: Metadata = {
  title: 'Contact Roofvue | Book a Roof Survey',
  description: 'Book an independent roof survey with Roofvue. Call 0333 567 5656 or use our online form. We attend within 3–5 working days and deliver your report within 48 hours.',
  alternates: { canonical: `${BUSINESS.url}/contact` },
}

const CONTACT_CARDS = [
  {
    icon: Phone,
    label: 'Phone',
    value: BUSINESS.phoneDisplay,
    href: `tel:${BUSINESS.phone}`,
    sub: 'Mon–Fri 8am–6pm · Sat 9am–4pm',
    color: 'text-brand-navy',
  },
  {
    icon: Mail,
    label: 'Email',
    value: BUSINESS.email,
    href: `mailto:${BUSINESS.email}`,
    sub: 'We reply within one working day',
    color: 'text-brand-amber',
  },
  {
    icon: Clock,
    label: 'Booking Window',
    value: '3–5 working days',
    sub: 'Sooner available on request',
    color: 'text-brand-success',
  },
  {
    icon: MapPin,
    label: 'Coverage',
    value: 'UK Nationwide',
    sub: 'All major cities and surrounding areas',
    color: 'text-purple-600',
  },
]

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema crumbs={[{ name: 'Home', href: '/' }, { name: 'Contact', href: '/contact' }]} />

      {/* Hero */}
      <section className="bg-hero-gradient py-16 border-b border-brand-border">
        <div className="container-xl max-w-2xl">
          <span className="section-label mb-5">Get in Touch</span>
          <h1 className="font-display text-4xl md:text-5xl font-extrabold text-brand-navy-dark mt-4 mb-4">
            Book Your Roof Survey
          </h1>
          <p className="text-brand-text2 text-lg">
            Use the form below or call us directly. We will confirm your booking and available dates within one working day.
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-xl">
          <div className="grid lg:grid-cols-5 gap-12">

            {/* Left — contact info */}
            <div className="lg:col-span-2 space-y-5">
              <h2 className="font-display text-2xl font-extrabold text-brand-navy-dark">
                Contact Information
              </h2>
              {CONTACT_CARDS.map(({ icon: Icon, label, value, href, sub, color }) => (
                <div key={label} className="flex items-start gap-4 rounded-2xl border border-brand-border bg-brand-surface p-5">
                  <div className={`w-10 h-10 rounded-xl bg-white border border-brand-border flex items-center justify-center shrink-0 ${color}`}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand-text3 mb-0.5">{label}</p>
                    {href ? (
                      <a href={href} className={`font-semibold text-sm ${color} hover:opacity-75 transition-opacity`}>{value}</a>
                    ) : (
                      <p className={`font-semibold text-sm ${color}`}>{value}</p>
                    )}
                    <p className="text-xs text-brand-text3 mt-0.5">{sub}</p>
                  </div>
                </div>
              ))}

              <div className="rounded-2xl border border-brand-border bg-brand-surface p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-text3 mb-3">Follow Us</p>
                <div className="flex gap-3">
                  <a href={BUSINESS.social.facebook} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-brand-navy hover:text-brand-amber transition-colors">
                    <Facebook size={16} /> Facebook
                  </a>
                  <a href={BUSINESS.social.instagram} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-brand-navy hover:text-brand-amber transition-colors">
                    <Instagram size={16} /> Instagram
                  </a>
                </div>
              </div>
            </div>

            {/* Right — form */}
            <div className="lg:col-span-3">
              <h2 className="font-display text-2xl font-extrabold text-brand-navy-dark mb-6">
                Send an Enquiry
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
