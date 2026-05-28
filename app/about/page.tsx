import { getPageBySlug } from '@/lib/cosmic'
import MarkdownRenderer from '@/components/MarkdownRenderer'
import AnimatedSection from '@/components/AnimatedSection'

export const metadata = {
  title: 'About — Cosmic Studio'
}

export default async function AboutPage() {
  const page = await getPageBySlug('about')

  if (!page) {
    return (
      <div className="max-w-4xl mx-auto px-6 pt-32 pb-24">
        <h1 className="text-5xl font-bold gradient-text">About</h1>
        <p className="text-zinc-400 mt-4">Page content coming soon.</p>
      </div>
    )
  }

  return (
    <div className="relative">
      {page.metadata?.hero_image && (
        <div className="relative h-[60vh] overflow-hidden">
          <img
            src={`${page.metadata.hero_image.imgix_url}?w=2400&h=1600&fit=crop&auto=format,compress`}
            alt={page.metadata?.title || page.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
          <div className="absolute inset-0 flex items-end">
            <div className="max-w-4xl mx-auto px-6 pb-16 w-full">
              <AnimatedSection>
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight gradient-text">
                  {page.metadata?.title || page.title}
                </h1>
              </AnimatedSection>
            </div>
          </div>
        </div>
      )}

      <section className="max-w-3xl mx-auto px-6 py-24">
        <AnimatedSection>
          {page.metadata?.content && (
            <div className="prose-invert-custom">
              <MarkdownRenderer content={page.metadata.content} />
            </div>
          )}
        </AnimatedSection>
      </section>
    </div>
  )
}