import { Star, Quote } from 'lucide-react'
import Reveal from '@/components/Reveal'
import CountUp from '@/components/CountUp'
import { getTestimonials } from '@/lib/content'
import { getGooglePlace } from '@/lib/reviews'

const avatarColors = [
  'from-primary-500 to-primary-700',
  'from-accent-400 to-accent-600',
  'from-emerald-500 to-teal-600',
  'from-primary-600 to-emerald-700',
]

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

interface Item {
  id: string
  name: string
  role: string
  text: string
  rating: number
}

export default async function Testimonials() {
  const place = await getGooglePlace()
  const usingGoogle = place.reviews.length > 0

  const items: Item[] = usingGoogle
    ? place.reviews.slice(0, 6).map((r, i) => ({
        id: `g-${i}`,
        name: r.name,
        role: r.role,
        text: r.text,
        rating: Math.round(r.rating),
      }))
    : (await getTestimonials()).slice(0, 4).map((t) => ({
        id: t.id,
        name: t.name,
        role: t.role,
        text: t.text,
        rating: t.rating,
      }))

  const rating = place.rating ?? 4.9
  const total = place.total ?? 500

  return (
    <section className="relative py-24 bg-white overflow-hidden">
      <div className="pointer-events-none absolute top-0 right-0 h-80 w-80 rounded-full bg-primary-100/50 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-accent-100/40 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4">
        <Reveal className="text-center mb-16">
          <span className="inline-block text-sm font-semibold tracking-[0.2em] uppercase text-accent-600 mb-3">
            {usingGoogle ? 'Reviews from Google' : 'Loved by Patients'}
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Real Stories, <span className="text-gradient">Real Results</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            See what our happy patients have to say about their experience at Dermstrata.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6">
          {items.map((t, i) => (
            <Reveal key={t.id} delay={i * 100}>
              <div className="group relative h-full bg-cream-50 rounded-3xl p-8 border border-primary-100/50 hover:border-primary-200 hover:shadow-soft transition-all duration-500">
                <Quote className="absolute top-6 right-6 h-12 w-12 text-primary-100 group-hover:text-primary-200 transition-colors" />
                <div className="flex gap-1 mb-4">
                  {Array(Math.max(1, Math.min(5, t.rating)))
                    .fill(0)
                    .map((_, j) => (
                      <Star key={j} size={18} className="fill-accent-400 text-accent-400" />
                    ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed relative z-10 line-clamp-6">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-full bg-gradient-to-br ${
                      avatarColors[i % avatarColors.length]
                    } flex items-center justify-center text-white font-bold shadow-soft`}
                  >
                    {getInitials(t.name)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{t.name}</p>
                    <p className="text-sm text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Overall rating banner */}
        <Reveal delay={150}>
          <div className="mt-14 mx-auto max-w-3xl rounded-3xl gradient-primary text-white p-8 text-center shadow-soft">
            <div className="flex justify-center gap-1 mb-3">
              {Array(5)
                .fill(0)
                .map((_, j) => (
                  <Star key={j} size={28} className="fill-accent-300 text-accent-300" />
                ))}
            </div>
            <p className="font-display text-4xl font-bold">
              <CountUp end={rating} decimals={1} /> out of 5
            </p>
            <p className="text-green-100 mt-1">
              {usingGoogle ? (
                <>
                  Rated by <CountUp end={total} suffix="+" /> patients on Google
                </>
              ) : (
                <>
                  Rated by <CountUp end={total} suffix="+" /> verified patients
                </>
              )}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
