import { BUSINESS } from '@/lib/business'
import type { Service } from '@/lib/services'

export function ServiceSchema({ service }: { service: Service }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.shortDesc,
    provider: {
      '@type': 'ProfessionalService',
      name: BUSINESS.name,
      url: BUSINESS.url,
      telephone: BUSINESS.phone,
    },
    areaServed: { '@type': 'Country', name: 'United Kingdom' },
    url: `${BUSINESS.url}/services/${service.slug}`,
    offers: {
      '@type': 'Offer',
      price: service.price.replace('From £', ''),
      priceCurrency: 'GBP',
      description: service.shortDesc,
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
