// Article text lives in `blog.articles` (messages/*.json); the slug ties it to the locale-independent bits here
export interface Article {
  slug: string
  title: string
  meta: string
  tags: string[]
  excerpt: string
  lead: string
  body: string[]
}

export type Lang = 'en' | 'ru' | 'uz'

export type Localized = Record<Lang, string>

export type BlogStatus = 'draft' | 'published'

export interface HeadingBlock {
  type: 'heading'
  text: string
}

export interface ParagraphBlock {
  type: 'paragraph'
  text: string
}

export interface ImageBlock {
  type: 'image'
  url: string
  caption?: string
}

export type ContentBlock = HeadingBlock | ParagraphBlock | ImageBlock

export interface BlogType extends BlogListItem {
  content: ContentBlock[]
}

export interface BlogListItem {
  slug: string
  title: string
  excerpt: string
  author_name: string
  cover: string
  tags: { slug: string, name: string }[]
  read_time_minutes: number
  published_at: string | null
}

// Placeholder covers; swap for the real article photos
export const BLOG_COVERS: Record<string, string> = {
  'mycare-nurses-award-ceremony': '/images/about3.webp',
  'home-injection-preparation': '/images/nurse.webp',
  'iv-drip-at-home-questions': '/images/about2.webp',
  'online-consultation-questions': '/images/hero.png',
  'choosing-a-nanny': '/images/nurse.webp',
  'calling-a-nurse-home': '/images/about4.webp',
}

export const BLOG_SLUGS = Object.keys(BLOG_COVERS)

export const getCover = (slug: string) => BLOG_COVERS[slug] ?? '/images/og-image.jpg'

export const getLang = (locale: string): Lang =>
  locale === 'ru' || locale === 'en' ? locale : 'uz'
