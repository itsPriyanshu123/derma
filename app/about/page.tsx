import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle, Award, GraduationCap, HeartHandshake, ArrowRight, Target, Eye } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import Reveal from '@/components/Reveal'
import CountUp from '@/components/CountUp'

export default function About() {
  const credentials = [
    {
      icon: GraduationCap,
      title: 'Internationally Trained',
      desc: 'Advanced training in aesthetic dermatology',
    },
    {
      icon: Award,
      title: 'Award-Winning Dermatologist',
      desc: 'Recognized for excellence in patient care',
    },
    {
      icon: HeartHandshake,
      title: 'Patient-Centric Approach',
      desc: 'Holistic dermatology and cosmetic solutions',
    },
  ]

  const stats = [
    { end: 5, decimals: 0, suffix: '+', label: 'Years Experience' },
    { end: 2000, decimals: 0, suffix: '+', label: 'Happy Patients' },
    { end: 4.9, decimals: 1, suffix: '★', label: 'Patient Rating' },
  ]

  return (
    <div>
      <PageHeader
        eyebrow="Meet Your Specialist"
        title="About Dermstrata"
        subtitle="Comprehensive dermatology and aesthetic care, led with expertise and heart."
        image="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1600&q=80"
      />

      {/* Doctor Profile */}
      <section className="py-24 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-14 items-center mb-24">
            <Reveal>
              <div className="relative">
                <div className="rounded-[2rem] overflow-hidden shadow-soft ring-1 ring-primary-100">
                  <Image
                    src="/dr-anushri.jpg"
                    alt="Dr. Anushri Pangam, Founder & Lead Dermatologist"
                    width={800}
                    height={1200}
                    className="w-full h-[560px] object-cover"
                    style={{ objectPosition: 'center 38%' }}
                  />
                </div>
                <div className="absolute -bottom-6 -left-4 sm:left-8 rounded-2xl bg-white p-5 shadow-soft animate-float">
                  <p className="font-display text-2xl font-bold text-primary-700">Dr. Anushri Pangam</p>
                  <p className="text-gray-500 text-sm">BHMS · Aesthetic Dermatology</p>
                </div>
                <div className="absolute -top-4 -right-2 w-24 h-24 rounded-full border-2 border-dashed border-accent-300 animate-spin-slow" />
              </div>
            </Reveal>

            <Reveal delay={120}>
              <span className="inline-block text-sm font-semibold tracking-[0.2em] uppercase text-accent-600 mb-3">
                Founder &amp; Lead Dermatologist
              </span>
              <h2 className="font-display text-4xl font-bold mb-4">Dr. Anushri Pangam</h2>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Dr. Anushri Pangam (BHMS) is an internationally trained,
                award-winning, board-certified dermatologist. At Dermstrata — a
                patient-centric, advanced and fully equipped dermatology centre —
                she offers a one-stop solution for all your skin, hair and aesthetic
                concerns.
              </p>

              <div className="space-y-4 mb-10">
                {credentials.map((c, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl gradient-primary flex items-center justify-center flex-shrink-0 shadow-glow">
                      <c.icon className="text-white" size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{c.title}</p>
                      <p className="text-gray-600">{c.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link href="/contact" className="btn-primary">
                Book a Consultation
                <ArrowRight size={18} />
              </Link>
            </Reveal>
          </div>

          {/* Philosophy */}
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] gradient-primary text-white p-10 md:p-14 shadow-soft">
              <div className="pointer-events-none absolute -top-10 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
              <h3 className="font-display text-3xl font-bold mb-4">Our Philosophy</h3>
              <p className="text-lg text-green-50/90 leading-relaxed max-w-4xl">
                Every visit begins with a comprehensive discussion, followed by a
                specific, customised treatment plan. We follow a step-by-step approach —
                understanding your need and addressing it with detailed information about
                the procedures, methods, and potential side effects — so you can make
                fully informed decisions about your skin health.
              </p>
            </div>
          </Reveal>

          {/* Stats */}
          <div className="mt-24">
            <Reveal className="text-center mb-12">
              <h3 className="font-display text-3xl md:text-4xl font-bold">
                Expertise &amp; <span className="text-gradient">Certifications</span>
              </h3>
            </Reveal>
            <div className="grid sm:grid-cols-3 gap-6">
              {stats.map((item, i) => (
                <Reveal key={i} delay={i * 120}>
                  <div className="card-hover bg-white rounded-3xl shadow-card hover:shadow-soft p-10 text-center border border-primary-100/40">
                    <p className="font-display text-5xl font-bold text-gradient mb-2">
                      <CountUp end={item.end} suffix={item.suffix} decimals={item.decimals} />
                    </p>
                    <p className="text-gray-600">{item.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <Reveal>
              <div className="card-hover h-full bg-cream-50 rounded-3xl p-10 border border-primary-100/40 hover:shadow-soft transition">
                <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center mb-6 shadow-glow">
                  <Target className="text-white" size={26} />
                </div>
                <h3 className="font-display text-2xl font-bold mb-3 text-gray-900">Our Mission</h3>
                <p className="text-gray-700 leading-relaxed">
                  To provide world-class dermatological and aesthetic treatments using
                  the latest technology, ensuring patient satisfaction through expert
                  care and personalized solutions.
                </p>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="card-hover h-full bg-cream-50 rounded-3xl p-10 border border-primary-100/40 hover:shadow-soft transition">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center mb-6 shadow-glow-accent">
                  <Eye className="text-white" size={26} />
                </div>
                <h3 className="font-display text-2xl font-bold mb-3 text-gray-900">Our Vision</h3>
                <p className="text-gray-700 leading-relaxed">
                  To be the most trusted and preferred aesthetic and dermatology clinic
                  in Navi Mumbai, known for our commitment to excellence and
                  compassionate patient care.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  )
}
