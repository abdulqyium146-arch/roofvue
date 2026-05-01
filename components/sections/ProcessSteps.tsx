const DEFAULT_STEPS = [
  {
    step: '01',
    title: 'Book Your Survey',
    desc: 'Call us or use the online form. We\'ll confirm a date and time within 3–5 working days — or sooner if your timeline is tight.',
  },
  {
    step: '02',
    title: 'We Attend the Property',
    desc: 'One of our surveyors carries out a thorough, systematic inspection of the roof and all accessible elements.',
  },
  {
    step: '03',
    title: 'We Prepare Your Report',
    desc: 'A clearly written report with photographic evidence and prioritised findings is prepared the same day.',
  },
  {
    step: '04',
    title: 'You Receive the Report',
    desc: 'Your report is emailed within 48 hours. We\'re happy to discuss the findings over the phone at no extra charge.',
  },
]

interface Props {
  steps?: { step: string; title: string; desc: string }[]
  heading?: string
  subheading?: string
  dark?: boolean
}

export function ProcessSteps({
  steps = DEFAULT_STEPS,
  heading = 'How It Works',
  subheading = 'A straightforward process — from booking to report delivery in as little as 48 hours.',
  dark = false,
}: Props) {
  const bg   = dark ? 'bg-brand-navy-dark' : 'bg-brand-surface'
  const h2   = dark ? 'text-white'         : 'text-brand-navy-dark'
  const sub  = dark ? 'text-white/60'      : 'text-brand-text2'
  const card = dark ? 'bg-white/5 border-white/10 text-white' : 'bg-white border-brand-border'
  const num  = dark ? 'text-brand-amber'   : 'text-brand-navy'
  const body = dark ? 'text-white/60'      : 'text-brand-text2'

  return (
    <section className={`section-pad ${bg}`} aria-labelledby="process-heading">
      <div className="container-xl">
        <div className="text-center mb-12">
          <span className={`section-label mb-4 ${dark ? '!bg-white/10 !text-white' : ''}`}>Our Process</span>
          <h2 id="process-heading" className={`font-display text-3xl md:text-4xl font-extrabold mt-4 mb-4 ${h2}`}>
            {heading}
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${sub}`}>{subheading}</p>
        </div>

        <div className="relative">
          {/* Connector line — desktop only */}
          <div className="hidden lg:block absolute top-10 left-[calc(12.5%+1.5rem)] right-[calc(12.5%+1.5rem)] h-px bg-brand-border" aria-hidden="true" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map(({ step, title, desc }) => (
              <div key={step} className={`rounded-2xl border p-6 ${card}`}>
                <div className={`font-display font-extrabold text-4xl leading-none mb-4 ${num}`}>
                  {step}
                </div>
                <h3 className={`font-display font-bold text-base mb-2 ${dark ? 'text-white' : 'text-brand-navy-dark'}`}>
                  {title}
                </h3>
                <p className={`text-sm leading-relaxed ${body}`}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
