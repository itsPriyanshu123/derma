import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Check } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import Reveal from '@/components/Reveal'
import { getServices, getSettings } from '@/lib/content'
import { waHref } from '@/lib/format'

export const dynamic = 'force-dynamic'

export default async function Services() {
  const [services, settings] = await Promise.all([getServices(), getSettings()])

  return (
    <div>
      <PageHeader
        eyebrow="What We Offer"
        title="Our Services"
        subtitle="Comprehensive dermatology and aesthetic solutions tailored to your unique needs."
        image="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1600&q=80"
      />

      <section className="py-24 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 space-y-20">
          {services.map((service, i) => (
            <Reveal key={service.id}>
              <div
                className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
                  i % 2 === 1 ? 'lg:[direction:rtl]' : ''
                }`}
              >
                <div className="lg:[direction:ltr] relative group">
                  <div className="rounded-[2rem] overflow-hidden shadow-soft ring-1 ring-primary-100">
                    <Image
                      src={service.image}
                      alt={service.title}
                      width={800}
                      height={600}
                      className="w-full h-[380px] object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute top-4 left-4 rounded-full glass-effect px-4 py-2 text-sm font-semibold text-primary-700 shadow-soft">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                </div>

                <div className="lg:[direction:ltr]">
                  <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-gray-900">
                    {service.title}
                  </h2>
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>

                  <h3 className="font-semibold text-lg mb-4 text-gray-800">Treatments Include</h3>
                  <ul className="grid sm:grid-cols-2 gap-3 mb-8">
                    {service.treatments.map((treatment, j) => (
                      <li key={j} className="flex items-center gap-3 text-gray-700">
                        <span className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                          <Check size={14} className="text-primary-700" />
                        </span>
                        {treatment}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={waHref(settings.phone)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Book Consultation
                    <ArrowRight size={18} />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 gradient-mesh text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Reveal>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Ready to Start Your Treatment?
            </h2>
            <p className="text-green-50/90 mb-8 max-w-2xl mx-auto">
              Schedule a consultation with Dr. Anushri Pangam to discuss your specific needs.
            </p>
            <a
              href={waHref(settings.phone)}
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-700 font-bold rounded-full shadow-glow hover:-translate-y-1 transition-all duration-300"
              target="_blank"
              rel="noopener noreferrer"
            >
              Book Now
              <ArrowRight size={18} />
            </a>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
