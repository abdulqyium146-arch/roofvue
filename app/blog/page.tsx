import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Clock, Tag } from 'lucide-react'
import { BLOG_POSTS } from '@/lib/blog'
import { CTABanner } from '@/components/sections/CTABanner'
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema'
import { BUSINESS } from '@/lib/business'

export const metadata: Metadata = {
  title: 'Roofvue Blog | Roof Survey & Property Advice',
  description: 'Expert advice on roof surveys, buying property, landlord obligations and roof maintenance. Independent guidance from Roofvue.',
  alternates: { canonical: `${BUSINESS.url}/blog` },
}

export default function BlogPage() {
  const [featured, ...rest] = BLOG_POSTS

  return (
    <>
      <BreadcrumbSchema crumbs={[{ name: 'Home', href: '/' }, { name: 'Blog', href: '/blog' }]} />

      <section className="bg-hero-gradient py-16 border-b border-brand-border">
        <div className="container-xl max-w-2xl">
          <span className="section-label mb-5">Our Blog</span>
          <h1 className="font-display text-4xl md:text-5xl font-extrabold text-brand-navy-dark mt-4 mb-4">
            Roof Survey &amp; Property Advice
          </h1>
          <p className="text-brand-text2 text-lg">
            Practical, honest advice on roof surveys, buying property and managing roofs — from an independent perspective.
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-xl">
          {/* Featured */}
          <div className="mb-12">
            <Link href={`/blog/${featured.slug}`} className="group block rounded-3xl border border-brand-border bg-brand-surface overflow-hidden hover:shadow-card-lg hover:border-brand-navy transition-all">
              <div className="grid lg:grid-cols-2">
                <div className="p-8 md:p-10 flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="section-label-amber">
                      <Tag size={10} /> {featured.category}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-brand-text3">
                      <Clock size={11} /> {featured.readTime}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl font-extrabold text-brand-navy-dark mb-4 group-hover:text-brand-amber transition-colors text-balance">
                    {featured.title}
                  </h2>
                  <p className="text-brand-text2 leading-relaxed flex-1 mb-6">{featured.excerpt}</p>
                  <span className="flex items-center gap-2 text-sm font-semibold text-brand-navy group-hover:text-brand-amber transition-colors">
                    Read article <ArrowRight size={16} />
                  </span>
                </div>
                <div className="hidden lg:flex items-center justify-center bg-brand-navy/5 p-10">
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-3xl bg-brand-navy flex items-center justify-center mx-auto mb-4">
                      <RoofIcon />
                    </div>
                    <p className="text-xs text-brand-text3">{featured.date}</p>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* Rest */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map(post => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group card-hover flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <span className="section-label-amber !px-2.5 !py-1 !text-[11px]">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-brand-text3">
                    <Clock size={11} /> {post.readTime}
                  </span>
                </div>
                <h2 className="font-display font-bold text-lg text-brand-navy-dark mb-3 flex-1 group-hover:text-brand-amber transition-colors text-balance">
                  {post.title}
                </h2>
                <p className="text-sm text-brand-text2 leading-relaxed mb-5 line-clamp-3">{post.excerpt}</p>
                <span className="flex items-center gap-1.5 text-sm font-semibold text-brand-navy group-hover:text-brand-amber transition-colors">
                  Read article <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner variant="light" heading="Found This Useful?" body="Book an independent roof survey and get the honest assessment you need." />
    </>
  )
}

function RoofIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M2 9L10 3L18 9" stroke="white" strokeWidth="2" strokeLinecap="round" />
      <path d="M4 8V16H16V8" stroke="white" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
