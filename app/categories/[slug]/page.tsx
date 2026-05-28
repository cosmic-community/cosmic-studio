// app/categories/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { cosmic, getPostsByCategory } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'
import AnimatedSection from '@/components/AnimatedSection'
import { ArrowLeft } from 'lucide-react'
import type { Category } from '@/types'

interface PageProps {
  params: Promise<{ slug: string }>
}

function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

async function getCategoryBySlug(slug: string): Promise<Category | null> {
  try {
    const response = await cosmic.objects.findOne({ type: 'categories', slug })
    return response.object as Category
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw error
  }
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)

  if (!category) notFound()

  const posts = await getPostsByCategory(category.id)

  return (
    <div className="relative">
      <section className="max-w-7xl mx-auto px-6 pt-32 pb-12">
        <AnimatedSection>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>
          <p className="text-sm text-zinc-500 mb-3">Category</p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight gradient-text mb-6">
            {category.metadata?.name || category.title}
          </h1>
          {category.metadata?.description && (
            <p className="text-zinc-400 text-lg max-w-2xl">
              {category.metadata.description}
            </p>
          )}
        </AnimatedSection>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, idx) => (
            <AnimatedSection key={post.id} delay={idx * 0.08}>
              <PostCard post={post} />
            </AnimatedSection>
          ))}
        </div>
        {posts.length === 0 && (
          <p className="text-center text-zinc-500 py-20">
            No posts in this category yet.
          </p>
        )}
      </section>
    </div>
  )
}