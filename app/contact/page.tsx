'use client'

import { useEffect, useState } from 'react'
import { Phone, Mail, MapPin, Clock, Send, MessageCircle, Instagram, CheckCircle2, Loader2 } from 'lucide-react'
import Reveal from '@/components/Reveal'
import { getSupabaseBrowser } from '@/lib/supabase/client'
import { INSTAGRAM_URL, waHref, telHref } from '@/lib/format'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [settings, setSettings] = useState({
    phone: '+91 7045 120 092',
    email: 'anupangam7@gmail.com',
    address: 'Shop 13, Gokul Dham Society, Sector 35-I, Kharghar, Navi Mumbai 410210',
    hours: 'Monday - Sunday, 9:00 AM - 11:00 PM',
  })

  useEffect(() => {
    const sb = getSupabaseBrowser()
    if (!sb) return
    sb.from('settings')
      .select('phone,email,address,hours')
      .eq('id', 1)
      .single()
      .then(({ data }) => {
        if (data) setSettings((s) => ({ ...s, ...data }))
      })
  }, [])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')

    const supabase = getSupabaseBrowser()
    if (supabase) {
      const { error } = await supabase.from('appointments').insert({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: formData.subject,
        message: formData.message,
      })
      if (error) {
        setSubmitting(false)
        setError('Something went wrong. Please try again or reach us on WhatsApp.')
        return
      }
    } else {
      // No CMS configured — log locally so the form still "works".
      console.log('Form submitted:', formData)
    }

    setSubmitting(false)
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
      setSubmitted(false)
    }, 3000)
  }

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      value: settings.phone,
      href: telHref(settings.phone),
    },
    {
      icon: Mail,
      title: 'Email',
      value: settings.email,
      href: `mailto:${settings.email}`,
    },
  ]

  const inputClass =
    'w-full px-5 py-3.5 rounded-2xl border border-gray-200 bg-cream-50 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition'

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden gradient-hero text-white">
        <div className="pointer-events-none absolute -top-10 right-10 w-72 h-72 bg-accent-400/20 rounded-full blur-3xl animate-blob" />
        <div className="pointer-events-none absolute -bottom-16 left-0 w-80 h-80 bg-primary-400/25 rounded-full blur-3xl animate-blob [animation-delay:4s]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 py-24 md:py-28">
          <span className="inline-block text-sm font-semibold tracking-[0.2em] uppercase text-accent-200 mb-3 animate-fade-up">
            We&apos;d Love to Hear From You
          </span>
          <h1 className="font-display text-4xl md:text-6xl font-bold mb-4 animate-fade-up [animation-delay:80ms]">
            Get in Touch
          </h1>
          <p className="text-lg md:text-xl text-green-50/90 max-w-2xl animate-fade-up [animation-delay:160ms]">
            Have a question or ready to book? Our team is here to help you every step of the way.
          </p>
        </div>
        <div className="relative z-10 -mb-1">
          <svg viewBox="0 0 1440 100" className="w-full h-[50px]" preserveAspectRatio="none">
            <path fill="#fdfdfb" d="M0,64 C240,100 480,20 720,40 C960,60 1200,100 1440,56 L1440,100 L0,100 Z" />
          </svg>
        </div>
      </section>

      <section className="py-24 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Reveal>
              <div className="bg-white rounded-3xl shadow-card p-8 md:p-10">
                <h2 className="font-display text-3xl font-bold mb-6">Send us a Message</h2>

                {submitted ? (
                  <div className="flex flex-col items-center justify-center text-center py-16 animate-scale-in">
                    <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center mb-4">
                      <CheckCircle2 className="text-primary-600" size={36} />
                    </div>
                    <p className="font-display text-xl font-bold text-gray-900">
                      Message sent successfully!
                    </p>
                    <p className="text-gray-600">We&apos;ll get back to you soon.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-gray-700 font-medium mb-2 text-sm">Name</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className={inputClass}
                          placeholder="Your Name"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-700 font-medium mb-2 text-sm">Phone</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className={inputClass}
                          placeholder="+91 9876543210"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-gray-700 font-medium mb-2 text-sm">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className={inputClass}
                        placeholder="your@email.com"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-medium mb-2 text-sm">Subject</label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className={inputClass}
                      >
                        <option value="">Select a subject</option>
                        <option value="appointment">Appointment Booking</option>
                        <option value="consultation">Consultation Request</option>
                        <option value="inquiry">General Inquiry</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-gray-700 font-medium mb-2 text-sm">Message</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className={inputClass}
                        placeholder="Tell us how we can help..."
                      />
                    </div>

                    {error && (
                      <p className="text-sm text-red-600 bg-red-50 rounded-xl px-4 py-3">{error}</p>
                    )}

                    <button type="submit" disabled={submitting} className="btn-primary w-full">
                      {submitting ? (
                        <Loader2 size={18} className="animate-spin" />
                      ) : (
                        <>
                          <Send size={18} />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </Reveal>

            {/* Contact Information */}
            <Reveal delay={120}>
              <div className="h-full flex flex-col gap-6">
                <div className="grid sm:grid-cols-2 gap-5">
                  {contactInfo.map((info, i) => (
                    <a
                      key={i}
                      href={info.href}
                      className="group card-hover bg-white rounded-3xl shadow-card p-6 hover:shadow-soft transition"
                    >
                      <div className="w-12 h-12 rounded-2xl gradient-primary flex items-center justify-center mb-4 shadow-glow group-hover:scale-110 transition-transform">
                        <info.icon className="text-white" size={22} />
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-1">{info.title}</h3>
                      <p className="text-primary-600 font-medium text-sm break-all">{info.value}</p>
                    </a>
                  ))}
                </div>

                <div className="bg-white rounded-3xl shadow-card p-6">
                  <div className="flex gap-4 mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-primary-100 flex items-center justify-center flex-shrink-0">
                      <MapPin className="text-primary-600" size={22} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Address</h3>
                      <p className="text-gray-600 text-sm">{settings.address}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary-100 flex items-center justify-center flex-shrink-0">
                      <Clock className="text-primary-600" size={22} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Hours</h3>
                      <p className="text-gray-600 text-sm">{settings.hours}</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl gradient-primary text-white p-6 flex-1 flex flex-col justify-center">
                  <h3 className="font-display text-xl font-bold mb-4">Connect With Us</h3>
                  <div className="flex gap-3">
                    <a
                      href={waHref(settings.phone)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp"
                      className="w-12 h-12 rounded-full bg-white/15 hover:bg-white hover:text-primary-700 flex items-center justify-center transition-all hover:-translate-y-1"
                    >
                      <MessageCircle size={20} />
                    </a>
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="w-12 h-12 rounded-full bg-white/15 hover:bg-white hover:text-primary-700 flex items-center justify-center transition-all hover:-translate-y-1"
                    >
                      <Instagram size={20} />
                    </a>
                    <a
                      href="https://maps.app.goo.gl/nWXcCfytcMvT41Ui9"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Location"
                      className="w-12 h-12 rounded-full bg-white/15 hover:bg-white hover:text-primary-700 flex items-center justify-center transition-all hover:-translate-y-1"
                    >
                      <MapPin size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4">
          <Reveal className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold">
              Visit <span className="text-gradient">Us</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <div className="rounded-3xl overflow-hidden shadow-soft h-96 ring-1 ring-primary-100">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.799435748699!2d73.02558!3d19.048851!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7e0f0f0f0f0f1%3A0x0!2sGokul%20Dham%20Society!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Dermstrata Clinic Location"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
