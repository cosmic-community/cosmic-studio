'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

interface HeroProps {
  title: string
  description: string
  image?: string
}

export default function Hero({ title, description, image }: HeroProps) {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden noise-bg">
      {image && (
        <div className="absolute inset-0 -z-10">
          <img
            src={`${image}?w=2400&h=1600&fit=crop&auto=format,compress`}
            alt=""
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/80 to-black" />
        </div>
      )}

      <div className="absolute inset-0 bg-grid-pattern opacity-30 -z-10" />
      <div className="absolute inset-0 -z-10 bg-gradient-radial from-zinc-900/40 via-transparent to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-32 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1 mb-8 rounded-full border border-zinc-800 bg-zinc-900/50 text-xs text-zinc-400"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            New articles every week
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight gradient-text leading-[1.05] mb-6"
          >
            {title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-lg md:text-xl text-zinc-400 leading-relaxed max-w-2xl mb-10"
          >
            {description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full font-medium hover:bg-zinc-200 transition-all group"
            >
              Read the Blog
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-900 border border-zinc-800 text-white rounded-full font-medium hover:bg-zinc-800 transition-all"
            >
              About us
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}