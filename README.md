# Cosmic Studio

![App Preview](https://imgix.cosmicjs.com/110852c0-5ab3-11f1-9563-7d1af9d89d99-photo-1506126613408-eca07ce68773-1779986055568.jpg?w=1200&h=630&fit=crop&auto=format,compress)

A beautifully designed Next.js 16 website and blog with a Vercel-inspired dark theme, smooth animations, and full Cosmic CMS integration.

## Features

- 🌙 Vercel-inspired dark design
- ⚡ Next.js 16 with App Router & Server Components
- 🎬 Smooth animations with Framer Motion
- 📱 Fully responsive
- 📝 Dynamic blog with authors and categories
- 🔍 SEO optimized
- 🎨 Tailwind CSS
- 📊 Cosmic CMS integration

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a186e14f2c683f5f2b38747&clone_repository=6a186fd4f2c683f5f2b387b7)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create a complete content model for: A website with pages and a blog"

### Code Generation Prompt

> "A Next.js app with Vercel-like design, responsive, dark with animations"

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Cosmic SDK** - Content management
- **react-markdown** - Markdown rendering

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- A Cosmic account with your content bucket

### Installation

```bash
bun install
bun run dev
```

Visit `http://localhost:3000`.

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Get all posts with author and category
const { objects: posts } = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Get a single page
const { object: page } = await cosmic.objects
  .findOne({ type: 'pages', slug: 'home' })
```

## Cosmic CMS Integration

The app uses four content types from your Cosmic bucket:
- **Authors** - Blog authors with name, bio, avatar
- **Categories** - Post categories
- **Pages** - Static pages (home, about, contact)
- **Posts** - Blog articles with author & category references

## Deployment

Deploy to Vercel with one click. Add these environment variables:
- `COSMIC_BUCKET_SLUG`
- `COSMIC_READ_KEY`
- `COSMIC_WRITE_KEY`

<!-- README_END -->