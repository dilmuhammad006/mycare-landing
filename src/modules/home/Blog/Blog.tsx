'use client'

import type { BlogListItem } from '@modules/blog'
import { getPosts } from '@modules/blog'
import { Eyebrow } from '@shared/components/Eyebrow'
import { RevealGroup } from '@shared/components/RevealGroup'
import { ArrowUpRight } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { Link } from 'src/i18n/navigation'
import { cn } from 'src/utils/cn'
import { BlogSlider } from './BlogSlider'

const edge = 'px-[max(16px,calc((100vw-1200px)/2))]'

export const Blog = () => {
  const t = useTranslations('blog')
  const locale = useLocale()

  const [posts, setPosts] = useState<BlogListItem[]>([])

  useEffect(() => {
    getPosts(locale).then(setPosts).catch(console.error)
  }, [locale])

  return (
    <section
      id="blog"
      aria-labelledby="blog-title"
      className="scroll-mt-24 overflow-hidden bg-white py-16 md:py-24"
    >
      <RevealGroup className={cn('mb-10 md:mb-12', edge)}>
        <div data-reveal>
          <Eyebrow className="mb-5">{t('eyebrow')}</Eyebrow>
        </div>
        <h2
          id="blog-title"
          data-reveal
          className={`
            font-inter mb-4 text-[32px] leading-[1.1] font-bold tracking-[-0.05em] text-[#0F1115]
            md:text-[40px]
          `}
        >
          {t('title')}
        </h2>
        <p
          data-reveal
          className="font-inter text-[16px] leading-6 tracking-[-0.48px] text-[#50576B]"
        >
          {t('description')}
        </p>
      </RevealGroup>

      {posts.length > 0 && (
        <BlogSlider
          className={cn(
            `
              flex cursor-grab snap-x snap-mandatory items-start gap-6 overflow-x-auto overscroll-x-contain
              [scrollbar-width:none]
              active:cursor-grabbing
              [&::-webkit-scrollbar]:hidden
            `,
            edge,
            'scroll-px-[max(16px,calc((100vw-1200px)/2))]',
          )}
        >
          <RevealGroup stagger={0.08} className="flex shrink-0 items-start gap-6">
            {posts.map((post, i) => {
              const featured = i === 0

              return (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  draggable={false}
                  data-reveal
                  className={cn(
                    'group block shrink-0 snap-start select-none',
                    featured ? 'w-[264px] md:w-[524px]' : 'w-[264px]',
                  )}
                >
                  <div
                    className={cn(
                      'relative mb-4 overflow-hidden rounded-[20px] bg-[#F3F5F6]',
                      featured ? 'h-[176px] md:h-[372px]' : 'h-[176px]',
                    )}
                  >
                    <Image
                      src={post.cover}
                      alt=""
                      fill
                      sizes={featured ? '(min-width: 768px) 524px, 264px' : '264px'}
                      className="object-cover transition duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  <p
                    className={`
                      font-inter mb-3 flex items-center gap-2 text-[12px] leading-4 font-medium tracking-[-0.24px]
                      text-[#50576B]
                    `}
                  >
                    {post.author_name}
                    <span aria-hidden className="size-[3px] rounded-full bg-[#8D95A5]" />
                    {t('readTime', { minutes: post.read_time_minutes })}
                  </p>

                  <div className="mb-3 flex items-start gap-4">
                    <h3 className={`
                      font-inter flex-1 text-[16px] leading-6 font-medium tracking-[-0.48px] text-[#0F1115]
                    `}
                    >
                      {post.title}
                    </h3>
                    <ArrowUpRight
                      aria-hidden
                      size={16}
                      className="mt-1 shrink-0 text-[#50576B] transition duration-300 group-hover:rotate-45"
                    />
                  </div>

                  <ul className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
                    {post.tags.map(tag => (
                      <li
                        key={tag.slug}
                        className={`
                          font-inter shrink-0 rounded-full border border-[#E4E7EC] px-3 py-1.5 text-[12px] leading-4
                          font-medium tracking-[-0.24px] text-[#0F1115]
                        `}
                      >
                        {tag.name}
                      </li>
                    ))}
                    <li
                      className={`
                        font-inter shrink-0 text-[12px] leading-4 font-medium tracking-[-0.24px] text-[#50576B]
                      `}
                    >
                      {t('category')}
                    </li>
                  </ul>
                </Link>
              )
            })}
          </RevealGroup>
        </BlogSlider>
      )}
    </section>
  )
}
