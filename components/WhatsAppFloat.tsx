'use client'

import { useEffect, useState } from 'react'
import { MessageCircle, X } from 'lucide-react'
import { waHref } from '@/lib/format'

export default function WhatsAppFloat({ phone }: { phone: string }) {
  const [showTip, setShowTip] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // Reveal the button shortly after load, then pop the tooltip once.
    const a = setTimeout(() => setMounted(true), 600)
    const b = setTimeout(() => setShowTip(true), 2200)
    const c = setTimeout(() => setShowTip(false), 8000)
    return () => {
      clearTimeout(a)
      clearTimeout(b)
      clearTimeout(c)
    }
  }, [])

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 transition-all duration-500 ${
        mounted ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}
    >
      {showTip && (
        <div className="relative hidden sm:flex items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-soft animate-fade-up">
          <span className="text-sm font-medium text-gray-700">
            Book your consultation — we reply fast!
          </span>
          <button
            onClick={() => setShowTip(false)}
            aria-label="Dismiss"
            className="text-gray-400 hover:text-gray-600"
          >
            <X size={16} />
          </button>
          <span className="absolute -right-1.5 top-1/2 h-3 w-3 -translate-y-1/2 rotate-45 bg-white" />
        </div>
      )}

      <a
        href={waHref(phone)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book on WhatsApp"
        className="group relative flex h-16 w-16 items-center justify-center rounded-full text-white shadow-glow"
        style={{ background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)' }}
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-60 animate-ping" />
        <MessageCircle size={30} className="relative z-10" fill="white" strokeWidth={0} />
      </a>
    </div>
  )
}
