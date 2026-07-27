'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, X, Phone, Sparkles } from 'lucide-react'
import type { Settings } from '@/lib/types'
import { waHref } from '@/lib/format'

export default function Navbar({ settings }: { settings: Settings }) {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const whatsapp = waHref(settings.phone)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Services' },
    { href: '/about', label: 'About' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/blog', label: 'Blog' },
    { href: '/locations', label: 'Locations' },
    { href: '/contact', label: 'Contact' },
  ]

  return (
    <nav
      className={`sticky top-0 z-50 glass-effect transition-all duration-300 ${
        scrolled
          ? 'shadow-soft border-b border-primary-100/60'
          : 'border-b border-primary-100/30'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="group flex items-center gap-3">
            <div className="relative w-11 h-11 gradient-primary rounded-xl flex items-center justify-center shadow-glow transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
              <span className="text-white font-display font-bold text-xl">D</span>
              <Sparkles className="absolute -top-1 -right-1 h-4 w-4 text-accent-400 animate-pulse" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-primary-800 leading-none">
                Dermstrata
              </h1>
              <p className="text-[11px] tracking-[0.2em] text-accent-600 uppercase">
                Aesthetics &amp; Laser
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative px-4 py-2 text-sm font-medium transition-colors ${
                    active ? 'text-primary-700' : 'text-gray-700 hover:text-primary-600'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-4 right-4 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-primary-500 to-accent-400 transition-transform duration-300 origin-left ${
                      active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </Link>
              )
            })}
            <a
              href={whatsapp}
              className="btn-primary ml-3 text-sm"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Phone size={16} />
              Book Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-lg text-primary-700 hover:bg-primary-50 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            isOpen ? 'max-h-[520px] opacity-100 pb-4' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="glass-effect rounded-2xl p-2 mt-2 shadow-soft border border-primary-100/60">
            {navLinks.map((link) => {
              const active = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block px-4 py-3 rounded-xl font-medium transition-colors ${
                    active
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-gray-700 hover:bg-primary-50'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              )
            })}
            <a
              href={whatsapp}
              className="btn-primary w-full mt-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Phone size={16} />
              WhatsApp Booking
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
