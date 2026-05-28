import { getAllPosts, getAllCategories } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'
import AnimatedSection from '@/components/AnimatedSection'
import Link from 'next/link'

export const metadata = {
  title: 'Blog — Cosmic Studio',
  description: 'Latest articles on technology, business, and lifestyle.'
}

export default async function BlogPage() {
  const [posts, categories] = await Promise.all([
    getAllPosts(),
    getAllCategories()
  ])

  return (
    <div className="relative">
      <section className="relative max-w-7xl mx-auto px-6 pt-32 pb-12">
        <AnimatedSection>
          <p className="text-sm text-zinc-500 mb-3">The Blog</p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight gradient-text mb-6">
            Stories & Ideas
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl">
            A collection of thoughts on technology, business, and the way we live and work.
          </p>
        </AnimatedSection>

        {categories.length > 0 && (
          <AnimatedSection delay={0.2}>
            <div className="flex flex-wrap gap-2 mt-10">
              <span className="px-4 py-2 text-sm bg-white text-black rounded-full font-medium">
                All
              </span>
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/categories/${cat.slug}`}
                  className="px-4 py-2 text-sm bg-zinc-900 text-zinc-300 rounded-full hover:bg-zinc-800 transition-colors"
                >
                  {cat.metadata?.name || cat.title}
                </Link>
              ))}
            </div>
          </AnimatedSection>
        )}
      </section>

      <section className="relative max-w-7xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, idx) => (
            <AnimatedSection key={post.id} delay={idx * 0.08}>
              <PostCard post={post} />
            </AnimatedSection>
          ))}
        </div>

        {posts.length === 0 && (
          <p className="text-center text-zinc-500 py-20">No posts found.</p>
        )}
      </section>
    </div>
  )
}