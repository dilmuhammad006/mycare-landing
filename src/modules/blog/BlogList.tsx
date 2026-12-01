'use client'

import type { BlogListItem } from './posts'
import { Eyebrow } from '@shared/components/Eyebrow'
import { RevealGroup } from '@shared/components/RevealGroup'
import { useLocale, useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { getPosts } from './api'
import { BlogCard } from './BlogCard'
import { Breadcrumbs } from './Breadcrumbs'

export const BlogList = () => {
  const t = useTranslations('blog')
  const locale = useLocale()

  const [posts, setPosts] = useState<BlogListItem[]>([])

  useEffect(() => {
    getPosts(locale).then(setPosts).catch(console.error)
  }, [locale])

  return (
    <section
      aria-labelledby="blog-page-title"
      className="bg-[radial-gradient(ellipse_70%_320px_at_50%_0,#F3F5F6,transparent)] pt-6 pb-16 md:pt-10 md:pb-24"
    >
      <div className="mx-auto max-w-[1232px] px-4">
        <div className="md:px-8">
          <Breadcrumbs />

          <RevealGroup distance={24} className="mt-8 mb-10 max-w-[768px] md:mt-10 md:mb-12">
            <div data-reveal>
              <Eyebrow className="mb-5">{t('eyebrow')}</Eyebrow>
            </div>
            <h1
              id="blog-page-title"
              data-reveal
              className={`
                font-inter mb-4 text-[32px] leading-[1.15] font-bold tracking-[-0.05em] text-[#0F1115]
                md:text-[48px] md:leading-[56px]
              `}
            >
              {t('title')}
            </h1>
            <p
              data-reveal
              className="font-inter text-[16px] leading-6 tracking-[-0.48px] text-[#323745]"
            >
              {t('description')}
            </p>
          </RevealGroup>
        </div>

        {posts.length > 0 && (
          <div className="rounded-[32px] bg-[#F9FAFB] p-4 md:rounded-[52px] md:p-8">
            <RevealGroup
              as="ul"
              stagger={0.08}
              className="grid items-start gap-5 md:grid-cols-2 lg:grid-cols-3"
            >
              {posts.map(post => (
                <li key={post.slug} data-reveal>
                  <BlogCard post={post} />
                </li>
              ))}
            </RevealGroup>
          </div>
        )}
      </div>
    </section>
  )
}
