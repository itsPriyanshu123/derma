import Image from 'next/image'
import { Calendar, User, ArrowRight, Send } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import Reveal from '@/components/Reveal'
import { getBlogPosts, formatDate } from '@/lib/content'

export const dynamic = 'force-dynamic'

export default async function Blog() {
  const posts = await getBlogPosts()

  return (
    <div>
      <PageHeader
        eyebrow="Insights & Advice"
        title="The Dermstrata Journal"
        subtitle="Expert tips, skincare advice, and treatment insights from Dr. Anushri Pangam."
        image="https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=1600&q=80"
      />

      <section className="py-24 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, i) => (
              <Reveal key={post.id} delay={(i % 3) * 120}>
                <article className="group card-hover h-full bg-white rounded-3xl shadow-card hover:shadow-soft overflow-hidden flex flex-col">
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <span className="absolute top-4 left-4 text-xs font-semibold text-white bg-primary-600/90 backdrop-blur px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar size={14} /> {formatDate(post.published_date)}
                      </span>
                      <span className="flex items-center gap-1">
                        <User size={14} /> {post.author}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold mb-3 text-gray-900 group-hover:text-primary-700 transition-colors">
                      {post.title}
                    </h3>

                    <p className="text-gray-600 text-sm mb-4 flex-1">{post.excerpt}</p>

                    <a
                      href="#"
                      className="inline-flex items-center gap-1 text-primary-600 font-semibold text-sm group/link"
                    >
                      Read Article
                      <ArrowRight size={16} className="transition-transform group-hover/link:translate-x-1" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="text-center mt-14" delay={150}>
            <button className="btn-secondary">Load More Articles</button>
          </Reveal>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 gradient-mesh text-white">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <Reveal>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">
              Subscribe to Our Newsletter
            </h2>
            <p className="mb-8 text-green-50/90">
              Get expert skincare tips and exclusive offers delivered straight to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-5 py-3.5 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-accent-300"
                required
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-primary-700 font-bold rounded-full hover:-translate-y-0.5 transition-all duration-300"
              >
                <Send size={16} />
                Subscribe
              </button>
            </form>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
