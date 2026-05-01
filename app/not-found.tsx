import Link from 'next/link'
import { SERVICES } from '@/lib/services'

export default function NotFound() {
  return (
    <section className="section-pad bg-hero-gradient min-h-[60vh] flex items-center">
      <div className="container-xl text-center max-w-xl mx-auto">
        <p className="font-display font-extrabold text-7xl text-brand-amber mb-4">404</p>
        <h1 className="font-display text-3xl font-extrabold text-brand-navy-dark mb-4">
          Page Not Found
        </h1>
        <p className="text-brand-text2 mb-10">
          This page does not exist. Try one of these instead:
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/"        className="btn-primary">Homepage</Link>
          <Link href="/contact" className="btn-outline">Book a Survey</Link>
          <Link href="/services" className="btn-ghost">Our Services</Link>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {SERVICES.map(s => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="text-sm text-brand-navy hover:text-brand-amber transition-colors">
              {s.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
