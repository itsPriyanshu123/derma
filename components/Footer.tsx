import Link from 'next/link'
import { Phone, Mail, MapPin, Clock, Instagram, MessageCircle, Sparkles, ArrowUpRight, Download } from 'lucide-react'
import type { Settings } from '@/lib/types'
import { waHref, telHref, INSTAGRAM_URL, APP_DOWNLOAD_URL } from '@/lib/format'

export default function Footer({ settings }: { settings: Settings }) {
  return (
    <footer className="relative bg-primary-950 text-gray-300 overflow-hidden">
      {/* decorative glow */}
      <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-primary-600/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-10 h-64 w-64 rounded-full bg-accent-500/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* About */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-5">
              <div className="relative w-11 h-11 gradient-primary rounded-xl flex items-center justify-center">
                <span className="text-white font-display font-bold text-xl">D</span>
                <Sparkles className="absolute -top-1 -right-1 h-4 w-4 text-accent-400" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white leading-none">Dermstrata</h3>
                <p className="text-[11px] tracking-[0.2em] text-accent-400 uppercase">Aesthetics &amp; Laser</p>
              </div>
            </Link>
            <p className="text-gray-400 leading-relaxed">
              Advanced dermatology and aesthetics clinic offering comprehensive skin,
              hair, and laser treatments led by Dr. Anushri Pangam.
            </p>

            <a
              href={APP_DOWNLOAD_URL}
              className="inline-flex items-center gap-2 mt-5 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-gray-200 hover:bg-primary-600 hover:border-primary-600 hover:text-white transition-all"
            >
              <Download size={16} />
              Download Android App
            </a>

            <div className="flex gap-3 mt-6">
              <a
                href={waHref(settings.phone)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-primary-600 hover:text-white hover:-translate-y-1 transition-all"
              >
                <MessageCircle size={18} />
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-accent-500 hover:text-white hover:-translate-y-1 transition-all"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://maps.app.goo.gl/nWXcCfytcMvT41Ui9"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Location"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-primary-600 hover:text-white hover:-translate-y-1 transition-all"
              >
                <MapPin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-5 text-white">Explore</h4>
            <ul className="space-y-3">
              {[
                { href: '/services', label: 'Services' },
                { href: '/about', label: 'About' },
                { href: '/gallery', label: 'Gallery' },
                { href: '/blog', label: 'Blog' },
                { href: '/locations', label: 'Locations' },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="group inline-flex items-center gap-1 text-gray-400 hover:text-primary-300 transition-colors"
                  >
                    <span>{l.label}</span>
                    <ArrowUpRight size={14} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-5 text-white">Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-primary-400 mt-0.5 flex-shrink-0" />
                <a href={telHref(settings.phone)} className="text-gray-400 hover:text-primary-300 transition">
                  {settings.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-primary-400 mt-0.5 flex-shrink-0" />
                <a href={`mailto:${settings.email}`} className="text-gray-400 hover:text-primary-300 transition break-all">
                  {settings.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary-400 mt-0.5 flex-shrink-0" />
                <span className="text-gray-400">{settings.address}</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-semibold mb-5 text-white">Opening Hours</h4>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-5">
              <div className="flex items-center gap-2 mb-3 text-primary-300">
                <Clock size={18} />
                <span className="font-medium text-white">Open Every Day</span>
              </div>
              <p className="text-gray-400">{settings.hours}</p>
              <a href={waHref(settings.phone)} target="_blank" rel="noopener noreferrer" className="btn-gold w-full mt-4 text-sm">
                Book Appointment
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-sm">
            © 2026 Dr. Anu&apos;s Dermstrata. All rights reserved.
          </p>
          <p className="text-gray-600 text-sm">
            Crafted with care for healthy, radiant skin.
          </p>
        </div>
      </div>
    </footer>
  )
}
