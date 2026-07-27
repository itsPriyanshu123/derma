import Image from 'next/image'

interface PageHeaderProps {
  title: string
  subtitle?: string
  eyebrow?: string
  image?: string
}

/** Consistent, animated hero band for inner pages. */
export default function PageHeader({
  title,
  subtitle,
  eyebrow,
  image = 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1600&q=80',
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt=""
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 gradient-hero opacity-90" />
        <div className="absolute inset-0 bg-grid-soft [background-size:40px_40px] opacity-20" />
      </div>

      {/* blobs */}
      <div className="pointer-events-none absolute -top-10 right-10 w-72 h-72 bg-accent-400/20 rounded-full blur-3xl animate-blob" />
      <div className="pointer-events-none absolute -bottom-16 left-0 w-80 h-80 bg-primary-400/25 rounded-full blur-3xl animate-blob [animation-delay:4s]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-24 md:py-28 text-white">
        {eyebrow && (
          <span className="inline-block text-sm font-semibold tracking-[0.2em] uppercase text-accent-200 mb-3 animate-fade-up">
            {eyebrow}
          </span>
        )}
        <h1 className="font-display text-4xl md:text-6xl font-bold mb-4 animate-fade-up [animation-delay:80ms]">
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg md:text-xl text-green-50/90 max-w-2xl animate-fade-up [animation-delay:160ms]">
            {subtitle}
          </p>
        )}
      </div>

      <div className="relative z-10 -mb-1">
        <svg viewBox="0 0 1440 100" className="w-full h-[50px]" preserveAspectRatio="none">
          <path fill="#fdfdfb" d="M0,64 C240,100 480,20 720,40 C960,60 1200,100 1440,56 L1440,100 L0,100 Z" />
        </svg>
      </div>
    </section>
  )
}
