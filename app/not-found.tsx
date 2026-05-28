import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="text-center">
        <p className="text-zinc-500 mb-3">404</p>
        <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-6">
          Page not found
        </h1>
        <p className="text-zinc-400 mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full font-medium hover:bg-zinc-200 transition-all"
        >
          Back to home
        </Link>
      </div>
    </div>
  )
}