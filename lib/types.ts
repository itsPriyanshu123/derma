// Shared content types used by the CMS, the public site, and the admin panel.

export interface Service {
  id: string
  title: string
  description: string
  icon: string // key mapped to a Lucide icon (heart, sparkles, zap, scissors, ...)
  image: string
  treatments: string[]
  sort_order: number
}

export interface Testimonial {
  id: string
  name: string
  role: string
  text: string
  rating: number
}

export interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  author: string
  category: string
  image: string
  published: boolean
  published_date: string // YYYY-MM-DD
}

export interface Appointment {
  id: string
  name: string
  email: string
  phone: string
  subject: string
  message: string
  status: string // new | contacted | scheduled | done
  created_at: string
}

export interface Settings {
  id: number
  clinic_name: string
  phone: string
  email: string
  address: string
  hours: string
}
