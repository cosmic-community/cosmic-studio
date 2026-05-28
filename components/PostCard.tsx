import Link from 'next/link'
import type { Post } from '@/types'

interface PostCardProps {
  post: Post
}

export default function PostCard({ post }: PostCardProps) {
  const featuredImage = post.metadata?.featured_image
  const category = post.metadata?.category
  const author = post.metadata?.author
  const title = post.metadata?.title || post.title
  const excerpt = post.metadata?.excerpt

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block h-full"
    >
      <article className="h-full flex flex-col bg-zinc-950 border border-zinc-900 rounded-2xl overflow-hidden hover:border-zinc-700 transition-all duration-300 hover:-translate-y-1">
        {featuredImage && (
          <div className="aspect-[16/10] overflow-hidden bg-zinc-900">
            <img
              src={`${featuredImage.imgix_url}?w=800&h=500&fit=crop&auto=format,compress`}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </div>
        )}

        <div className="p-6 flex-1 flex flex-col">
          {category && (
            <span className="inline-block text-xs uppercase tracking-wider text-zinc-400 mb-3">
              {category.metadata?.name || category.title}
            </span>
          )}

          <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-zinc-300 transition-colors leading-snug">
            {title}
          </h3>

          {excerpt && (
            <p className="text-sm text-zinc-500 leading-relaxed line-clamp-2 mb-4 flex-1">
              {excerpt}
            </p>
          )}

          {author && (
            <div className="flex items-center gap-2 pt-4 border-t border-zinc-900 mt-auto">
              {author.metadata?.avatar?.imgix_url && (
                <img
                  src={`${author.metadata.avatar.imgix_url}?w=60&h=60&fit=crop&auto=format,compress`}
                  alt={author.metadata?.name || author.title}
                  width={24}
                  height={24}
                  className="rounded-full"
                />
              )}
              <span className="text-xs text-zinc-500">
                {author.metadata?.name || author.title}
              </span>
            </div>
          )}
        </div>
      </article>
    </Link>
  )
}