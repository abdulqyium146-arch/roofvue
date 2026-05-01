export const BUSINESS = {
  name: 'Roofvue',
  legalName: 'Roofvue Ltd',
  tagline: 'Independent Roof Survey Specialists',
  description:
    'Independent roof survey specialists serving home buyers, landlords, homeowners and property investors across the UK. We provide unbiased, professional roof condition assessments and written reports.',
  url: 'https://roofvue.co.uk',
  phone: '+44 333 567 5656',
  phoneDisplay: '0333 567 5656',
  email: 'info@roofvue.co.uk',
  address: {
    streetAddress: 'UK Nationwide',
    addressLocality: 'United Kingdom',
    addressRegion: 'UK',
    addressCountry: 'GB',
  },
  social: {
    facebook:  'https://www.facebook.com/Roofvue/',
    instagram: 'https://www.instagram.com/roofvue/',
    tiktok:    'https://www.tiktok.com/@roofvue',
  },
  openingHours: ['Mo-Fr 08:00-18:00', 'Sa 09:00-16:00'],
  priceRange: '££',
  geo: {
    latitude:  '52.4862',
    longitude: '-1.8904',
  },
  areaServed: [
    'London', 'Manchester', 'Birmingham', 'Leeds', 'Liverpool',
    'Sheffield', 'Bristol', 'Leicester', 'Edinburgh', 'Cardiff',
    'Nottingham', 'Newcastle', 'Southampton', 'Portsmouth',
    'Oxford', 'Cambridge', 'York', 'Brighton',
  ],
} as const

export type Business = typeof BUSINESS
