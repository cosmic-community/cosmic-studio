import Link from 'next/link'
import { getAllPosts, getPageBySlug } from '@/lib/cosmic'
import Hero from '@/components/Hero'
import PostCard from '@/components/PostCard'
import AnimatedSection from '@/components/AnimatedSection'
import { ArrowRight } from 'lucide-react'

export default async function HomePage() {
  const [posts, homePage] = await Promise.all([
    getAllPosts(),
    getPageBySlug('home')
  ])

  const featuredPosts = posts.slice(0, 3)

  return (
    <>
      <Hero
        title={homePage?.metadata?.title || 'Welcome to Cosmic Studio'}
        description={homePage?.metadata?.seo_description || 'Insights on technology, business, and lifestyle.'}
        image={homePage?.metadata?.hero_image?.imgix_url}
      />

      <section className="relative max-w-7xl mx-auto px-6 py-24">
        <AnimatedSection>
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-sm text-zinc-500 mb-2">Latest Articles</p>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight gradient-text">
                From the blog
              </h2>
            </div>
            <Link
              href="/blog"
              className="hidden md:flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors"
            >
              View all
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredPosts.map((post, idx) => (
            <AnimatedSection key={post.id} delay={idx * 0.1}>
              <PostCard post={post} />
            </AnimatedSection>
          ))}
        </div>

        <div className="md:hidden mt-8 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors"
          >
            View all
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <section className="relative max-w-7xl mx-auto px-6 py-24 border-t border-zinc-900">
        <AnimatedSection>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight gradient-text mb-6">
              Built for the modern web
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed mb-8">
              Fast, beautiful, and powered by Cosmic CMS. Discover articles, learn about our team, and join the conversation.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full font-medium hover:bg-zinc-200 transition-all"
            >
              Learn more
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </>
  )
}