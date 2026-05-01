export interface FAQItem {
  question: string
  answer: string
}

export const GLOBAL_FAQS: FAQItem[] = [
  {
    question: 'What is a roof survey?',
    answer: 'A roof survey is an independent professional inspection of your roof\'s condition. A qualified surveyor examines all accessible roof elements — tiles, slates, flashings, guttering, fascias, soffits and chimney stacks — and produces a written report with findings, photographic evidence and maintenance recommendations. It is not a repair service; it is an independent assessment.',
  },
  {
    question: 'Do I need a roof survey before buying a house?',
    answer: 'It is strongly advisable. A mortgage valuation or even a full structural survey rarely provides the detailed roof inspection that a property deserves. Roofing problems are among the most expensive defects in any building, and many are not obvious from a quick visual inspection. A dedicated pre-purchase roof survey gives you a clear picture of what you are buying before you exchange contracts.',
  },
  {
    question: 'How much does a roof survey cost in the UK?',
    answer: 'A standard residential roof survey from Roofvue starts from £175. A more detailed roof condition report for insurance or legal use starts from £225. Prices vary based on property size, roof complexity and location. We provide a fixed-price quote upfront with no hidden charges.',
  },
  {
    question: 'What does a roof inspector check?',
    answer: 'Our surveyors check the full roof covering (tiles, slates or felt), ridge and hip tiles, all flashings and valleys, chimney stacks including pointing and flaunching, guttering and downpipes, soffits and fascias, any roof windows or skylights, and visible structural elements. Where loft access is available we also inspect for signs of water ingress, daylight penetration and structural concerns.',
  },
  {
    question: 'How do I know if my roof is damaged?',
    answer: 'Common signs include missing or slipped tiles, visible daylight in the loft, damp patches on ceilings or walls, overflowing gutters, moss or vegetation growth on the roof surface, and cracked or deteriorated mortar around chimneys. However, many roof defects — particularly failing flashings and early-stage water ingress — are not visible without a professional inspection.',
  },
  {
    question: 'How long does a roof survey take?',
    answer: 'Most residential roof surveys take between one and two hours on site. The time depends on the size and complexity of the roof, and whether loft access is available. You will receive your written report by email within 48 hours of the inspection.',
  },
  {
    question: 'Are you independent from roofing contractors?',
    answer: 'Yes, completely. Roofvue is an independent survey company only. We do not carry out any repairs or roofing work, and we have no commercial relationships with contractors. This means our findings are entirely unbiased — we have no interest in finding problems that do not exist, and no reason to downplay issues that do.',
  },
  {
    question: 'Can a roof survey report be used for insurance purposes?',
    answer: 'Yes. Our written reports are professionally prepared and include photographic evidence, condition assessments and maintenance priorities. They are suitable for insurance claims and remortgage purposes. If you need a report for a specific legal or insurance purpose, let us know when booking and we will ensure the report meets your requirements.',
  },
  {
    question: 'Do you use drones for roof inspections?',
    answer: 'Where appropriate and where safe to do so, we use thermal imaging and drone technology to supplement our ground-level inspection. This is particularly useful for large or complex roofs, or where direct access is not possible. All our drone surveys comply with CAA regulations.',
  },
  {
    question: 'How often should a landlord have a roof inspection?',
    answer: 'We recommend a professional roof inspection at least every two years, and annually for older properties, properties with flat roofs, or those in exposed locations. After periods of severe weather, a post-storm inspection is always advisable. Regular documented inspections also provide useful evidence of your maintenance obligations as a landlord.',
  },
]

export const HOME_FAQS: FAQItem[] = GLOBAL_FAQS.slice(0, 7)
