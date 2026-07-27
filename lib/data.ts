// CMS Data - You can replace this with a database connection later

export interface Service {
  id: number
  title: string
  description: string
  icon: string
  treatments: string[]
}

export interface Testimonial {
  id: number
  name: string
  role: string
  text: string
  rating: number
}

export interface BlogPost {
  id: number
  title: string
  excerpt: string
  content: string
  author: string
  date: string
  category: string
  image: string
}

export const servicesData: Service[] = [
  {
    id: 1,
    title: 'Skin Care',
    description: 'Comprehensive dermatological care for all skin types and concerns',
    icon: '🧴',
    treatments: [
      'Acne treatment',
      'Psoriasis management',
      'Eczema treatment',
      'Skin rejuvenation',
      'Anti-aging treatments',
    ],
  },
  {
    id: 2,
    title: 'Aesthetics & Anti-Aging',
    description: 'Advanced aesthetic procedures for facial rejuvenation',
    icon: '✨',
    treatments: [
      'Anti-wrinkle injections',
      'Dermal fillers',
      'PRP therapy',
      'Skin threading',
      'Chemical peels',
    ],
  },
  {
    id: 3,
    title: 'Laser Treatments',
    description: 'State-of-the-art laser technology for various skin conditions',
    icon: '⚡',
    treatments: [
      'Laser hair removal',
      'Tattoo removal',
      'Acne scars treatment',
      'Skin resurfacing',
      'Pigmentation treatment',
    ],
  },
  {
    id: 4,
    title: 'Trichology & Hair',
    description: 'Advanced hair care and restoration solutions',
    icon: '💇',
    treatments: [
      'Hair transplant',
      'Hair loss treatment',
      'Scalp treatment',
      'Hair rejuvenation',
      'PRP for hair',
    ],
  },
]

export const testimonialsData: Testimonial[] = [
  {
    id: 1,
    name: 'Priya Sharma',
    role: 'Patient',
    text: 'Dr. Anu is amazing! My skin has never looked better. Highly professional and caring.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Rajesh Patel',
    role: 'Patient',
    text: 'Outstanding results from the laser treatment. The staff is friendly and the clinic is very clean.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Anjali Verma',
    role: 'Patient',
    text: 'Best aesthetic clinic in Navi Mumbai. Dr. Anu explains everything clearly before treatment.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Vikram Singh',
    role: 'Patient',
    text: 'Got hair transplant done here. Results exceeded my expectations. Highly recommend!',
    rating: 5,
  },
]

export const blogPostsData: BlogPost[] = [
  {
    id: 1,
    title: 'Ultimate Guide to Acne Treatment',
    excerpt: 'Learn about the latest acne treatment options and how to choose the right one for your skin type.',
    content: 'Full content here...',
    author: 'Dr. Anushri Pangam',
    date: 'July 5, 2026',
    category: 'Skin Care',
    image: '🧴',
  },
  {
    id: 2,
    title: 'Anti-Aging Treatments Explained',
    excerpt: 'Discover the most effective anti-aging procedures and why they work to keep your skin youthful.',
    content: 'Full content here...',
    author: 'Dr. Anushri Pangam',
    date: 'July 1, 2026',
    category: 'Aesthetics',
    image: '✨',
  },
]
