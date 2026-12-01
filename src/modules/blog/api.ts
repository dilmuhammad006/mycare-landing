import type { BlogListItem, BlogType } from './posts'
import { env } from 'src/env'

const BASE_URL = `${env.NEXT_PUBLIC_API_URL}/knowledge_base/landing/blog-posts/`

const request = async <T>(url: string, locale: string): Promise<T | null> => {
  const res = await fetch(url, {
    headers: { 'Accept-Language': locale },
    next: { revalidate: 60 },
  })

  return res.ok ? ((await res.json()) as T) : null
}

export const getPosts = async (locale: string) =>
  (await request<{ results: BlogListItem[] }>(BASE_URL, locale))?.results ?? []

export const getPost = (slug: string, locale: string) =>
  request<BlogType>(`${BASE_URL}${encodeURIComponent(slug)}/`, locale)
