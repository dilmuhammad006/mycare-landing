import type { BlogListItem } from './posts'
import { RevealGroup } from '@shared/components/RevealGroup'
import { useTranslations } from 'next-intl'
import { BlogCard } from './BlogCard'

export const BlogRelated = ({ posts }: { posts: BlogListItem[] }) => {
  const t = useTranslations('blogPage')

  if (!posts.length) {
    return null
  }

  return (
    <section
      aria-labelledby="blog-related-title"
      className="mx-auto max-w-[1232px] px-4 pb-16 md:pb-24"
    >
      <div className="rounded-[32px] bg-[#F9FAFB] px-4 py-12 md:rounded-[52px] md:px-8 md:py-24">
        <h2
          id="blog-related-title"
          className={`
            font-inter mb-8 text-[32px] leading-[1.2] font-bold tracking-[-0.05em] text-[#0F1115]
            md:mb-9 md:text-[40px]
          `}
        >
          {t('related')}
        </h2>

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
    </section>
  )
}
