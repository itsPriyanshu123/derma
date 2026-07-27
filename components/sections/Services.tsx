import Link from 'next/link'
import Image from 'next/image'
import {
  Zap,
  Scissors,
  Heart,
  Sparkles,
  Droplet,
  Sun,
  Activity,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react'
import Reveal from '@/components/Reveal'
import { getServices } from '@/lib/content'

const ICONS: Record<string, LucideIcon> = {
  heart: Heart,
  sparkles: Sparkles,
  zap: Zap,
  scissors: Scissors,
  droplet: Droplet,
  sun: Sun,
  activity: Activity,
}

const TINTS = [
  'from-rose-500/80',
  'from-purple-500/80',
  'from-amber-500/80',
  'from-sky-500/80',
]

export default async function Services() {
  const services = (await getServices()).slice(0, 4)

  return (
    <section className="py-24 bg-cream-50">
      <div className="max-w-7xl mx-auto px-4">
        <Reveal className="text-center mb-16">
          <span className="inline-block text-sm font-semibold tracking-[0.2em] uppercase text-accent-600 mb-3">
            What We Offer
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-gradient">Signature Services</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive dermatology and aesthetic solutions, tailored to your
            unique skin and goals.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => {
            const Icon = ICONS[service.icon] ?? Sparkles
            return (
              <Reveal key={service.id} delay={i * 120}>
                <div className="group card-hover relative bg-white rounded-3xl shadow-card hover:shadow-soft overflow-hidden h-full flex flex-col">
                  <div className="relative h-44 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      width={600}
                      height={400}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-t ${
                        TINTS[i % TINTS.length]
                      } to-transparent opacity-70`}
                    />
                    <div className="absolute bottom-3 left-3 w-12 h-12 rounded-2xl glass-effect flex items-center justify-center shadow-soft">
                      <Icon className="w-6 h-6 text-primary-700" />
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-display font-bold text-xl mb-2 text-gray-900">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 flex-1">{service.description}</p>
                    <Link
                      href="/services"
                      className="inline-flex items-center gap-1 text-primary-600 font-semibold text-sm group/link"
                    >
                      Learn More
                      <ArrowRight
                        size={16}
                        className="transition-transform group-hover/link:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="text-center mt-14" delay={200}>
          <Link href="/services" className="btn-primary">
            View All Services
            <ArrowRight size={18} />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
