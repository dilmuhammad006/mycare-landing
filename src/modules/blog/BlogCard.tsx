import type { BlogListItem } from './posts'
import { ArrowUpRight } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { Link } from 'src/i18n/navigation'

const text12 = 'font-inter text-[12px] leading-4 tracking-[-0.24px]'

export const BlogCard = ({ post }: { post: BlogListItem }) => {
  const t = useTranslations('blog')

  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`
        group flex flex-col gap-4 rounded-[28px] bg-white p-3 transition-shadow duration-300
        hover:shadow-[0_12px_32px_rgba(15,17,21,0.06)]
      `}
    >
      <div className="relative aspect-video overflow-hidden rounded-[18px] bg-[#F3F5F6]">
        <Image
          src={post.cover}
          alt=""
          fill
          sizes="(min-width: 1024px) 342px, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition duration-700 ease-out group-hover:scale-105"
        />
      </div>

      <div className="px-3 pb-3">
        <p className={`${text12} mb-3 flex items-center gap-2 font-medium text-[#50576B]`}>
          {post.author_name}
          <span aria-hidden className="size-[3px] rounded-full bg-[#8D95A5]" />
          {t('readTime', { minutes: post.read_time_minutes })}
        </p>

        <div className="mb-1 flex items-start gap-5">
          <h3 className="font-inter flex-1 text-[16px] leading-6 font-medium tracking-[-0.48px] text-[#0F1115]">
            {post.title}
          </h3>
          <ArrowUpRight
            aria-hidden
            size={16}
            className="mt-1 shrink-0 text-[#50576B] transition duration-300 group-hover:rotate-45"
          />
        </div>

        <p className={`${text12} mb-4 truncate text-[#50576B]`}>{post.excerpt}</p>

        <ul className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
          {post.tags.map(tag => (
            <li
              key={tag.slug}
              className={`${text12} shrink-0 rounded-full border border-[#E5EAF0] px-3 py-[5px] font-medium text-[#0F1115]`}
            >
              {tag.name}
            </li>
          ))}
          <li className={`${text12} shrink-0 font-medium text-[#697289]`}>{t('category')}</li>
        </ul>
      </div>
    </Link>
  )
}
