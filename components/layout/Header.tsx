'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Menu, X, Phone, ChevronDown } from 'lucide-react'
import { BUSINESS } from '@/lib/business'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { label: 'Services', href: '/services', children: [
    { label: 'Roof Survey',               href: '/services/roof-survey' },
    { label: 'Roof Condition Report',     href: '/services/roof-condition-report' },
    { label: 'Pre-Purchase Survey',       href: '/services/pre-purchase-roof-survey' },
    { label: 'Landlord Inspection',       href: '/services/landlord-roof-inspection' },
  ]},
  { label: 'Locations', href: '/locations/london' },
  { label: 'Blog',      href: '/blog' },
  { label: 'About',     href: '/about' },
  { label: 'FAQ',       href: '/faq' },
]

export function Header() {
  const [open, setOpen]           = useState(false)
  const [scrolled, setScrolled]   = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Top bar */}
      <div className="bg-brand-navy text-white text-xs py-2 hidden sm:block">
        <div className="container-xl flex items-center justify-between">
          <p className="text-white/70">Independent roof surveys — no contractor ties, no sales agenda</p>
          <a href={`tel:${BUSINESS.phone}`} className="flex items-center gap-1.5 font-semibold hover:text-brand-amber-light transition-colors">
            <Phone size={12} />
            {BUSINESS.phoneDisplay}
          </a>
        </div>
      </div>

      {/* Main nav */}
      <header className={cn(
        'sticky top-0 z-50 bg-white transition-shadow duration-200',
        scrolled ? 'shadow-card-md border-b border-brand-border' : 'border-b border-brand-border/60'
      )}>
        <div className="container-xl flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group" aria-label="Roofvue Home">
            <div className="w-9 h-9 rounded-xl bg-brand-navy flex items-center justify-center shadow-sm group-hover:bg-brand-navy-dark transition-colors">
              <RoofIcon />
            </div>
            <span className="font-display font-bold text-xl text-brand-navy-dark tracking-tight">
              Roof<span className="text-brand-amber">vue</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map(link => (
              link.children ? (
                <div key={link.label} className="relative group">
                  <button
                    className="flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-medium text-brand-text2 hover:text-brand-navy hover:bg-brand-surface transition-colors"
                    aria-expanded={servicesOpen}
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    {link.label}
                    <ChevronDown size={14} className="transition-transform group-hover:rotate-180" />
                  </button>
                  <div
                    className="absolute top-full left-0 pt-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <div className="w-60 bg-white rounded-2xl shadow-card-lg border border-brand-border p-2">
                      {link.children.map(child => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2.5 rounded-xl text-sm text-brand-text2 hover:bg-brand-surface hover:text-brand-navy transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className="px-3.5 py-2 rounded-lg text-sm font-medium text-brand-text2 hover:text-brand-navy hover:bg-brand-surface transition-colors"
                >
                  {link.label}
                </Link>
              )
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a href={`tel:${BUSINESS.phone}`} className="flex items-center gap-2 text-sm font-semibold text-brand-navy hover:text-brand-amber transition-colors">
              <Phone size={15} />
              {BUSINESS.phoneDisplay}
            </a>
            <Link href="/contact" className="btn-primary !py-2.5 !text-sm">
              Book Survey
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-brand-surface transition-colors"
            onClick={() => setOpen(p => !p)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden border-t border-brand-border bg-white">
            <nav className="container-xl py-4 space-y-1" aria-label="Mobile navigation">
              {NAV_LINKS.map(link => (
                <div key={link.label}>
                  <Link
                    href={link.href}
                    className="block px-4 py-2.5 rounded-xl text-sm font-medium text-brand-text1 hover:bg-brand-surface hover:text-brand-navy transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                  {link.children?.map(child => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block px-8 py-2 text-sm text-brand-text2 hover:text-brand-navy transition-colors"
                      onClick={() => setOpen(false)}
                    >
                      → {child.label}
                    </Link>
                  ))}
                </div>
              ))}
              <div className="pt-4 pb-2 border-t border-brand-border flex flex-col gap-3">
                <a href={`tel:${BUSINESS.phone}`} className="btn-outline w-full justify-center">
                  <Phone size={16} />
                  Call {BUSINESS.phoneDisplay}
                </a>
                <Link href="/contact" className="btn-primary w-full justify-center" onClick={() => setOpen(false)}>
                  Book a Survey
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Mobile sticky call button */}
      <a
        href={`tel:${BUSINESS.phone}`}
        className="fixed bottom-6 right-4 z-50 flex items-center gap-2.5 lg:hidden
                   bg-brand-amber text-white rounded-2xl px-5 py-3.5
                   font-display font-semibold text-sm shadow-cta
                   hover:bg-brand-amber-light transition-all duration-200 active:scale-95"
        aria-label={`Call Roofvue on ${BUSINESS.phoneDisplay}`}
      >
        <Phone size={18} />
        Call Now
      </a>
    </>
  )
}

function RoofIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M2 9L10 3L18 9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M4 8V16H16V8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <rect x="7.5" y="11" width="5" height="5" rx="0.5" stroke="white" strokeWidth="1.5"/>
    </svg>
  )
}
