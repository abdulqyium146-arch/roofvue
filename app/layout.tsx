import type { Metadata, Viewport } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { BUSINESS } from '@/lib/business'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  weight: ['500', '600', '700', '800'],
  display: 'swap',
})

export const viewport: Viewport = {
  themeColor: '#0F2D52',
  colorScheme: 'light',
}

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.url),
  title: {
    default: 'Roofvue | Independent Roof Surveys & Condition Reports UK',
    template: '%s | Roofvue',
  },
  description: 'Independent roof survey specialists serving home buyers, landlords and property investors across the UK. Unbiased written reports within 48 hours. Book online.',
  keywords: [
    'roof survey UK', 'independent roof surveyor', 'roof condition report UK',
    'roof inspection before buying house', 'pre-purchase roof survey',
    'landlord roof inspection', 'roof assessment UK', 'roof defect report',
  ],
  authors: [{ name: 'Roofvue', url: BUSINESS.url }],
  creator: 'Roofvue',
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: BUSINESS.url,
    siteName: BUSINESS.name,
    title: 'Roofvue | Independent Roof Surveys & Condition Reports UK',
    description: 'Independent roof survey specialists. Unbiased written reports for home buyers, landlords and property investors across the UK.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Roofvue — Independent Roof Survey Specialists' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Roofvue | Independent Roof Surveys UK',
    description: 'Independent roof survey specialists. Written reports within 48 hours.',
    images: ['/og-image.png'],
  },
  alternates: { canonical: BUSINESS.url },
}

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${BUSINESS.url}/#business`,
  name: BUSINESS.name,
  description: BUSINESS.description,
  url: BUSINESS.url,
  telephone: BUSINESS.phone,
  email: BUSINESS.email,
  priceRange: BUSINESS.priceRange,
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday'], opens: '08:00', closes: '18:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '09:00', closes: '16:00' },
  ],
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'GB',
  },
  areaServed: BUSINESS.areaServed.map(name => ({ '@type': 'Place', name })),
  sameAs: Object.values(BUSINESS.social),
  knowsAbout: ['Roof Surveys', 'Roof Condition Reports', 'Pre-Purchase Roof Inspections', 'Landlord Roof Inspections'],
  hasMap: 'https://www.google.com/maps',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${plusJakarta.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 btn-primary">
          Skip to main content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
