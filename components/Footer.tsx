import Link from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-zinc-900 mt-24">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-white to-zinc-500 flex items-center justify-center font-bold text-black text-sm">
                C
              </div>
              <span className="font-semibold text-white tracking-tight">
                Cosmic Studio
              </span>
            </Link>
            <p className="text-sm text-zinc-500 max-w-sm">
              A modern website featuring insights on technology, business, and lifestyle topics.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="text-zinc-500 hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/blog" className="text-zinc-500 hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="/about" className="text-zinc-500 hover:text-white transition-colors">About</Link></li>
              <li><Link href="/contact" className="text-zinc-500 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://www.cosmicjs.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-500 hover:text-white transition-colors"
                >
                  Cosmic
                </a>
              </li>
              <li>
                <a
                  href="https://www.cosmicjs.com/docs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-500 hover:text-white transition-colors"
                >
                  Documentation
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-zinc-900 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-600">
            © {year} Cosmic Studio. All rights reserved.
          </p>
          <p className="text-xs text-zinc-600">
            Built with Next.js & Cosmic
          </p>
        </div>
      </div>
    </footer>
  )
}