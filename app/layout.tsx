import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppFloat from '@/components/WhatsAppFloat'
import { getSettings } from '@/lib/content'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: "Dr. Anu's Dermstrata - Aesthetics & Laser Clinic",
  description:
    'Advanced dermatology, aesthetics, and laser treatments in Navi Mumbai by award-winning Dr. Anushri Pangam.',
  openGraph: {
    title: "Dr. Anu's Dermstrata - Aesthetics & Laser Clinic",
    description:
      'Advanced dermatology, aesthetics, and laser treatments in Navi Mumbai.',
  },
}

// Render per request so CMS edits (settings + content) appear immediately site-wide.
export const dynamic = 'force-dynamic'

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const settings = await getSettings()

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-cream-50">
        <Navbar settings={settings} />
        <main>{children}</main>
        <Footer settings={settings} />
        <WhatsAppFloat phone={settings.phone} />
      </body>
    </html>
  )
}
