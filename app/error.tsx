'use client'

import Link from 'next/link'

export default function Error({
  error,
  reset
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <p className="text-zinc-500 mb-3">Something went wrong</p>
        <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
          An error occurred
        </h1>
        <p className="text-zinc-400 mb-8">
          {error.message || 'Please try again later.'}
        </p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full font-medium hover:bg-zinc-200 transition-all"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-900 border border-zinc-800 text-white rounded-full font-medium hover:bg-zinc-800 transition-all"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  )
}