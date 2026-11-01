import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, MessageCircle, Link as LinkIcon, Send, Loader2 } from 'lucide-react'
import { company } from '../../data/company.js'
import contactImg from '../../assets/hero/contact.webp'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

// Set to false to show the photo in its original colors.
const CONTACT_IMAGE_GRAYSCALE = true

export default function Contact() {
  const items = []
  if (company.phone) items.push({ icon: Phone, label: 'Phone', value: company.phone })
  if (company.email) items.push({ icon: Mail, label: 'Email', value: company.email })
  if (company.address) items.push({ icon: MapPin, label: 'Address', value: company.address })
  if (company.workingHours) items.push({ icon: Clock, label: 'Working Hours', value: company.workingHours })
  if (company.whatsapp) items.push({ icon: MessageCircle, label: 'WhatsApp', value: company.whatsapp })

  const socialEntries =
    company.social && typeof company.social === 'object'
      ? Object.entries(company.social).filter(([, v]) => v)
      : []

  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '', website: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required.'
    else if (form.name.trim().length > 100) e.name = 'Name must be 100 characters or fewer.'
    if (!form.email.trim()) e.email = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = 'Please enter a valid email.'
    else if (form.email.trim().length > 254) e.email = 'Email is too long.'
    if (form.phone.trim()) {
      if (form.phone.trim().length > 30) e.phone = 'Phone is too long.'
      else if (!/^[0-9+\s\-()]+$/.test(form.phone.trim())) e.phone = 'Please enter a valid phone number.'
    }
    if (!form.message.trim()) e.message = 'Message is required.'
    else if (form.message.trim().length < 10) e.message = 'Message must be at least 10 characters.'
    else if (form.message.trim().length > 3000) e.message = 'Message must be 3000 characters or fewer.'
    return e
  }

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length) return
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('sent')
        setForm({ name: '', email: '', phone: '', message: '', website: '' })
        setErrors({})
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const inputCls =
    'w-full bg-white/5 border border-white/15 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary'

  return (
    <section id="contact" className="scroll-mt-24 bg-dark-bg py-20 text-white">
      <div className="max-w-[1200px] mx-auto px-5">
        <Reveal className="text-white">
          <SectionHeading>Contact Us</SectionHeading>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Form card */}
          <Reveal>
            <form onSubmit={onSubmit} noValidate className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4 h-full">
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={onChange}
                />
              </div>

              <div>
                <label htmlFor="name" className="block text-sm mb-1">Full name *</label>
                <input id="name" name="name" type="text" maxLength={100} value={form.name} onChange={onChange} className={inputCls} />
                {errors.name && <p className="text-primary text-sm mt-1">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm mb-1">Email *</label>
                <input id="email" name="email" type="email" maxLength={254} value={form.email} onChange={onChange} className={inputCls} />
                {errors.email && <p className="text-primary text-sm mt-1">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm mb-1">Phone (optional)</label>
                <input id="phone" name="phone" type="tel" maxLength={30} value={form.phone} onChange={onChange} className={inputCls} />
                {errors.phone && <p className="text-primary text-sm mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="message" className="block text-sm mb-1">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  maxLength={3000}
                  value={form.message}
                  onChange={onChange}
                  className={inputCls}
                />
                {errors.message && <p className="text-primary text-sm mt-1">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-white text-sm font-semibold uppercase tracking-wider disabled:opacity-60"
              >
                {status === 'sending' ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>

              {status === 'sent' && (
                <p className="text-green-400 text-sm">Thank you! Your message has been sent.</p>
              )}
              {status === 'error' && (
                <p className="text-primary text-sm">
                  Something went wrong. Please try again or email us at{' '}
                  <a href="mailto:info@krasspro.com" className="underline">info@krasspro.com</a>.
                </p>
              )}
            </form>
          </Reveal>

          {/* Image card */}
          <Reveal>
            <div className="relative rounded-2xl overflow-hidden h-[200px] lg:h-full min-h-[200px] border border-white/10">
              <img
                src={contactImg}
                alt="Construction site with rebar and gloved hands"
                width={1400}
                height={763}
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 w-full h-full object-cover object-[40%_center] ${CONTACT_IMAGE_GRAYSCALE ? 'grayscale' : ''}`}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/80" />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
              <div className="relative z-10 h-full flex flex-col justify-end p-6">
                <p className="text-xl font-semibold mb-3">Tell us about your project</p>
                <ul className="space-y-1 text-sm text-white/80">
                  {company.email && <li>{company.email}</li>}
                  {company.phone && <li>{company.phone}</li>}
                  {company.address && <li>{company.address}</li>}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
