import { Phone, MessageCircle, MapPin, Clock } from 'lucide-react'
import Reveal from '@/components/Reveal'
import { getSettings } from '@/lib/content'
import { waHref, telHref } from '@/lib/format'

export default async function CTA() {
  const settings = await getSettings()

  return (
    <section className="relative py-24 gradient-mesh text-white overflow-hidden">
      {/* animated glows */}
      <div className="pointer-events-none absolute -top-20 left-10 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-blob" />
      <div className="pointer-events-none absolute bottom-0 right-10 w-96 h-96 bg-accent-400/20 rounded-full blur-3xl animate-blob [animation-delay:5s]" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <Reveal>
          <span className="inline-block text-sm font-semibold tracking-[0.2em] uppercase text-accent-200 mb-4">
            Your Journey Starts Here
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Ready to Transform Your Skin?
          </h2>
          <p className="text-lg text-green-50/90 mb-10 max-w-2xl mx-auto">
            Schedule your consultation with Dr. Anushri Pangam today and receive a
            personalized treatment plan built around your goals.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-10">
            <a
              href={waHref(settings.phone)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary-700 font-bold rounded-full shadow-glow hover:-translate-y-1 transition-all duration-300"
            >
              <MessageCircle size={20} />
              WhatsApp Booking
            </a>
            <a
              href={telHref(settings.phone)}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/70 text-white font-bold rounded-full hover:bg-white/10 backdrop-blur transition-all duration-300"
            >
              <Phone size={20} />
              {settings.phone}
            </a>
          </div>
        </Reveal>

        <Reveal delay={220}>
          <div className="inline-flex flex-col sm:flex-row items-center gap-6 glass-dark rounded-2xl px-8 py-5">
            <div className="flex items-center gap-2 text-green-50">
              <MapPin size={18} className="text-accent-200 flex-shrink-0" />
              <span>{settings.address}</span>
            </div>
            <div className="hidden sm:block h-5 w-px bg-white/20" />
            <div className="flex items-center gap-2 text-green-50">
              <Clock size={18} className="text-accent-200 flex-shrink-0" />
              <span>{settings.hours}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
