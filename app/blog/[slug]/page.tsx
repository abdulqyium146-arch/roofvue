import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Clock, Tag, ArrowRight } from 'lucide-react'
import { getBlogPostBySlug, generateStaticParams, BLOG_POSTS } from '@/lib/blog'
import { CTABanner }        from '@/components/sections/CTABanner'
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema'
import { BUSINESS }         from '@/lib/business'

export { generateStaticParams }

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = getBlogPostBySlug(params.slug)
  if (!post) return {}
  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: { canonical: `${BUSINESS.url}/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.metaTitle,
      description: post.metaDescription,
      publishedTime: post.date,
    },
  }
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post   = getBlogPostBySlug(params.slug)
  if (!post) notFound()

  const related = BLOG_POSTS.filter(p => p.slug !== post.slug).slice(0, 3)

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.date,
    author: { '@type': 'Organization', name: BUSINESS.name, url: BUSINESS.url },
    publisher: { '@type': 'Organization', name: BUSINESS.name, url: BUSINESS.url },
  }

  return (
    <>
      <BreadcrumbSchema crumbs={[
        { name: 'Home', href: '/' },
        { name: 'Blog', href: '/blog' },
        { name: post.title, href: `/blog/${post.slug}` },
      ]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      {/* Header */}
      <section className="bg-hero-gradient py-14 md:py-20 border-b border-brand-border">
        <div className="container-xl max-w-3xl">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-brand-text2 hover:text-brand-navy transition-colors mb-8">
            <ArrowLeft size={15} /> Back to Blog
          </Link>
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="section-label-amber">
              <Tag size={10} /> {post.category}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-brand-text3">
              <Clock size={11} /> {post.readTime}
            </span>
            <span className="text-xs text-brand-text3">{post.date}</span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-navy-dark mb-5 text-balance">
            {post.title}
          </h1>
          <p className="text-brand-text2 text-lg leading-relaxed">{post.excerpt}</p>
        </div>
      </section>

      {/* Article body */}
      <section className="section-pad bg-white">
        <div className="container-xl">
          <div className="grid lg:grid-cols-[1fr_300px] gap-12">
            <article className="prose-roofvue max-w-none">
              {post.content.split('\n\n').map((para, i) => {
                if (para.startsWith('## ')) {
                  return <h2 key={i}>{para.replace('## ', '')}</h2>
                }
                if (para.startsWith('**') && para.endsWith('**')) {
                  return <h3 key={i}>{para.replace(/\*\*/g, '')}</h3>
                }
                return <p key={i}>{para.replace(/\*\*(.*?)\*\*/g, '$1')}</p>
              })}
            </article>

            {/* Sidebar */}
            <aside className="space-y-6">
              <div className="card sticky top-24">
                <h3 className="font-display font-bold text-brand-navy-dark mb-3 text-sm">Book an Independent Survey</h3>
                <p className="text-xs text-brand-text2 leading-relaxed mb-4">
                  Get a professional, unbiased roof assessment. Written report within 48 hours.
                </p>
                <Link href="/contact" className="btn-primary w-full justify-center gap-2 !text-sm mb-3">
                  Book Now <ArrowRight size={14} />
                </Link>
                <a href={`tel:${BUSINESS.phone}`} className="btn-outline w-full justify-center !text-sm !py-2.5">
                  {BUSINESS.phoneDisplay}
                </a>
              </div>

              <div className="card">
                <h3 className="font-display font-bold text-brand-navy-dark mb-4 text-sm">Our Services</h3>
                <ul className="space-y-2.5">
                  {[
                    ['Roof Survey', '/services/roof-survey'],
                    ['Pre-Purchase Survey', '/services/pre-purchase-roof-survey'],
                    ['Landlord Inspection', '/services/landlord-roof-inspection'],
                    ['Condition Report', '/services/roof-condition-report'],
                  ].map(([label, href]) => (
                    <li key={href}>
                      <Link href={href} className="text-sm text-brand-navy hover:text-brand-amber transition-colors flex items-center gap-1.5">
                        → {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related posts */}
      {related.length > 0 && (
        <section className="section-pad bg-brand-surface">
          <div className="container-xl">
            <h2 className="font-display text-2xl font-extrabold text-brand-navy-dark mb-8">More Articles</h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {related.map(p => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="group card-hover flex flex-col">
                  <span className="text-xs font-semibold text-brand-amber mb-2">{p.category}</span>
                  <h3 className="font-display font-bold text-brand-navy-dark mb-2 flex-1 group-hover:text-brand-amber transition-colors">{p.title}</h3>
                  <span className="text-xs text-brand-text3 flex items-center gap-1"><Clock size={10} /> {p.readTime}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABanner />
    </>
  )
}
