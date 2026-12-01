import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BlogPost, BlogRelated, getPost, getPosts } from '../../../../modules/blog'

const BASE_URL = 'https://mycare.uz'
const locales = ['uz', 'ru', 'en'] as const

interface Params {
  params: Promise<{ locale: string, slug: string }>
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params
  const post = await getPost(slug, locale)
  if (!post) {
    return {}
  }

  const title = post.title
  const description = post.excerpt
  const url = `${BASE_URL}/${locale}/blog/${slug}`
  const image = post.cover

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(locales.map(l => [l, `${BASE_URL}/${l}/blog/${slug}`])),
        'x-default': `${BASE_URL}/uz/blog/${slug}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'MyCare',
      type: 'article',
      images: [{ url: image, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  }
}

export default async function BlogPostPage({ params }: Params) {
  const { locale, slug } = await params
  const [post, posts] = await Promise.all([getPost(slug, locale), getPosts(locale)])
  if (!post) {
    notFound()
  }

  return (
    <>
      <BlogPost post={post} />
      <BlogRelated posts={posts?.filter(item => item.slug !== slug).slice(0, 3)} />
    </>
  )
}
