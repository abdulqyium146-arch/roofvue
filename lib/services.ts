export interface Service {
  slug: string
  name: string
  shortDesc: string
  longDesc: string
  icon: string
  price: string
  duration: string
  metaTitle: string
  metaDescription: string
  h1: string
  intro: string
  benefits: string[]
  whatWeCheck: string[]
  process: { step: string; title: string; desc: string }[]
  faqs: { question: string; answer: string }[]
  targetAudience: string[]
}

export const SERVICES: Service[] = [
  {
    slug: 'roof-survey',
    name: 'Roof Survey',
    shortDesc: 'A thorough, independent inspection of your roof with a full written report. Ideal before buying, selling or after storm damage.',
    longDesc: 'Our standard roof survey covers every accessible element of your roof — tiles, slates, flashings, guttering, soffits, fascias and chimney stacks where present. You receive a clear, jargon-free written report with photographic evidence and priority recommendations.',
    icon: 'ClipboardList',
    price: 'From £175',
    duration: '1–2 hours on site',
    metaTitle: 'Roof Survey UK | Independent Roof Inspection & Written Report | Roofvue',
    metaDescription: 'Professional independent roof surveys across the UK. Full written report with photos and priority recommendations. Ideal for home buyers, landlords and homeowners. Book today.',
    h1: 'Independent Roof Surveys with Full Written Reports',
    intro: 'A roof survey from Roofvue gives you an honest, independent assessment of your roof\'s current condition — with no sales agenda and no contractor ties. Whether you\'re buying a property, maintaining a rental or simply want peace of mind, our written reports give you the clarity to make informed decisions.',
    benefits: [
      'Fully independent — we don\'t carry out repairs, so our findings are always unbiased',
      'Clear written report delivered within 48 hours',
      'Photographic evidence for every finding',
      'Priority grading: immediate, medium-term and advisory items',
      'Suitable for insurance claims, mortgage surveys and conveyancing',
      'Nationwide UK coverage with local surveyors',
    ],
    whatWeCheck: [
      'Roof covering — tiles, slates or flat roof membrane condition',
      'Ridge and hip tiles — pointing, bedding and security',
      'Flashings — lead, zinc or mortar around chimneys and abutments',
      'Guttering and downpipes — blockages, damage and security',
      'Soffits, fascias and bargeboards — rot, paint failure and gaps',
      'Chimney stacks — mortar, pointing, flaunching and pots',
      'Roof structure — visible signs of sagging, spread or deflection',
      'Valley gutters — condition of lead or fibre valley linings',
      'Roof windows and skylights — seals and flashings',
    ],
    process: [
      { step: '01', title: 'Book your survey', desc: 'Call or use our online form. We\'ll confirm a date and time that suits you, usually within 3–5 working days.' },
      { step: '02', title: 'On-site inspection', desc: 'One of our surveyors attends the property, carries out a thorough inspection and takes detailed photographs.' },
      { step: '03', title: 'Report preparation', desc: 'We prepare your written report with clear findings, photographic evidence and prioritised recommendations.' },
      { step: '04', title: 'Report delivery', desc: 'Your report is emailed to you within 48 hours. We\'re available to discuss the findings over the phone.' },
    ],
    faqs: [
      {
        question: 'What is included in a roof survey report?',
        answer: 'Our report covers the condition of all accessible roof elements: tiles or slates, ridge, hip and valley areas, flashings, chimney stacks, guttering, soffits and fascias. Each item is graded by priority — immediate action required, medium-term maintenance, or advisory note — along with supporting photographs.',
      },
      {
        question: 'Do you carry out repairs after the survey?',
        answer: 'No. Roofvue is an independent survey company only. We do not carry out repairs or have any commercial relationship with roofing contractors. This keeps our findings completely unbiased.',
      },
      {
        question: 'How long does a roof survey take?',
        answer: 'Most residential roof surveys take between one and two hours on site, depending on property size and complexity. Larger or more complex roofs may take longer.',
      },
      {
        question: 'Can I use the report for a mortgage or insurance claim?',
        answer: 'Yes. Our written reports are detailed professional documents suitable for insurance claims, remortgage applications and conveyancing purposes. We recommend confirming with your specific lender or insurer.',
      },
    ],
    targetAudience: ['Home buyers', 'Homeowners', 'Property investors', 'Estate agents'],
  },

  {
    slug: 'roof-condition-report',
    name: 'Roof Condition Report',
    shortDesc: 'A detailed written assessment of your roof\'s overall condition — designed for insurance, legal, planning or property management purposes.',
    longDesc: 'Our roof condition report goes beyond a standard inspection to provide a formal, professionally written document suitable for legal proceedings, insurance claims, planning applications or property management records. Includes full photographic evidence, condition ratings and estimated remaining lifespan where assessable.',
    icon: 'FileText',
    price: 'From £225',
    duration: '2–3 hours on site',
    metaTitle: 'Roof Condition Report UK | Professional Roof Assessment | Roofvue',
    metaDescription: 'Formal roof condition reports for insurance, legal and property management use. Independent, photographic, professionally written. Nationwide UK coverage. Book with Roofvue.',
    h1: 'Professional Roof Condition Reports for Insurance & Legal Use',
    intro: 'When you need more than a basic inspection — for an insurance claim, a legal dispute, a planning application or a formal property record — our Roof Condition Report delivers a comprehensive, professionally written document that stands up to scrutiny.',
    benefits: [
      'Formal written document suitable for insurance, legal and planning use',
      'Condition ratings for each roof element',
      'Estimated remaining lifespan where assessable',
      'Photographic schedule referenced throughout',
      'Material and construction identification',
      'Delivered as a PDF within 48–72 hours',
    ],
    whatWeCheck: [
      'Full structural and surface assessment of all roof coverings',
      'Waterproofing integrity — flashings, valleys, abutments',
      'Drainage efficiency — gutters, downpipes and flat roof outlets',
      'Signs of past or current water ingress',
      'Evidence of previous repairs and their quality',
      'Condition of all timber elements visible from inspection level',
      'Estimated age and remaining service life of roof coverings',
    ],
    process: [
      { step: '01', title: 'Enquire and book', desc: 'Tell us your reason for the report — insurance, legal, sale, or maintenance — so we can tailor our documentation accordingly.' },
      { step: '02', title: 'Site inspection', desc: 'Our surveyor inspects all accessible roof elements and records findings with dated photographs.' },
      { step: '03', title: 'Report writing', desc: 'A formal condition report is written, cross-referenced with photographs and condition grades.' },
      { step: '04', title: 'Delivery and follow-up', desc: 'You receive the PDF report within 72 hours. A surveyor is available to discuss any questions.' },
    ],
    faqs: [
      {
        question: 'Is a roof condition report the same as a roof survey?',
        answer: 'Not quite. A roof survey is typically used to understand the current condition before making maintenance or purchase decisions. A roof condition report is a more formal document, written for a specific purpose — insurance, legal proceedings, planning or property records — and carries greater detail and formality.',
      },
      {
        question: 'Will the report be accepted by my insurance company?',
        answer: 'Our reports are professionally written and provide the detail most insurers require. We recommend checking with your insurer before booking, as acceptance criteria can vary.',
      },
      {
        question: 'Can you provide a report for a flat roof?',
        answer: 'Yes. We survey all roof types including felt, EPDM, GRP fibreglass, and asphalt flat roofs, and can include these in condition reports.',
      },
    ],
    targetAudience: ['Landlords', 'Property investors', 'Solicitors', 'Insurance claimants'],
  },

  {
    slug: 'pre-purchase-roof-survey',
    name: 'Pre-Purchase Roof Survey',
    shortDesc: 'Know the true condition of a roof before you exchange contracts. Avoid costly surprises after you\'ve moved in.',
    longDesc: 'A pre-purchase roof survey is one of the most valuable investments a home buyer can make. Standard mortgage valuations rarely flag roofing problems in adequate detail. Our independent survey gives you a clear picture of what you\'re buying — so you can negotiate, budget, or walk away with confidence.',
    icon: 'Home',
    price: 'From £175',
    duration: '1–2 hours on site',
    metaTitle: 'Pre-Purchase Roof Survey UK | Roof Inspection Before Buying a House | Roofvue',
    metaDescription: 'Independent pre-purchase roof surveys for home buyers across the UK. Discover hidden roof defects before you exchange contracts. Clear written report within 48 hours.',
    h1: 'Pre-Purchase Roof Surveys for Home Buyers',
    intro: 'Your mortgage surveyor\'s report covers a lot of ground — but roofs rarely get the detailed attention they deserve. A dedicated pre-purchase roof survey from Roofvue gives you independent, expert eyes on the roof before you commit. If there are problems, you\'ll know exactly what they are and what they\'re likely to cost.',
    benefits: [
      'Uncovers defects your mortgage survey may miss',
      'Gives you grounds to renegotiate the purchase price',
      'Helps you budget for future maintenance costs',
      'Written report suitable for your solicitor',
      'Attended by an independent surveyor — no contractor sales pitch',
      'Fast turnaround — report within 48 hours of inspection',
    ],
    whatWeCheck: [
      'Overall condition and age of roof coverings',
      'Missing, slipped or cracked tiles and slates',
      'Condition of all flashings, valleys and abutments',
      'Chimney stacks — pointing, flaunching and structural condition',
      'Guttering condition and signs of persistent overflow',
      'Evidence of past water ingress inside the loft (where accessible)',
      'Quality of previous repairs',
      'Soffits, fascias and bargeboards',
    ],
    process: [
      { step: '01', title: 'Book ahead of exchange', desc: 'Order your survey before exchange of contracts so you have time to act on the findings.' },
      { step: '02', title: 'Coordinate access', desc: 'We liaise directly with the estate agent or vendor to arrange access — you don\'t need to be present.' },
      { step: '03', title: 'Thorough inspection', desc: 'Our surveyor inspects the roof and records all findings photographically.' },
      { step: '04', title: 'Clear written report', desc: 'You receive a report within 48 hours with findings, priorities and, where possible, indicative cost ranges.' },
    ],
    faqs: [
      {
        question: 'Do I need a roof survey if I\'m already having a full structural survey?',
        answer: 'A full structural survey covers the whole property but a surveyor can only spend a limited amount of time on each element. A dedicated roof survey provides a much more detailed inspection of one of the most expensive and weather-exposed parts of the building.',
      },
      {
        question: 'Can you access the loft as part of the survey?',
        answer: 'If the vendor provides access to the loft space, we will inspect it for signs of water ingress, daylight penetration, structural condition and insulation. We cannot open locked loft hatches.',
      },
      {
        question: 'What happens if the survey finds problems?',
        answer: 'That is exactly what the survey is for. You can use the findings to negotiate a price reduction, ask the vendor to carry out remedial works before exchange, or make an informed decision to proceed — or not. The choice is yours.',
      },
      {
        question: 'How soon can you carry out the survey?',
        answer: 'We typically attend within 3–5 working days of booking. If your exchange deadline is tight, contact us and we will do our best to accommodate you.',
      },
    ],
    targetAudience: ['Home buyers', 'First-time buyers', 'Property investors', 'Solicitors'],
  },

  {
    slug: 'landlord-roof-inspection',
    name: 'Landlord Roof Inspection',
    shortDesc: 'Protect your rental property and your tenants. Regular roof inspections help landlords meet their legal duties and avoid emergency repair costs.',
    longDesc: 'Landlords have a legal obligation to maintain properties in a safe and habitable condition. A roof in poor repair can lead to water ingress, damp, mould and — in the worst cases — structural problems. Our landlord roof inspection service provides regular, documented assessments to help you stay on top of maintenance and evidence your duty of care.',
    icon: 'Building2',
    price: 'From £150',
    duration: '1–1.5 hours on site',
    metaTitle: 'Landlord Roof Inspection UK | Rental Property Roof Survey | Roofvue',
    metaDescription: 'Independent roof inspections for landlords across the UK. Document your property\'s condition, meet your legal duty of care and prevent costly emergency repairs. Book online.',
    h1: 'Roof Inspections for Landlords and Rental Properties',
    intro: 'A roof problem in a rental property can escalate quickly — from a handful of loose tiles to a tenant\'s ceiling coming in. Regular independent inspections help you catch issues early, evidence your maintenance obligations and avoid the kind of emergency costs that hurt margins. Our landlord inspection service is straightforward, affordable and fully documented.',
    benefits: [
      'Documents your duty of care as a landlord',
      'Identifies maintenance issues before they become emergencies',
      'Independent report — not from a contractor with an interest in finding work',
      'Suitable for portfolio landlords with multiple properties',
      'Helps satisfy letting agent inspection requirements',
      'Annual inspection packages available',
    ],
    whatWeCheck: [
      'Overall roof condition and integrity',
      'Any tiles, slates or coverings that are loose, missing or damaged',
      'Flashings and seals at all junctions',
      'Guttering — blockages, damage and fixings',
      'Signs of moss, algae or vegetation growth',
      'Chimney and stack condition where applicable',
      'Evidence of water penetration or staining at eaves',
    ],
    process: [
      { step: '01', title: 'Book your inspection', desc: 'Single property or portfolio booking available. We can coordinate with your tenants or letting agent.' },
      { step: '02', title: 'On-site inspection', desc: 'Our surveyor carries out a full roof assessment, working around tenant occupation where needed.' },
      { step: '03', title: 'Written report', desc: 'You receive a documented report with photographic evidence and maintenance priority grading.' },
      { step: '04', title: 'Ongoing record', desc: 'Keep your reports as an annual property maintenance record — useful evidence if a dispute ever arises.' },
    ],
    faqs: [
      {
        question: 'How often should a landlord have the roof inspected?',
        answer: 'We recommend at least every two years for most properties, or annually for older roofs, properties in exposed locations, or where tenants have previously reported issues. After significant storm events, an interim inspection is always worth considering.',
      },
      {
        question: 'Can you inspect multiple properties in the same day?',
        answer: 'Yes. If your properties are in the same area, we can often schedule multiple inspections in a single visit to reduce costs. Contact us to discuss your portfolio.',
      },
      {
        question: 'Will you deal directly with my tenant or letting agent?',
        answer: 'Absolutely. If you prefer, we can coordinate access directly with your tenant or letting agent and send the report directly to you.',
      },
    ],
    targetAudience: ['Landlords', 'Property managers', 'Letting agents', 'Portfolio investors'],
  },
]

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find(s => s.slug === slug)
}

export function generateStaticParams() {
  return SERVICES.map(s => ({ slug: s.slug }))
}
