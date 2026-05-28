// app/blog/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPostBySlug, getAllPosts } from '@/lib/cosmic'
import MarkdownRenderer from '@/components/MarkdownRenderer'
import AnimatedSection from '@/components/AnimatedSection'
import { ArrowLeft, Calendar } from 'lucide-react'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return { title: 'Post not found' }
  return {
    title: `${post.metadata?.title || post.title} — Cosmic Studio`,
    description: post.metadata?.excerpt
  }
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) notFound()

  const allPosts = await getAllPosts()
  const relatedPosts = allPosts
    .filter((p) => p.id !== post.id)
    .slice(0, 3)

  const featuredImage = post.metadata?.featured_image
  const author = post.metadata?.author
  const category = post.metadata?.category
  const createdAt = post.created_at
    ? new Date(post.created_at).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    : ''

  return (
    <article className="relative">
      <div className="max-w-4xl mx-auto px-6 pt-32 pb-12">
        <AnimatedSection>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>

          {category && (
            <Link
              href={`/categories/${category.slug}`}
              className="inline-block text-xs uppercase tracking-wider text-zinc-400 bg-zinc-900 px-3 py-1 rounded-full mb-6 hover:bg-zinc-800 transition-colors"
            >
              {category.metadata?.name || category.title}
            </Link>
          )}

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight gradient-text mb-6 leading-tight">
            {post.metadata?.title || post.title}
          </h1>

          {post.metadata?.excerpt && (
            <p className="text-xl text-zinc-400 leading-relaxed mb-8">
              {post.metadata.excerpt}
            </p>
          )}

          <div className="flex items-center gap-6 pb-8 border-b border-zinc-900">
            {author && (
              <Link
                href={`/authors/${author.slug}`}
                className="flex items-center gap-3 group"
              >
                {author.metadata?.avatar?.imgix_url && (
                  <img
                    src={`${author.metadata.avatar.imgix_url}?w=80&h=80&fit=crop&auto=format,compress`}
                    alt={author.metadata?.name || author.title}
                    width={40}
                    height={40}
                    className="rounded-full"
                  />
                )}
                <div>
                  <p className="text-sm font-medium text-white group-hover:text-zinc-300">
                    {author.metadata?.name || author.title}
                  </p>
                </div>
              </Link>
            )}
            {createdAt && (
              <div className="flex items-center gap-2 text-sm text-zinc-500">
                <Calendar className="w-4 h-4" />
                {createdAt}
              </div>
            )}
          </div>
        </AnimatedSection>
      </div>

      {featuredImage && (
        <AnimatedSection delay={0.2}>
          <div className="max-w-5xl mx-auto px-6 mb-12">
            <div className="aspect-[16/9] overflow-hidden rounded-2xl border border-zinc-900">
              <img
                src={`${featuredImage.imgix_url}?w=2000&h=1125&fit=crop&auto=format,compress`}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </AnimatedSection>
      )}

      <div className="max-w-3xl mx-auto px-6 pb-24">
        <AnimatedSection delay={0.3}>
          {post.metadata?.content && (
            <div className="prose-invert-custom">
              <MarkdownRenderer content={post.metadata.content} />
            </div>
          )}
        </AnimatedSection>
      </div>

      {relatedPosts.length > 0 && (
        <section className="border-t border-zinc-900 max-w-7xl mx-auto px-6 py-24">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight gradient-text mb-12">
              Continue reading
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedPosts.map((p) => (
                <Link
                  key={p.id}
                  href={`/blog/${p.slug}`}
                  className="group block"
                >
                  {p.metadata?.featured_image && (
                    <div className="aspect-[16/10] overflow-hidden rounded-xl mb-4 border border-zinc-900">
                      <img
                        src={`${p.metadata.featured_image.imgix_url}?w=800&h=500&fit=crop&auto=format,compress`}
                        alt={p.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <h3 className="text-lg font-semibold text-white group-hover:text-zinc-300 transition-colors">
                    {p.metadata?.title || p.title}
                  </h3>
                </Link>
              ))}
            </div>
          </AnimatedSection>
        </section>
      )}
    </article>
  )
}