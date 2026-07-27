import { MapPin, Phone, Clock, Mail, CreditCard, Car, CalendarCheck, Navigation } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import Reveal from '@/components/Reveal'
import { getSettings } from '@/lib/content'
import { waHref } from '@/lib/format'

export const dynamic = 'force-dynamic'

export default async function Locations() {
  const settings = await getSettings()
  const locations = [
    {
      id: 1,
      name: 'Kharghar Branch 1',
      address:
        'Shop No. 13, Gokul Dham Society, Opp. Baghban Restaurant, Sector 35-I, Kharghar, Navi Mumbai 410210',
      phone: '+91 7045 120 092',
      email: 'anupangam7@gmail.com',
      hours: '9:00 AM - 11:00 PM',
      map: 'https://maps.google.com/?q=Gokul+Dham+Society+Sector+35+Kharghar',
    },
    {
      id: 2,
      name: 'Kharghar Branch 2',
      address: 'Shop No. 18, Prince Tower, Sector 20, Kharghar, Navi Mumbai 410210',
      phone: '+91 7045 120 092',
      email: 'anupangam7@gmail.com',
      hours: '9:00 AM - 11:00 PM',
      map: 'https://maps.google.com/?q=Prince+Tower+Sector+20+Kharghar',
    },
  ]

  const generalInfo = [
    { icon: Clock, title: 'Operating Hours', desc: 'Monday – Sunday · 9:00 AM – 11:00 PM' },
    { icon: CreditCard, title: 'Payment Methods', desc: 'Cash, Card, Online Transfer, Insurance' },
    { icon: Car, title: 'Parking', desc: 'Free parking available at both locations' },
  ]

  return (
    <div>
      <PageHeader
        eyebrow="Find Us"
        title="Our Locations"
        subtitle="Visit us at our two convenient Kharghar clinics in Navi Mumbai."
        image="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1600&q=80"
      />

      <section className="py-24 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {locations.map((location, i) => (
              <Reveal key={location.id} delay={i * 140}>
                <div className="card-hover h-full bg-white rounded-3xl shadow-card hover:shadow-soft overflow-hidden">
                  <div className="relative gradient-primary text-white p-8 overflow-hidden">
                    <div className="pointer-events-none absolute -top-8 -right-8 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
                    <div className="relative flex items-center gap-3 mb-1">
                      <MapPin size={22} className="text-accent-200" />
                      <h2 className="font-display text-2xl font-bold">{location.name}</h2>
                    </div>
                    <p className="relative text-green-100">Navi Mumbai&apos;s premier aesthetic clinic</p>
                  </div>

                  <div className="p-8">
                    <div className="space-y-5">
                      <InfoRow icon={MapPin} title="Address">{location.address}</InfoRow>
                      <InfoRow icon={Phone} title="Phone">
                        <a href={`tel:${location.phone}`} className="text-primary-600 hover:text-primary-700 font-medium">
                          {location.phone}
                        </a>
                      </InfoRow>
                      <InfoRow icon={Mail} title="Email">
                        <a href={`mailto:${location.email}`} className="text-primary-600 hover:text-primary-700 font-medium break-all">
                          {location.email}
                        </a>
                      </InfoRow>
                      <InfoRow icon={Clock} title="Hours">
                        {location.hours}
                        <span className="block text-sm text-gray-400 mt-0.5">All Days Open</span>
                      </InfoRow>
                    </div>

                    <div className="mt-8 flex flex-col sm:flex-row gap-3">
                      <a
                        href={waHref(
                          settings.phone,
                          `Hi, I would like to book an appointment at ${location.name}`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary flex-1"
                      >
                        <CalendarCheck size={18} />
                        Book
                      </a>
                      <a
                        href={location.map}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary flex-1"
                      >
                        <Navigation size={18} />
                        Directions
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* General Information */}
      <section className="bg-white py-24">
        <div className="max-w-5xl mx-auto px-4">
          <Reveal className="text-center mb-14">
            <h2 className="font-display text-3xl md:text-4xl font-bold">
              General <span className="text-gradient">Information</span>
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6">
            {generalInfo.map((info, i) => (
              <Reveal key={i} delay={i * 120}>
                <div className="card-hover h-full bg-cream-50 rounded-3xl p-8 text-center border border-primary-100/40 hover:shadow-soft transition">
                  <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-5 shadow-glow">
                    <info.icon className="text-white" size={26} />
                  </div>
                  <h3 className="font-display text-xl font-bold mb-2 text-gray-900">{info.title}</h3>
                  <p className="text-gray-600">{info.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

function InfoRow({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof MapPin
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="flex gap-4">
      <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center flex-shrink-0">
        <Icon className="text-primary-600" size={18} />
      </div>
      <div>
        <h3 className="font-semibold text-gray-800 mb-0.5">{title}</h3>
        <div className="text-gray-600">{children}</div>
      </div>
    </div>
  )
}
