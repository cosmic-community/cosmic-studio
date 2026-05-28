// app/authors/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { cosmic, getPostsByAuthor } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'
import AnimatedSection from '@/components/AnimatedSection'
import { ArrowLeft } from 'lucide-react'
import type { Author } from '@/types'

interface PageProps {
  params: Promise<{ slug: string }>
}

function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

async function getAuthorBySlug(slug: string): Promise<Author | null> {
  try {
    const response = await cosmic.objects.findOne({ type: 'authors', slug })
    return response.object as Author
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw error
  }
}

export default async function AuthorPage({ params }: PageProps) {
  const { slug } = await params
  const author = await getAuthorBySlug(slug)

  if (!author) notFound()

  const posts = await getPostsByAuthor(author.id)
  const avatar = author.metadata?.avatar

  return (
    <div className="relative">
      <section className="max-w-4xl mx-auto px-6 pt-32 pb-12">
        <AnimatedSection>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>

          <div className="flex flex-col md:flex-row items-start gap-8">
            {avatar?.imgix_url && (
              <img
                src={`${avatar.imgix_url}?w=240&h=240&fit=crop&auto=format,compress`}
                alt={author.metadata?.name || author.title}
                width={120}
                height={120}
                className="rounded-full border border-zinc-800"
              />
            )}
            <div>
              <p className="text-sm text-zinc-500 mb-3">Author</p>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight gradient-text mb-4">
                {author.metadata?.name || author.title}
              </h1>
              {author.metadata?.bio && (
                <p className="text-zinc-400 text-lg leading-relaxed">
                  {author.metadata.bio}
                </p>
              )}
            </div>
          </div>
        </AnimatedSection>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-24">
        <AnimatedSection delay={0.2}>
          <h2 className="text-2xl font-semibold text-white mb-8">
            Articles by {author.metadata?.name || author.title}
          </h2>
        </AnimatedSection>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, idx) => (
            <AnimatedSection key={post.id} delay={idx * 0.08}>
              <PostCard post={post} />
            </AnimatedSection>
          ))}
        </div>
        {posts.length === 0 && (
          <p className="text-center text-zinc-500 py-20">
            No posts by this author yet.
          </p>
        )}
      </section>
    </div>
  )
}