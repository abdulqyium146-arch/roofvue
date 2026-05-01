import { Star } from 'lucide-react'

const TESTIMONIALS = [
  {
    name: 'Sarah M.',
    location: 'Leeds',
    role: 'Home buyer',
    rating: 5,
    text: 'We were about to exchange on a property and had a gut feeling about the roof. Roofvue attended within four days, identified three areas of concern the mortgage surveyor had completely missed, and we used the report to knock £4,500 off the asking price. Absolutely worth every penny.',
  },
  {
    name: 'James R.',
    location: 'Manchester',
    role: 'Landlord, 4 properties',
    rating: 5,
    text: 'I use Roofvue annually for my rental portfolio. Having an independent, documented report for each property has saved me twice now when tenants have made spurious complaints about roof-related damp. The reports are clear, professional and taken seriously.',
  },
  {
    name: 'Priya K.',
    location: 'London',
    role: 'First-time buyer',
    rating: 5,
    text: 'As a first-time buyer I was worried about missing something important. The team were patient explaining everything, the report was jargon-free, and knowing the roof had a clean bill of health gave me real peace of mind before we exchanged.',
  },
  {
    name: 'David T.',
    location: 'Bristol',
    role: 'Property investor',
    rating: 5,
    text: 'I looked at acquiring a block of six Victorian flats. The roof was a concern given the age. Roofvue\'s condition report was detailed enough to give me an accurate maintenance budget and helped me make a confident offer at the right price.',
  },
  {
    name: 'Claire H.',
    location: 'Birmingham',
    role: 'Homeowner',
    rating: 5,
    text: 'A roofer had told me I needed a complete re-roof costing £9,000. I got a second opinion from Roofvue. Their independent survey found two localised repairs needed — total cost around £600. Saved me a fortune and the report was completely honest.',
  },
  {
    name: 'Michael S.',
    location: 'Edinburgh',
    role: 'Buyer — Victorian tenement',
    rating: 5,
    text: 'Buying a tenement flat in Edinburgh, the shared roof was my biggest concern. Roofvue understood the specifics of Scottish property law and produced a report that was directly useful in the conveyancing process. Very professional throughout.',
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="text-brand-amber fill-brand-amber" />
      ))}
    </div>
  )
}

export function Testimonials() {
  return (
    <section className="section-pad bg-brand-surface" aria-labelledby="testimonials-heading">
      <div className="container-xl">
        <div className="text-center mb-12">
          <span className="section-label mb-4">Client Reviews</span>
          <h2 id="testimonials-heading" className="font-display text-3xl md:text-4xl font-extrabold text-brand-navy-dark mt-4 mb-3">
            What Our Clients Say
          </h2>
          <div className="flex items-center justify-center gap-2 mt-2">
            <Stars count={5} />
            <span className="text-sm text-brand-text2 font-medium">4.9/5 from 200+ reviews</span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map(t => (
            <blockquote key={t.name} className="card flex flex-col">
              <Stars count={t.rating} />
              <p className="text-sm text-brand-text2 leading-relaxed mt-4 mb-5 flex-1">
                &#8220;{t.text}&#8221;
              </p>
              <footer className="flex items-center gap-3 pt-4 border-t border-brand-border">
                <div className="w-9 h-9 rounded-full bg-brand-navy flex items-center justify-center text-white text-xs font-bold shrink-0">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-brand-text1">{t.name}</p>
                  <p className="text-xs text-brand-text3">{t.role} · {t.location}</p>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
