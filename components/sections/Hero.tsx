import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Star, ShieldCheck, Sparkles, Award } from 'lucide-react'
import CountUp from '@/components/CountUp'
import { getSettings } from '@/lib/content'
import { waHref } from '@/lib/format'

export default async function Hero() {
  const settings = await getSettings()

  return (
    <section className="relative gradient-hero text-white overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 -right-10 w-96 h-96 bg-primary-400/30 rounded-full blur-3xl animate-blob" />
        <div className="absolute -bottom-20 -left-10 w-[28rem] h-[28rem] bg-accent-400/20 rounded-full blur-3xl animate-blob [animation-delay:4s]" />
        <div className="absolute top-1/3 left-1/2 w-72 h-72 bg-primary-300/20 rounded-full blur-3xl animate-blob [animation-delay:8s]" />
      </div>
      {/* subtle grid */}
      <div className="absolute inset-0 bg-grid-soft [background-size:44px_44px] opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 md:py-28">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Copy */}
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur px-4 py-1.5 text-sm font-medium border border-white/20 mb-6">
              <Sparkles size={15} className="text-accent-300" />
              Award-Winning Dermatology &amp; Aesthetics
            </span>

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.08] mb-6">
              Transform Your Skin,
              <br />
              <span className="text-gradient-gold">Reveal Your Radiance</span>
            </h1>

            <p className="text-lg text-green-50/90 mb-8 max-w-xl leading-relaxed">
              Advanced, science-backed skin, hair, and laser treatments with a
              personal touch — by internationally trained Dr. Anushri Pangam in
              the heart of Navi Mumbai.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={waHref(settings.phone)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary-700 font-bold rounded-full shadow-glow hover:-translate-y-1 hover:shadow-2xl transition-all duration-300"
              >
                Book Appointment
                <ArrowRight size={20} />
              </a>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/70 text-white font-bold rounded-full hover:bg-white/10 backdrop-blur transition-all duration-300"
              >
                Explore Services
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-14 max-w-lg">
              <div>
                <p className="font-display text-3xl md:text-4xl font-bold">
                  <CountUp end={5} suffix="+" />
                </p>
                <p className="text-green-100/80 text-sm mt-1">Years Experience</p>
              </div>
              <div className="border-x border-white/15 px-4">
                <p className="font-display text-3xl md:text-4xl font-bold">
                  <CountUp end={2000} suffix="+" />
                </p>
                <p className="text-green-100/80 text-sm mt-1">Happy Patients</p>
              </div>
              <div>
                <p className="font-display text-3xl md:text-4xl font-bold">
                  <CountUp end={4.9} decimals={1} />★
                </p>
                <p className="text-green-100/80 text-sm mt-1">Patient Rating</p>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="relative hidden lg:block animate-scale-in">
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl ring-1 ring-white/20">
              <Image
                src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=80"
                alt="Radiant, healthy skin after professional dermatology treatment"
                width={900}
                height={1100}
                className="w-full h-[560px] object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-950/50 via-transparent to-transparent" />
            </div>

            {/* Floating rating card */}
            <div className="absolute -left-6 top-16 rounded-2xl bg-white/95 backdrop-blur p-4 shadow-soft animate-float">
              <div className="flex items-center gap-1 mb-1">
                {Array(5).fill(0).map((_, i) => (
                  <Star key={i} size={15} className="fill-accent-400 text-accent-400" />
                ))}
              </div>
              <p className="text-primary-900 font-bold text-sm">4.9 / 5.0</p>
              <p className="text-gray-500 text-xs">Google Rating</p>
            </div>

            {/* Floating trust card */}
            <div className="absolute -right-5 bottom-24 rounded-2xl bg-white/95 backdrop-blur p-4 shadow-soft animate-float [animation-delay:2s] flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                <ShieldCheck className="text-white" size={20} />
              </div>
              <div>
                <p className="text-primary-900 font-bold text-sm">Safe &amp; Certified</p>
                <p className="text-gray-500 text-xs">FDA-approved tech</p>
              </div>
            </div>

            {/* Floating award badge */}
            <div className="absolute right-8 top-6 rounded-full bg-accent-500/90 backdrop-blur px-4 py-2 shadow-glow-accent animate-float [animation-delay:1s] flex items-center gap-2">
              <Award className="text-white" size={16} />
              <span className="text-white font-semibold text-xs">Expert Care</span>
            </div>
          </div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="relative z-10 -mb-1">
        <svg viewBox="0 0 1440 100" className="w-full h-[60px]" preserveAspectRatio="none">
          <path fill="#fdfdfb" d="M0,64 C240,100 480,20 720,40 C960,60 1200,100 1440,56 L1440,100 L0,100 Z" />
        </svg>
      </div>
    </section>
  )
}
