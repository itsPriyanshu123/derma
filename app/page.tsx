import Link from 'next/link'
import Image from 'next/image'
import { Star, ShieldCheck, Zap, Users, ArrowRight, CheckCircle2, Smartphone, Download, Sparkles, Bell } from 'lucide-react'
import Hero from '@/components/sections/Hero'
import Services from '@/components/sections/Services'
import Testimonials from '@/components/sections/Testimonials'
import CTA from '@/components/sections/CTA'
import Reveal from '@/components/Reveal'
import { APP_DOWNLOAD_URL } from '@/lib/format'

// CMS-driven sections (Services, Testimonials) read from Supabase per request.
export const dynamic = 'force-dynamic'

export default function Home() {
  const features = [
    { icon: Star, title: '4.9★ Rating', desc: 'Trusted by thousands of patients' },
    { icon: ShieldCheck, title: 'Advanced Tech', desc: 'FDA-approved, latest equipment' },
    { icon: Zap, title: 'Expert Care', desc: 'By Dr. Anushri Pangam' },
    { icon: Users, title: 'Holistic Approach', desc: 'Personalized, patient-centric' },
  ]

  const highlights = [
    'Internationally trained dermatologist',
    'Customized treatment plans for every skin type',
    'Transparent consultations — no surprises',
    'Comfortable, spotlessly clean clinic',
  ]

  return (
    <>
      <Hero />
      <Services />

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <Reveal className="text-center mb-16">
            <span className="inline-block text-sm font-semibold tracking-[0.2em] uppercase text-accent-600 mb-3">
              The Dermstrata Difference
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Why Patients <span className="text-gradient">Choose Us</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We combine advanced technology, expert care, and personalized treatment
              plans for lasting skin health.
            </p>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((item, i) => (
              <Reveal key={i} delay={i * 110}>
                <div className="group card-hover h-full bg-cream-50 rounded-3xl p-8 border border-primary-100/40 hover:border-primary-200 hover:shadow-soft transition-all duration-500">
                  <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center mb-5 shadow-glow group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-display font-bold text-xl mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Feature band — image + checklist */}
      <section className="py-24 bg-cream-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <Reveal>
              <div className="relative">
                <div className="rounded-[2rem] overflow-hidden shadow-soft ring-1 ring-primary-100">
                  <Image
                    src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=900&q=80"
                    alt="Serene dermatology clinic treatment experience"
                    width={900}
                    height={700}
                    className="w-full h-[460px] object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-4 sm:right-8 rounded-2xl bg-white p-5 shadow-soft animate-float">
                  <p className="font-display text-3xl font-bold text-primary-700">5+</p>
                  <p className="text-gray-500 text-sm">Years of trusted care</p>
                </div>
                <div className="absolute -top-4 -left-2 w-24 h-24 rounded-full border-2 border-dashed border-accent-300 animate-spin-slow" />
              </div>
            </Reveal>

            <Reveal delay={120}>
              <span className="inline-block text-sm font-semibold tracking-[0.2em] uppercase text-accent-600 mb-3">
                Care You Can Trust
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-5">
                Expert dermatology in a calm, welcoming space
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                From your first consultation to your final follow-up, every step is
                designed around your comfort and results. We take the time to listen,
                explain, and craft a plan that truly fits you.
              </p>
              <ul className="space-y-4 mb-10">
                {highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="text-primary-600 mt-0.5 flex-shrink-0" size={22} />
                    <span className="text-gray-700">{h}</span>
                  </li>
                ))}
              </ul>
              <Link href="/about" className="btn-primary">
                Meet Dr. Anushri
                <ArrowRight size={18} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <Testimonials />

      {/* Get the App */}
      <section className="py-24 bg-cream-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] gradient-mesh text-white p-10 md:p-14">
              <div className="pointer-events-none absolute -top-16 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-blob" />
              <div className="pointer-events-none absolute -bottom-20 left-10 w-80 h-80 bg-accent-400/20 rounded-full blur-3xl animate-blob [animation-delay:4s]" />

              <div className="relative grid lg:grid-cols-2 gap-10 items-center">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur px-4 py-1.5 text-sm font-medium border border-white/20 mb-5">
                    <Smartphone size={15} className="text-accent-300" />
                    Now on Android
                  </span>
                  <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                    Get the Dermstrata App
                  </h2>
                  <p className="text-green-50/90 mb-8 max-w-lg leading-relaxed">
                    Take a free skin analysis, book instantly on WhatsApp, and never miss an
                    exclusive offer — all from your phone.
                  </p>

                  <ul className="space-y-3 mb-8">
                    {[
                      { icon: Sparkles, text: 'Free personalised skin analysis' },
                      { icon: Bell, text: 'Instant alerts on new offers' },
                      { icon: ShieldCheck, text: 'Sign in securely with Google' },
                    ].map((f, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <span className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0">
                          <f.icon size={18} className="text-accent-200" />
                        </span>
                        <span className="text-green-50">{f.text}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={APP_DOWNLOAD_URL}
                    className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-700 font-bold rounded-full shadow-glow hover:-translate-y-1 transition-all duration-300"
                  >
                    <Download size={20} />
                    Download for Android
                  </a>
                  <p className="text-green-100/70 text-xs mt-3">
                    Free download · Android 7.0 and above
                  </p>
                </div>

                <div className="hidden lg:flex justify-center">
                  <div className="relative w-56 h-[420px] rounded-[2.5rem] border-[10px] border-white/20 bg-primary-950/40 backdrop-blur shadow-2xl overflow-hidden">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-white/20 rounded-b-2xl" />
                    <div className="p-5 pt-10 flex flex-col items-center text-center">
                      <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center shadow-glow mb-4">
                        <span className="font-display text-white text-3xl font-bold">D</span>
                      </div>
                      <p className="font-display text-lg font-bold text-white">Dermstrata</p>
                      <p className="text-green-100/70 text-xs mb-6">Aesthetics &amp; Laser</p>
                      <div className="w-full space-y-3">
                        {['Skin Analysis', 'Offers', 'Book Now'].map((t) => (
                          <div key={t} className="rounded-xl bg-white/10 border border-white/10 py-3 text-sm text-green-50">
                            {t}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTA />
    </>
  )
}
