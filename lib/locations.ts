export interface Location {
  slug: string
  name: string
  county: string
  region: string
  metaTitle: string
  metaDescription: string
  h1: string
  intro: string
  whySection: string
  nearbyAreas: string[]
  faqs: { question: string; answer: string }[]
}

export const LOCATIONS: Location[] = [
  {
    slug: 'london',
    name: 'London',
    county: 'Greater London',
    region: 'South East England',
    metaTitle: 'Roof Survey London | Independent Roof Inspection | Roofvue',
    metaDescription: 'Independent roof surveys across London. Pre-purchase inspections, landlord assessments and condition reports. Professional written report within 48 hours. Book Roofvue.',
    h1: 'Independent Roof Surveys Across London',
    intro: 'London\'s housing stock ranges from Victorian terraces to modern flats — and every roof type carries its own maintenance challenges. Whether you\'re buying in Islington, managing rentals in Croydon, or dealing with a persistent leak in Hackney, Roofvue provides independent roof surveys with no contractor involvement and no hidden agenda.',
    whySection: 'London landlords and home buyers face a specific challenge: the density of building work means roof problems can be masked by recent cosmetic repairs. Our surveyors are experienced with the full range of London roof types — clay and concrete tiles, slates, EPDM flat roofs and lead-covered mansard roofs — and know exactly what to look for.',
    nearbyAreas: ['North London', 'South London', 'East London', 'West London', 'Central London', 'Croydon', 'Bromley', 'Barnet', 'Ealing', 'Hackney'],
    faqs: [
      { question: 'Do you cover all London boroughs?', answer: 'Yes. We cover all 32 London boroughs and the City of London, from Havering in the east to Hillingdon in the west.' },
      { question: 'How quickly can you attend a London property?', answer: 'For most London areas we can attend within 3–5 working days. Central and Inner London properties are typically available sooner.' },
      { question: 'Do you survey mansion blocks and flats?', answer: 'Yes. We can survey the communal roof of a mansion block or purpose-built flat. We work with freeholders, management companies and residents\' associations.' },
    ],
  },
  {
    slug: 'manchester',
    name: 'Manchester',
    county: 'Greater Manchester',
    region: 'North West England',
    metaTitle: 'Roof Survey Manchester | Independent Roof Inspection | Roofvue',
    metaDescription: 'Independent roof surveys in Manchester and Greater Manchester. Pre-purchase, landlord and condition surveys. Written report within 48 hours. Book Roofvue today.',
    h1: 'Independent Roof Surveys in Manchester',
    intro: 'Manchester\'s wet climate makes roof condition a genuine priority for anyone buying or managing property in the area. Roofvue provides independent roof surveys across Greater Manchester — from Victorian terraces in Salford to new-builds in Didsbury — giving landlords and buyers an honest, unbiased picture of what they\'re dealing with.',
    whySection: 'Greater Manchester\'s property market moves quickly, and buyers can feel pressure to exchange before adequate checks are done. A dedicated roof survey from Roofvue gives you time-specific findings so you can negotiate or plan with confidence — even in a fast-moving market.',
    nearbyAreas: ['Salford', 'Stockport', 'Bolton', 'Oldham', 'Rochdale', 'Bury', 'Wigan', 'Trafford', 'Tameside', 'Didsbury'],
    faqs: [
      { question: 'Do you cover all areas of Greater Manchester?', answer: 'Yes. We cover the full Greater Manchester area including all ten metropolitan boroughs.' },
      { question: 'Manchester has a lot of terraced housing — do you survey those?', answer: 'Yes. We regularly survey terrace properties including mid-terrace roofs where access can be more limited. Our surveyors use binoculars, telescopic poles and drones where needed.' },
    ],
  },
  {
    slug: 'birmingham',
    name: 'Birmingham',
    county: 'West Midlands',
    region: 'Midlands',
    metaTitle: 'Roof Survey Birmingham | Independent Roof Inspection | Roofvue',
    metaDescription: 'Professional independent roof surveys in Birmingham. Suitable for home buyers, landlords and property investors. Full written report. Book Roofvue.',
    h1: 'Independent Roof Surveys in Birmingham',
    intro: 'From the Victorian redbrick terraces of Bournville to the new-build estates of Solihull, Birmingham\'s housing stock is varied — and so are the roofing problems that can arise. Roofvue provides independent roof surveys across Birmingham and the West Midlands, giving buyers and landlords a clear, unbiased assessment they can rely on.',
    whySection: 'Birmingham\'s large private rental sector means many landlords are managing properties they don\'t regularly visit. Our independent inspections give landlords documented evidence of their property\'s condition and help them identify maintenance needs before tenants raise issues.',
    nearbyAreas: ['Solihull', 'Sutton Coldfield', 'Coventry', 'Wolverhampton', 'Walsall', 'Dudley', 'Sandwell', 'Bromsgrove', 'Lichfield', 'Tamworth'],
    faqs: [
      { question: 'Do you cover the whole West Midlands?', answer: 'Yes. We cover Birmingham and the wider West Midlands including Coventry, Wolverhampton, Walsall and Dudley.' },
      { question: 'Can you survey HMO properties in Birmingham?', answer: 'Yes. We regularly work with landlords who operate HMOs and can provide documentation suitable for licensing applications.' },
    ],
  },
  {
    slug: 'leeds',
    name: 'Leeds',
    county: 'West Yorkshire',
    region: 'Yorkshire',
    metaTitle: 'Roof Survey Leeds | Independent Roof Inspection West Yorkshire | Roofvue',
    metaDescription: 'Independent roof surveys in Leeds and West Yorkshire. Pre-purchase, landlord and condition reports. Unbiased written report within 48 hours. Book Roofvue.',
    h1: 'Independent Roof Surveys in Leeds & West Yorkshire',
    intro: 'Leeds has one of the most active property markets in the north of England — which means buyers need to move quickly but also carefully. Roofvue provides independent roof surveys across Leeds and West Yorkshire, giving you the detail you need to buy with confidence or manage your portfolio effectively.',
    whySection: 'Yorkshire stone properties are built to last, but stone slate roofs and natural stone copings require specialist attention. Our surveyors understand the specific characteristics of Yorkshire\'s older housing stock and can assess both traditional and modern roof coverings accurately.',
    nearbyAreas: ['Bradford', 'Wakefield', 'Harrogate', 'York', 'Huddersfield', 'Halifax', 'Dewsbury', 'Wetherby', 'Ilkley', 'Keighley'],
    faqs: [
      { question: 'Do you survey stone-built properties in Leeds?', answer: 'Yes. We have experience surveying traditional Yorkshire stone properties including those with natural stone slate roofs and stone copings.' },
      { question: 'How quickly can you attend in Leeds?', answer: 'We typically attend within 3–5 working days across the Leeds area.' },
    ],
  },
  {
    slug: 'liverpool',
    name: 'Liverpool',
    county: 'Merseyside',
    region: 'North West England',
    metaTitle: 'Roof Survey Liverpool | Independent Roof Inspection Merseyside | Roofvue',
    metaDescription: 'Independent roof surveys in Liverpool and Merseyside. Pre-purchase inspections and landlord assessments. Written report within 48 hours. Book Roofvue.',
    h1: 'Independent Roof Surveys in Liverpool & Merseyside',
    intro: 'Liverpool\'s exposed coastal location and large Victorian housing stock mean roofs take a harder beating here than in many parts of the UK. Roofvue provides independent roof surveys across Liverpool and Merseyside, helping buyers and landlords understand the true condition of properties before committing.',
    whySection: 'Merseyside\'s rental market is significant, with a high proportion of terraced and semi-detached properties that have been subdivided or converted. Our surveyors are experienced in identifying past structural changes that may have affected roof integrity.',
    nearbyAreas: ['Birkenhead', 'Wirral', 'Southport', 'St Helens', 'Knowsley', 'Sefton', 'Halton', 'Chester', 'Warrington', 'Bootle'],
    faqs: [
      { question: 'Do you cover the Wirral?', answer: 'Yes. We cover the full Merseyside region including the Wirral Peninsula, Birkenhead and Chester.' },
      { question: 'What types of roof are common in Liverpool?', answer: 'Liverpool predominantly has clay or concrete tile roofs on Victorian and Edwardian terraces, with a significant number of properties that have been re-roofed with modern concrete tiles. We survey all types.' },
    ],
  },
  {
    slug: 'sheffield',
    name: 'Sheffield',
    county: 'South Yorkshire',
    region: 'Yorkshire',
    metaTitle: 'Roof Survey Sheffield | Independent Roof Inspection South Yorkshire | Roofvue',
    metaDescription: 'Independent roof surveys in Sheffield and South Yorkshire. Buyers, landlords and homeowners. Clear written report within 48 hours. Book with Roofvue.',
    h1: 'Independent Roof Surveys in Sheffield & South Yorkshire',
    intro: 'Sheffield\'s steep topography and mix of Victorian stone terraces, inter-war semis and modern estates means roofing challenges here vary considerably from street to street. Roofvue provides independent, professional roof surveys across Sheffield and South Yorkshire.',
    whySection: 'Sheffield is a city of hills — which means many properties have complex roof geometries with multiple pitches, valleys and abutments. Our surveyors are equipped to assess these more complex roof structures thoroughly.',
    nearbyAreas: ['Rotherham', 'Barnsley', 'Doncaster', 'Chesterfield', 'Worksop', 'Stocksbridge', 'Chapeltown', 'Hillsborough', 'Ecclesall', 'Abbeydale'],
    faqs: [
      { question: 'Do you survey properties in hilly areas of Sheffield?', answer: 'Yes. We survey properties across all of Sheffield\'s varied terrain. Access to steeply pitched roofs may require additional equipment.' },
    ],
  },
  {
    slug: 'bristol',
    name: 'Bristol',
    county: 'Bristol',
    region: 'South West England',
    metaTitle: 'Roof Survey Bristol | Independent Roof Inspection South West | Roofvue',
    metaDescription: 'Independent roof surveys in Bristol and the South West. Pre-purchase and landlord inspections. Professional written report within 48 hours. Book Roofvue.',
    h1: 'Independent Roof Surveys in Bristol & the South West',
    intro: 'Bristol\'s booming property market and wide range of property types — from Georgian townhouses in Clifton to converted warehouses in Harbourside — make independent roof surveys particularly valuable. Roofvue covers Bristol and the wider South West, providing clear, unbiased reports for buyers and landlords.',
    whySection: 'Bristol has a large student and rental market, with many Victorian properties that have been converted into flats. Communal roof inspections for leasehold flat owners are a key part of our Bristol service.',
    nearbyAreas: ['Bath', 'Weston-super-Mare', 'Swindon', 'Gloucester', 'Cheltenham', 'Taunton', 'Exeter', 'Newport', 'Cardiff', 'Chippenham'],
    faqs: [
      { question: 'Do you survey Georgian and Victorian properties in Bristol?', answer: 'Yes. We regularly survey Bristol\'s older housing stock including Georgian terrace properties with stone slate or old clay plain tile roofs.' },
      { question: 'Can you survey a flat within a converted Victorian house?', answer: 'Yes. We can survey the communal roof on behalf of a leaseholder, freeholder or management company.' },
    ],
  },
  {
    slug: 'edinburgh',
    name: 'Edinburgh',
    county: 'City of Edinburgh',
    region: 'Scotland',
    metaTitle: 'Roof Survey Edinburgh | Independent Roof Inspection Scotland | Roofvue',
    metaDescription: 'Independent roof surveys in Edinburgh and Central Scotland. Pre-purchase and landlord roof inspections. Written report within 48 hours. Book Roofvue.',
    h1: 'Independent Roof Surveys in Edinburgh & Scotland',
    intro: 'Edinburgh\'s stone tenements, New Town Georgian properties and Victorian villas present some of the most technically interesting roofing challenges in the UK. Roofvue provides independent roof surveys across Edinburgh and Central Scotland for buyers, landlords and homeowners.',
    whySection: 'Scottish property law differs from England and Wales — particularly around missives and the conveyancing process. Our reports are prepared to a standard suitable for use in Scottish property transactions.',
    nearbyAreas: ['Glasgow', 'Livingston', 'Falkirk', 'Stirling', 'Dunfermline', 'Kirkcaldy', 'Perth', 'Dundee', 'East Lothian', 'Midlothian'],
    faqs: [
      { question: 'Are your reports suitable for Scottish conveyancing?', answer: 'Yes. Our reports are professionally written and provide the detail required for use in Scottish property transactions.' },
      { question: 'Do you survey tenement properties in Edinburgh?', answer: 'Yes. We survey Edinburgh tenements and can assess communal roofs on behalf of individual flat owners or factors.' },
    ],
  },
  {
    slug: 'cardiff',
    name: 'Cardiff',
    county: 'Cardiff',
    region: 'Wales',
    metaTitle: 'Roof Survey Cardiff | Independent Roof Inspection Wales | Roofvue',
    metaDescription: 'Independent roof surveys in Cardiff and South Wales. Pre-purchase inspections, landlord surveys and condition reports. Book Roofvue today.',
    h1: 'Independent Roof Surveys in Cardiff & South Wales',
    intro: 'Cardiff\'s mix of Victorian terraces, Edwardian villas and modern developments means roof types and maintenance needs vary considerably. Roofvue provides independent surveys across Cardiff and South Wales, helping home buyers, landlords and homeowners make well-informed property decisions.',
    whySection: 'Wales receives higher rainfall than most of England, making roof condition particularly important for long-term property maintenance. Our surveyors are experienced with Welsh slate — one of the world\'s finest roofing materials — and the challenges of maintaining it.',
    nearbyAreas: ['Newport', 'Swansea', 'Barry', 'Bridgend', 'Pontypridd', 'Caerphilly', 'Penarth', 'Cowbridge', 'Merthyr Tydfil', 'Monmouth'],
    faqs: [
      { question: 'Do you survey properties with Welsh slate roofs?', answer: 'Yes. We have specific experience with Welsh slate roofs, which require careful assessment due to their age and the difficulty of sourcing matching replacement slates.' },
      { question: 'Do you cover all of South Wales?', answer: 'Yes. We cover Cardiff and the wider South Wales region from Newport in the east to Swansea in the west.' },
    ],
  },
  {
    slug: 'nottingham',
    name: 'Nottingham',
    county: 'Nottinghamshire',
    region: 'East Midlands',
    metaTitle: 'Roof Survey Nottingham | Independent Roof Inspection East Midlands | Roofvue',
    metaDescription: 'Independent roof surveys in Nottingham and the East Midlands. Pre-purchase, landlord and condition surveys. Written report in 48 hours. Book Roofvue.',
    h1: 'Independent Roof Surveys in Nottingham & the East Midlands',
    intro: 'Nottingham has one of the highest concentrations of rental properties in the UK, particularly around the universities. Roofvue provides independent roof surveys across Nottingham and the East Midlands, helping landlords stay on top of maintenance and buyers assess the true condition of their potential new home.',
    whySection: 'Nottingham\'s large HMO sector means many properties have been subdivided or altered over the years. Our surveyors are experienced at identifying alterations that may have compromised roof integrity.',
    nearbyAreas: ['Derby', 'Leicester', 'Loughborough', 'Mansfield', 'Newark', 'Grantham', 'Beeston', 'West Bridgford', 'Arnold', 'Hucknall'],
    faqs: [
      { question: 'Do you survey HMO properties in Nottingham?', answer: 'Yes. We regularly work with Nottingham landlords operating HMOs and can provide documentation suitable for licensing.' },
    ],
  },
]

export function getLocationBySlug(slug: string): Location | undefined {
  return LOCATIONS.find(l => l.slug === slug)
}

export function generateStaticParams() {
  return LOCATIONS.map(l => ({ slug: l.slug }))
}
