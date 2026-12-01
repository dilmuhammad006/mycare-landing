import type { BlogType, ContentBlock } from './posts'
import { RevealGroup } from '@shared/components/RevealGroup'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { Breadcrumbs } from './Breadcrumbs'

const text = 'font-inter text-[16px] leading-6 tracking-[-0.48px] text-[#323745]'

const Block = ({ block }: { block: ContentBlock }) => {
  switch (block.type) {
    case 'heading':
      return (
        <h2
          className={`
            font-inter pt-4 text-[24px] leading-8 font-bold tracking-[-0.05em] text-[#0F1115]
            md:text-[32px] md:leading-10
          `}
        >
          {block.text}
        </h2>
      )
    case 'paragraph':
      return <p className={text}>{block.text}</p>
    case 'image':
      return (
        <figure>
          <div className="relative aspect-video overflow-hidden rounded-[20px] bg-[#F3F5F6] md:rounded-[28px]">
            <Image
              src={block.url}
              alt={block.caption ?? ''}
              fill
              sizes="(min-width: 928px) 896px, 100vw"
              className="object-cover"
            />
          </div>
          {block.caption && (
            <figcaption className="font-inter mt-3 text-center text-[12px] leading-4 tracking-[-0.24px] text-[#697289]">
              {block.caption}
            </figcaption>
          )}
        </figure>
      )
  }
}

export const BlogPost = ({ post }: { post: BlogType }) => {
  const t = useTranslations('blog')
  const tPage = useTranslations('blogPage')

  return (
    <article className={`
      bg-[radial-gradient(ellipse_70%_320px_at_50%_0,#F3F5F6,transparent)] pt-6 pb-16
      md:pt-10 md:pb-24
    `}
    >
      <div className="mx-auto max-w-[928px] px-4">
        <Breadcrumbs current={post.title} />

        <RevealGroup distance={24} stagger={0.06}>
          <ul data-reveal className="mt-8 mb-6 flex flex-wrap gap-2 md:mt-10">
            {post.tags.map(tag => (
              <li
                key={tag.slug}
                className={`
                  font-inter rounded-full bg-[#F3F5F6] px-4 py-2 text-[12px] leading-4 font-medium tracking-[-0.24px]
                  text-[#0F1115]
                `}
              >
                {tag.name}
              </li>
            ))}
          </ul>

          <h1
            data-reveal
            className={`
              font-inter mb-6 text-[32px] leading-[1.15] font-bold tracking-[-0.05em] text-[#0F1115]
              md:text-[48px] md:leading-[56px]
            `}
          >
            {post.title}
          </h1>

          <div
            data-reveal
            className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[#E5EAF0] pb-4"
          >
            <p className="flex items-center gap-2">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#F3F5F6]">
                <Image src="/images/small-logo-primary.svg" alt="" width={16} height={16} />
              </span>
              <span className="font-inter text-[12px] leading-4 font-medium tracking-[-0.24px] text-[#697289]">
                {tPage('authorLabel')}
              </span>
              <span className="font-inter text-[14px] leading-5 font-medium tracking-[-0.42px] text-[#0F1115]">
                {post.author_name}
              </span>
            </p>
            <p className="font-inter text-[14px] leading-5 font-medium tracking-[-0.42px] text-[#838B9E]">
              {t('category')}
            </p>
          </div>

          <p data-reveal className={`${text} mt-6`}>
            {post.excerpt}
          </p>

          <div
            data-reveal
            className={`
              relative mt-10 aspect-video overflow-hidden rounded-[20px] bg-[#F3F5F6]
              md:mt-16 md:rounded-[28px]
            `}
          >
            <Image
              src={post.cover}
              alt=""
              fill
              priority
              sizes="(min-width: 928px) 896px, 100vw"
              className="object-cover"
            />
          </div>
        </RevealGroup>

        <div className="mt-10 space-y-5 md:mt-14">
          {post.content.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </div>
      </div>
    </article>
  )
}
