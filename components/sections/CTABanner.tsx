import Link from 'next/link'
import { Phone, ArrowRight } from 'lucide-react'
import { BUSINESS } from '@/lib/business'

interface Props {
  heading?: string
  body?: string
  variant?: 'navy' | 'light' | 'amber'
}

export function CTABanner({
  heading  = 'Ready to Book Your Independent Roof Survey?',
  body     = 'Call us now or use the form below. We typically attend within 3–5 working days and deliver your written report within 48 hours.',
  variant  = 'navy',
}: Props) {
  const isNavy  = variant === 'navy'
  const isAmber = variant === 'amber'

  const bg      = isNavy ? 'bg-brand-navy-dark' : isAmber ? 'bg-brand-amber' : 'bg-brand-surface'
  const h2      = isNavy || isAmber ? 'text-white' : 'text-brand-navy-dark'
  const bodyTxt = isNavy ? 'text-white/70' : isAmber ? 'text-white/80' : 'text-brand-text2'
  const btn1    = isNavy ? 'btn-amber' : 'btn-primary'
  const btn2    = isNavy
    ? 'inline-flex items-center gap-2 rounded-xl border-2 border-white/30 px-6 py-3.5 font-display font-semibold text-sm text-white hover:bg-white/10 transition-all'
    : 'btn-outline'

  return (
    <section className={`${bg} py-16 md:py-20`} aria-labelledby="cta-heading">
      <div className="container-xl text-center">
        <h2 id="cta-heading" className={`font-display text-3xl md:text-4xl font-extrabold mb-4 text-balance ${h2}`}>
          {heading}
        </h2>
        <p className={`text-lg max-w-2xl mx-auto mb-10 ${bodyTxt}`}>{body}</p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/contact" className={`${btn1} gap-2 !text-base !px-8 !py-4`}>
            Book a Survey
            <ArrowRight size={18} />
          </Link>
          <a href={`tel:${BUSINESS.phone}`} className={`${btn2} gap-2 !text-base !px-8 !py-4`}>
            <Phone size={18} />
            {BUSINESS.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  )
}
