'use client'

import { useForm } from 'react-hook-form'
import { useState } from 'react'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { SERVICES } from '@/lib/services'

interface FormData {
  name: string
  phone: string
  email: string
  postcode: string
  service: string
  message: string
}

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading]     = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>()

  async function onSubmit(data: FormData) {
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    console.log('Form:', data)
    setLoading(false)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-brand-success/30 bg-brand-success/5 p-8 text-center">
        <CheckCircle2 size={40} className="text-brand-success mx-auto mb-4" />
        <h3 className="font-display font-bold text-xl text-brand-navy-dark mb-2">Enquiry Received</h3>
        <p className="text-brand-text2">
          Thank you — we will be in touch within one working day to confirm your booking and availability.
        </p>
      </div>
    )
  }

  const field = 'block w-full rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm text-brand-text1 placeholder:text-brand-text3 focus:outline-none focus:border-brand-navy focus:ring-2 focus:ring-brand-navy/10 transition-colors'
  const errMsg = 'text-xs text-brand-danger mt-1'

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-brand-text1 mb-1.5" htmlFor="name">Full Name *</label>
          <input id="name" type="text" className={field} placeholder="Jane Smith"
            {...register('name', { required: 'Please enter your name' })} />
          {errors.name && <p className={errMsg}>{errors.name.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-brand-text1 mb-1.5" htmlFor="phone">Phone Number *</label>
          <input id="phone" type="tel" className={field} placeholder="07700 900000"
            {...register('phone', { required: 'Please enter your phone number' })} />
          {errors.phone && <p className={errMsg}>{errors.phone.message}</p>}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-brand-text1 mb-1.5" htmlFor="email">Email Address *</label>
          <input id="email" type="email" className={field} placeholder="jane@example.com"
            {...register('email', {
              required: 'Please enter your email',
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Please enter a valid email' },
            })} />
          {errors.email && <p className={errMsg}>{errors.email.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-brand-text1 mb-1.5" htmlFor="postcode">Property Postcode *</label>
          <input id="postcode" type="text" className={field} placeholder="SW1A 1AA"
            {...register('postcode', { required: 'Please enter the property postcode' })} />
          {errors.postcode && <p className={errMsg}>{errors.postcode.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-brand-text1 mb-1.5" htmlFor="service">Survey Type</label>
        <select id="service" className={field} {...register('service')}>
          <option value="">Select a survey type (optional)</option>
          {SERVICES.map(s => (
            <option key={s.slug} value={s.slug}>{s.name}</option>
          ))}
          <option value="unsure">Not sure — please advise</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-brand-text1 mb-1.5" htmlFor="message">Additional Information</label>
        <textarea id="message" rows={4} className={field} placeholder="Any further details about the property or your situation..."
          {...register('message')} />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn-primary w-full justify-center gap-2 !text-base !py-4 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? (
          <><Loader2 size={18} className="animate-spin" /> Sending…</>
        ) : (
          'Send Enquiry'
        )}
      </button>

      <p className="text-xs text-center text-brand-text3">
        We typically respond within one working day. Your details are used only to respond to your enquiry.
      </p>
    </form>
  )
}
