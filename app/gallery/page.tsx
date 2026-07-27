'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { ArrowRight, Sparkles } from 'lucide-react'
import Reveal from '@/components/Reveal'
import { getSupabaseBrowser } from '@/lib/supabase/client'
import { waHref } from '@/lib/format'

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [phone, setPhone] = useState('+91 7045 120 092')

  useEffect(() => {
    const sb = getSupabaseBrowser()
    if (!sb) return
    sb.from('settings')
      .select('phone')
      .eq('id', 1)
      .single()
      .then(({ data }) => {
        if (data?.phone) setPhone(data.phone)
      })
  }, [])

  const galleryItems = [
    {
      category: 'skin-care',
      title: 'Acne & Scar Treatment',
      desc: 'Clearer, smoother skin through targeted dermatology.',
      image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=700&q=80',
    },
    {
      category: 'aesthetics',
      title: 'Anti-Wrinkle Treatment',
      desc: 'Smoother, refreshed skin with natural results.',
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=700&q=80',
    },
    {
      category: 'laser',
      title: 'Laser Hair Removal',
      desc: 'Precise, comfortable, long-lasting results.',
      image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=700&q=80',
    },
    {
      category: 'hair',
      title: 'Hair Restoration',
      desc: 'Fuller, healthier hair and renewed confidence.',
      image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=700&q=80',
    },
    {
      category: 'skin-care',
      title: 'Glow & Rejuvenation',
      desc: 'Radiant, hydrated skin from within.',
      image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=700&q=80',
    },
    {
      category: 'aesthetics',
      title: 'PRP Therapy',
      desc: 'Natural rejuvenation using your body\'s own healing.',
      image: 'https://images.unsplash.com/photo-1608501078713-8e445a709b39?auto=format&fit=crop&w=700&q=80',
    },
  ]

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'skin-care', label: 'Skin Care' },
    { id: 'aesthetics', label: 'Aesthetics' },
    { id: 'laser', label: 'Laser' },
    { id: 'hair', label: 'Hair' },
  ]

  const filtered =
    selectedCategory === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory)

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden gradient-hero text-white">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1600&q=80"
            alt=""
            fill
            className="object-cover opacity-30"
            priority
          />
        </div>
        <div className="pointer-events-none absolute -top-10 right-10 w-72 h-72 bg-accent-400/20 rounded-full blur-3xl animate-blob" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 py-24 md:py-28">
          <span className="inline-block text-sm font-semibold tracking-[0.2em] uppercase text-accent-200 mb-3 animate-fade-up">
            Transformations
          </span>
          <h1 className="font-display text-4xl md:text-6xl font-bold mb-4 animate-fade-up [animation-delay:80ms]">
            Results That Speak
          </h1>
          <p className="text-lg md:text-xl text-green-50/90 max-w-2xl animate-fade-up [animation-delay:160ms]">
            See the real transformations our patients have achieved with Dr. Anushri Pangam.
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
          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-14">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 ${
                  selectedCategory === cat.id
                    ? 'gradient-primary text-white shadow-glow scale-105'
                    : 'bg-white text-gray-600 hover:text-primary-700 shadow-card hover:-translate-y-0.5'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((item, i) => (
              <Reveal key={`${selectedCategory}-${i}`} delay={i * 90}>
                <div className="group card-hover relative rounded-3xl overflow-hidden shadow-card hover:shadow-soft h-80">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-950/85 via-primary-950/20 to-transparent" />
                  <div className="absolute top-4 right-4 w-9 h-9 rounded-full glass-dark flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Sparkles size={16} className="text-white" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="font-display font-bold text-xl mb-1">{item.title}</h3>
                    <p className="text-green-50/80 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* CTA */}
          <Reveal className="mt-20">
            <div className="relative overflow-hidden rounded-[2rem] gradient-mesh text-white p-12 text-center">
              <div className="pointer-events-none absolute -top-10 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-blob" />
              <h2 className="relative font-display text-3xl md:text-4xl font-bold mb-3">
                Want to See Your Own Transformation?
              </h2>
              <p className="relative text-green-50/90 mb-8 max-w-xl mx-auto">
                Schedule a consultation to discuss your goals with our specialist.
              </p>
              <a
                href={waHref(phone)}
                target="_blank"
                rel="noopener noreferrer"
                className="relative inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-700 font-bold rounded-full shadow-glow hover:-translate-y-1 transition-all duration-300"
              >
                Book Consultation
                <ArrowRight size={18} />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
