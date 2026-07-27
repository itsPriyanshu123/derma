import { getSupabaseServer } from './supabase/server'
import type { Service, Testimonial, BlogPost, Settings } from './types'

// ============================================================
//  Data access layer
//  Each getter reads from Supabase when configured, and falls
//  back to the static content below so the site always renders.
// ============================================================

// ---------- Static fallback content ----------

export const fallbackServices: Service[] = [
  {
    id: 'skin-care',
    title: 'Skin Care',
    description:
      'Comprehensive dermatological care that finds the root cause of your concern — we examine your skin, lifestyle and eating habits, then build a targeted plan for healthy, clear skin.',
    icon: 'heart',
    image:
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80',
    treatments: [
      'Acne & acne-scar treatment',
      'Pigmentation & melasma',
      'Chemical peels',
      'HydraFacial',
      'Eczema, psoriasis & fungal infections',
      'Vitiligo',
      'Nail disorders',
      'Dermato-surgery (mole, wart & skin-tag removal)',
    ],
    sort_order: 1,
  },
  {
    id: 'aesthetics',
    title: 'Aesthetics & Anti-Aging',
    description:
      'Advanced aesthetic procedures for natural-looking facial rejuvenation and a radiant, youthful glow.',
    icon: 'sparkles',
    image:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80',
    treatments: [
      'Anti-wrinkle injections',
      'Dermal fillers',
      'PRP therapy',
      'Skin & hair threads',
      'Chemical peels',
    ],
    sort_order: 2,
  },
  {
    id: 'laser',
    title: 'Laser Treatments',
    description:
      'State-of-the-art laser technology for precise, comfortable results across a range of skin and hair concerns.',
    icon: 'zap',
    image:
      'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=800&q=80',
    treatments: [
      'Laser hair removal',
      'Tattoo removal',
      'Acne-scar treatment (Fractional CO2, MNRF)',
      'Skin resurfacing',
      'Pigmentation & spot removal',
    ],
    sort_order: 3,
  },
  {
    id: 'hair',
    title: 'Trichology & Hair',
    description:
      'Advanced hair and scalp care to diagnose hair loss and restore healthy, confident growth.',
    icon: 'scissors',
    image:
      'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=800&q=80',
    treatments: [
      'Hair-loss treatment',
      'PRP for hair',
      'Hair transplant',
      'Scalp & dandruff treatment',
      'Hair rejuvenation',
    ],
    sort_order: 4,
  },
]

export const fallbackTestimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Priya Sharma',
    role: 'Skin Care Patient',
    text: 'Dr. Anu is amazing! My skin has never looked better. Highly professional and genuinely caring throughout my treatment.',
    rating: 5,
  },
  {
    id: 't2',
    name: 'Rajesh Patel',
    role: 'Laser Treatment',
    text: 'Outstanding results from the laser treatment. The staff is friendly and the clinic is spotlessly clean and modern.',
    rating: 5,
  },
  {
    id: 't3',
    name: 'Anjali Verma',
    role: 'Aesthetics Patient',
    text: 'Best aesthetic clinic in Navi Mumbai. Dr. Anu explains everything clearly before treatment — I felt safe the whole time.',
    rating: 5,
  },
  {
    id: 't4',
    name: 'Vikram Singh',
    role: 'Hair Restoration',
    text: 'Got my hair transplant done here and the results exceeded my expectations. Truly life-changing. Highly recommend!',
    rating: 5,
  },
]

export const fallbackBlogPosts: BlogPost[] = [
  {
    id: 'b1',
    title: 'Ultimate Guide to Acne Treatment',
    excerpt:
      'Learn about the latest acne treatment options and how to choose the right one for your skin type.',
    content: '',
    author: 'Dr. Anushri Pangam',
    category: 'Skin Care',
    image:
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80',
    published: true,
    published_date: '2026-07-05',
  },
  {
    id: 'b2',
    title: 'Anti-Aging Treatments Explained',
    excerpt:
      'Discover the most effective anti-aging procedures and why they work to keep your skin youthful.',
    content: '',
    author: 'Dr. Anushri Pangam',
    category: 'Aesthetics',
    image:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80',
    published: true,
    published_date: '2026-07-01',
  },
  {
    id: 'b3',
    title: 'Laser Hair Removal: Everything You Need to Know',
    excerpt:
      'Get answers to common questions about laser hair removal and what to expect during the process.',
    content: '',
    author: 'Dr. Anushri Pangam',
    category: 'Laser',
    image:
      'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=800&q=80',
    published: true,
    published_date: '2026-06-28',
  },
  {
    id: 'b4',
    title: 'Hair Loss Solutions: From Treatment to Transplant',
    excerpt:
      'Explore different approaches to treating hair loss and regaining your confidence.',
    content: '',
    author: 'Dr. Anushri Pangam',
    category: 'Hair',
    image:
      'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=800&q=80',
    published: true,
    published_date: '2026-06-24',
  },
  {
    id: 'b5',
    title: 'PRP Therapy: The Natural Way to Rejuvenate',
    excerpt:
      "Learn how platelet-rich plasma therapy harnesses your body's healing power for skin and hair.",
    content: '',
    author: 'Dr. Anushri Pangam',
    category: 'Aesthetics',
    image:
      'https://images.unsplash.com/photo-1608501078713-8e445a709b39?auto=format&fit=crop&w=800&q=80',
    published: true,
    published_date: '2026-06-20',
  },
  {
    id: 'b6',
    title: 'Skincare Routine for Different Seasons',
    excerpt:
      'Adjust your skincare routine based on the season to maintain healthy, glowing skin year-round.',
    content: '',
    author: 'Dr. Anushri Pangam',
    category: 'Skin Care',
    image:
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=800&q=80',
    published: true,
    published_date: '2026-06-16',
  },
]

export const fallbackSettings: Settings = {
  id: 1,
  clinic_name: "Dr. Anu's Dermstrata Aesthetics and Laser Clinic",
  phone: '+91 7045 120 092',
  email: 'anupangam7@gmail.com',
  address: 'Shop 13, Gokul Dham Society, Sector 35-I, Kharghar, Navi Mumbai 410210',
  hours: 'Monday - Sunday, 9:00 AM - 11:00 PM',
}

// ---------- Getters ----------

export async function getServices(): Promise<Service[]> {
  const sb = getSupabaseServer()
  if (!sb) return fallbackServices
  const { data, error } = await sb
    .from('services')
    .select('*')
    .order('sort_order', { ascending: true })
  if (error || !data || data.length === 0) return fallbackServices
  return data as Service[]
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const sb = getSupabaseServer()
  if (!sb) return fallbackTestimonials
  const { data, error } = await sb
    .from('testimonials')
    .select('*')
    .order('created_at', { ascending: true })
  if (error || !data || data.length === 0) return fallbackTestimonials
  return data as Testimonial[]
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const sb = getSupabaseServer()
  if (!sb) return fallbackBlogPosts
  const { data, error } = await sb
    .from('blog_posts')
    .select('*')
    .eq('published', true)
    .order('published_date', { ascending: false })
  if (error || !data || data.length === 0) return fallbackBlogPosts
  return data as BlogPost[]
}

export async function getSettings(): Promise<Settings> {
  const sb = getSupabaseServer()
  if (!sb) return fallbackSettings
  const { data, error } = await sb.from('settings').select('*').eq('id', 1).single()
  if (error || !data) return fallbackSettings
  return data as Settings
}

// ---------- Helpers ----------

/** "2026-07-05" -> "July 5, 2026" */
export function formatDate(value: string): string {
  const d = new Date(`${value}T00:00:00`)
  if (isNaN(d.getTime())) return value
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
