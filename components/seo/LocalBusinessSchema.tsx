import { BUSINESS } from '@/lib/business'

interface Props {
  pageUrl?: string
}

export function LocalBusinessSchema({ pageUrl }: Props) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${BUSINESS.url}/#business`,
    name: BUSINESS.name,
    url: pageUrl ?? BUSINESS.url,
    telephone: BUSINESS.phone,
    email: BUSINESS.email,
    description: BUSINESS.description,
    priceRange: BUSINESS.priceRange,
    address: { '@type': 'PostalAddress', addressCountry: 'GB' },
    areaServed: BUSINESS.areaServed.map(name => ({ '@type': 'Place', name })),
    sameAs: Object.values(BUSINESS.social),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
