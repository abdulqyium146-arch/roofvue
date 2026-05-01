'use client'

import Link from 'next/link'
import { Phone, CheckCircle2, ArrowRight, Shield } from 'lucide-react'
import { motion } from 'framer-motion'
import { BUSINESS } from '@/lib/business'

const TRUST_POINTS = [
  'Fully independent — no contractor ties',
  'Unbiased written reports',
  'UK nationwide coverage',
  'Report within 48 hours',
  'Suitable for insurance & mortgage use',
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-hero-gradient">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid-light opacity-60 pointer-events-none" aria-hidden="true" />

      {/* Navy accent blob */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-brand-navy/5 blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-brand-amber/5 blur-3xl pointer-events-none" aria-hidden="true" />

      <div className="container-xl relative py-20 md:py-28 lg:py-32">
        <div className="max-w-3xl">
          <motion.div variants={container} initial="hidden" animate="show">

            {/* Badge */}
            <motion.div variants={item} className="mb-6">
              <span className="section-label">
                <Shield size={12} />
                Independent Roof Survey Specialists
              </span>
            </motion.div>

            {/* H1 */}
            <motion.h1
              variants={item}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-brand-navy-dark leading-[1.08] tracking-tight text-balance mb-6"
            >
              Know Exactly What You&#39;re Buying
              <span className="block text-brand-amber mt-1">Before You Commit</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={item}
              className="text-brand-text2 text-lg md:text-xl leading-relaxed max-w-2xl mb-10 text-pretty"
            >
              Roofvue provides independent roof surveys for home buyers, landlords and property investors
              across the UK. We inspect, we report, we tell you the truth — with no contractor agenda and
              no reason to exaggerate or downplay what we find.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={item} className="flex flex-wrap items-center gap-4 mb-12">
              <Link href="/contact" className="btn-primary gap-2 !text-base !px-8 !py-4">
                Book a Survey
                <ArrowRight size={18} />
              </Link>
              <a href={`tel:${BUSINESS.phone}`} className="btn-outline gap-2 !text-base !px-8 !py-4">
                <Phone size={18} />
                {BUSINESS.phoneDisplay}
              </a>
            </motion.div>

            {/* Trust strip */}
            <motion.ul variants={item} className="flex flex-wrap gap-x-6 gap-y-2">
              {TRUST_POINTS.map(point => (
                <li key={point} className="flex items-center gap-2 text-sm text-brand-text2">
                  <CheckCircle2 size={15} className="text-brand-success shrink-0" />
                  {point}
                </li>
              ))}
            </motion.ul>

          </motion.div>
        </div>

        {/* Stats cards — right side on large screens */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
          className="hidden xl:flex flex-col gap-4 absolute right-0 top-1/2 -translate-y-1/2 w-72"
        >
          {[
            { value: '48hr',  label: 'Report turnaround',   color: 'border-brand-amber' },
            { value: '100%',  label: 'Independent surveyors', color: 'border-brand-navy' },
            { value: 'UK-wide', label: 'Nationwide coverage', color: 'border-brand-success' },
          ].map(stat => (
            <div key={stat.label} className={`card border-l-4 ${stat.color} flex items-center gap-4 shadow-card-md`}>
              <span className="font-display font-extrabold text-2xl text-brand-navy-dark">{stat.value}</span>
              <span className="text-sm text-brand-text2 leading-snug">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
